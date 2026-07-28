import { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import Job from "../models/Job";

// @desc  List jobs with search, filter (category, jobType), sort, pagination
// @route GET /api/jobs
export const getJobs = asyncHandler(async (req: Request, res: Response) => {
  const {
    search,
    category,
    jobType,
    location,
    sort = "-createdAt",
    page = "1",
    limit = "8",
  } = req.query as Record<string, string>;

  const query: any = {};

  if (search) {
    query.$text = { $search: search };
  }
  if (category) query.category = category;
  if (jobType) query.jobType = jobType;
  if (location) query.location = { $regex: location, $options: "i" };

  const pageNum = Math.max(parseInt(page), 1);
  const limitNum = Math.max(parseInt(limit), 1);
  const skip = (pageNum - 1) * limitNum;

  const [jobs, total] = await Promise.all([
    Job.find(query).sort(sort).skip(skip).limit(limitNum).populate("postedBy", "name"),
    Job.countDocuments(query),
  ]);

  res.json({
    jobs,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  });
});

// @desc  Get single job details (public)
// @route GET /api/jobs/:id
export const getJobById = asyncHandler(async (req: Request, res: Response) => {
  const job = await Job.findById(req.params.id).populate("postedBy", "name email");
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  const related = await Job.find({
    _id: { $ne: job._id },
    category: job.category,
  }).limit(4);

  res.json({ job, related });
});

// @desc  Create job (protected)
// @route POST /api/jobs
export const createJob = asyncHandler(async (req: any, res: Response) => {
  const job = await Job.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json(job);
});

// @desc  Get jobs posted by current user (manage page)
// @route GET /api/jobs/mine
export const getMyJobs = asyncHandler(async (req: any, res: Response) => {
  const jobs = await Job.find({ postedBy: req.user._id }).sort("-createdAt");
  res.json(jobs);
});

// @desc  Delete a job (only owner)
// @route DELETE /api/jobs/:id
export const deleteJob = asyncHandler(async (req: any, res: Response) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  if (job.postedBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not authorized to delete this job");
  }
  await job.deleteOne();
  res.json({ message: "Job removed" });
});
