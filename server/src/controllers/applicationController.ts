import { Response } from "express";
import asyncHandler from "express-async-handler";
import Application from "../models/Application";

// @desc  Apply to a job
// @route POST /api/applications
export const applyToJob = asyncHandler(async (req: any, res: Response) => {
  const { jobId, coverLetter } = req.body;

  const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
  if (existing) {
    res.status(400);
    throw new Error("You already applied to this job");
  }

  const application = await Application.create({
    job: jobId,
    applicant: req.user._id,
    coverLetter,
  });

  res.status(201).json(application);
});

// @desc  Get applications for current user
// @route GET /api/applications/mine
export const getMyApplications = asyncHandler(async (req: any, res: Response) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate("job")
    .sort("-createdAt");
  res.json(applications);
});
