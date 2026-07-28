import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "seeker" | "employer" | "admin";
  skills: string[];
  bio: string;
  resumeText: string; // plain-text resume/profile summary used for AI matching
  photoURL: string;
  authProvider: "local" | "google";
  createdAt: Date;
  matchPassword(entered: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: ["seeker", "employer", "admin"], default: "seeker" },
    skills: [{ type: String }],
    bio: { type: String, default: "" },
    resumeText: { type: String, default: "" },
    photoURL: { type: String, default: "" },
    authProvider: { type: String, enum: ["local", "google"], default: "local" },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (entered: string) {
  return bcrypt.compare(entered, this.password);
};

export default mongoose.model<IUser>("User", userSchema);
