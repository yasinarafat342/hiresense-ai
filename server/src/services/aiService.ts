import Groq from "groq-sdk";

let groqClient: Groq | null = null;
const getGroq = (): Groq => {
  if (!groqClient) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is missing — add it to server/.env to use AI features");
    }
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqClient;
};
const MODEL = process.env.AI_MODEL || "llama-3.3-70b-versatile";

interface JobLike {
  title: string;
  company: string;
  fullDescription: string;
  skillsRequired: string[];
}

interface UserLike {
  name: string;
  bio: string;
  skills: string[];
  resumeText: string;
}

export const generateCoverLetter = async (
  user: UserLike,
  job: JobLike,
  tone: string = "professional",
  length: string = "medium"
): Promise<string> => {
  const lengthGuide =
    length === "short" ? "3 short paragraphs" : length === "long" ? "5-6 paragraphs" : "4 paragraphs";

  const prompt = `You are a career-writing assistant. Step 1: silently identify which of the
candidate's skills/experience are most relevant to this job. Step 2: write a ${tone} cover
letter of about ${lengthGuide} using only that relevant information. Do not invent facts not
provided below. Output ONLY the final cover letter text, no preamble, no headers.

Candidate name: ${user.name}
Candidate bio: ${user.bio}
Candidate skills: ${user.skills.join(", ")}
Candidate resume summary: ${user.resumeText}

Job title: ${job.title}
Company: ${job.company}
Job description: ${job.fullDescription}
Required skills: ${job.skillsRequired.join(", ")}`;

  const completion = await getGroq().chat.completions.create({
    model: MODEL,
    messages: [{ role: "user", content: prompt }],
    temperature: 0.6,
    max_tokens: 700,
  });

  return completion.choices[0]?.message?.content?.trim() || "";
};

export const scoreJobMatch = async (
  user: UserLike,
  job: JobLike
): Promise<{ score: number; reasoning: string }> => {
  const prompt = `Compare the candidate to the job below. Respond ONLY with strict JSON:
{"score": <integer 0-100>, "reasoning": "<one sentence, no more than 25 words>"}

Candidate skills: ${user.skills.join(", ")}
Candidate resume summary: ${user.resumeText}

Job title: ${job.title}
Required skills: ${job.skillsRequired.join(", ")}
Job description: ${job.fullDescription}`;

  const completion = await getGroq().chat.completions.create({
    model: MODEL,
    messages: [{ role: "user", content: prompt }],
    temperature: 0.2,
    max_tokens: 150,
  });

  const raw = completion.choices[0]?.message?.content?.trim() || "{}";
  try {
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return { score: Number(parsed.score) || 0, reasoning: parsed.reasoning || "" };
  } catch {
    return { score: 0, reasoning: "Could not evaluate match." };
  }
};

export const chatAssistantReply = async (
  history: { role: "user" | "assistant"; content: string }[],
  context: string
): Promise<string> => {
  const systemPrompt = `You are HireSense AI's assistant. You help users navigate the job
board, understand job postings, and improve their applications. Context you know about
right now: ${context}. Keep answers concise (under 120 words) and suggest a natural
follow-up question at the end when useful.`;

  const completion = await getGroq().chat.completions.create({
    model: MODEL,
    messages: [{ role: "system", content: systemPrompt }, ...history],
    temperature: 0.5,
    max_tokens: 400,
  });

  return completion.choices[0]?.message?.content?.trim() || "";
};
