import mongoose, { Schema, Document } from "mongoose";

export interface IApplication extends Document {
  job: mongoose.Types.ObjectId;
  applicant: mongoose.Types.ObjectId;
  coverLetter: string; // can be AI-generated then edited by user
  status: "pending" | "reviewed" | "accepted" | "rejected";
  matchScore: number; // set by AI recommendation engine
  createdAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    job: { type: Schema.Types.ObjectId, ref: "Job", required: true },
    applicant: { type: Schema.Types.ObjectId, ref: "User", required: true },
    coverLetter: { type: String, default: "" },
    status: { type: String, enum: ["pending", "reviewed", "accepted", "rejected"], default: "pending" },
    matchScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

export default mongoose.model<IApplication>("Application", applicationSchema);
