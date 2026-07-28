export interface User {
  _id: string;
  name: string;
  email: string;
  role: "seeker" | "employer" | "admin";
  skills?: string[];
  bio?: string;
  resumeText?: string;
  token?: string;
}

export interface Job {
  _id: string;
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
  imageURL?: string;
  deadline: string;
  createdAt: string;
  postedBy: { _id: string; name: string };
}

export interface Recommendation {
  job: Job;
  score: number;
  reasoning: string;
}
