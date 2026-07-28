import { Response } from "express";
import asyncHandler from "express-async-handler";
import Job from "../models/Job";
import { generateCoverLetter, scoreJobMatch, chatAssistantReply } from "../services/aiService";

// @desc  Generate a tailored cover letter for a job
// @route POST /api/ai/cover-letter
export const coverLetter = asyncHandler(async (req: any, res: Response) => {
  const { jobId, tone, length } = req.body;
  const job = await Job.findById(jobId);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  const letter = await generateCoverLetter(req.user, job, tone, length);
  res.json({ coverLetter: letter });
});

// @desc  Get AI-scored job recommendations for the logged-in user
// @route GET /api/ai/recommendations
export const recommendations = asyncHandler(async (req: any, res: Response) => {
  // Pull a reasonably sized candidate pool, then let the model reason over it.
  const jobs = await Job.find().sort("-createdAt").limit(20);

  const scored = await Promise.all(
    jobs.map(async (job) => {
      const { score, reasoning } = await scoreJobMatch(req.user, job);
      return { job, score, reasoning };
    })
  );

  scored.sort((a, b) => b.score - a.score);
  res.json({ recommendations: scored.slice(0, 8) });
});

// @desc  Context-aware chat assistant
// @route POST /api/ai/chat
export const chat = asyncHandler(async (req: any, res: Response) => {
  const { history, jobId } = req.body;

  let context = "General job board Browse.";
  if (jobId) {
    const job = await Job.findById(jobId);
    if (job) context = `User is viewing the job "${job.title}" at ${job.company}.`;
  }

  const reply = await chatAssistantReply(history || [], context);
  res.json({ reply });
});
