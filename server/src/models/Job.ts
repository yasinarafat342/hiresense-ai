import mongoose, { Schema, Document } from "mongoose";

export interface IJob extends Document {
  title: string;
  company: string;
  shortDescription: string;
  fullDescription: string;
  location: string;
  jobType: "Full-time" | "Part-time" | "Internship" | "Contract" | "Remote";
  category: string;
  salaryMin: number;
  salaryMax: number;
  skillsRequired: string[];
  imageURL: string;
  postedBy: mongoose.Types.ObjectId;
  deadline: Date;
  createdAt: Date;
}

const jobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, maxlength: 200 },
    fullDescription: { type: String, required: true },
    location: { type: String, required: true },
    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract", "Remote"],
      required: true,
    },
    category: { type: String, required: true },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    skillsRequired: [{ type: String }],
    imageURL: { type: String, default: "" },
    postedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    deadline: { type: Date, required: true },
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", company: "text", category: "text" });

export default mongoose.model<IJob>("Job", jobSchema);
