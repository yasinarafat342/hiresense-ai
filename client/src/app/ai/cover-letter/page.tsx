"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Sparkles, RefreshCw, Copy } from "lucide-react";

function CoverLetterGenerator() {
  const params = useSearchParams();
  const jobId = params.get("jobId") || "";

  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("medium");
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!jobId) {
      setError("Open this page from a job's details page so we know which job to write for.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/ai/cover-letter", { jobId, tone, length });
      setLetter(res.data.coverLetter);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not generate a cover letter");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold flex items-center gap-2 mb-1">
        <Sparkles className="text-primary" /> AI Cover Letter Generator
      </h1>
      <p className="text-sm text-slate-500 mb-6">
        Uses your profile (skills, bio, resume summary) and the job description to draft a tailored letter.
      </p>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      <div className="card p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Tone</label>
            <select className="input mt-1" value={tone} onChange={(e) => setTone(e.target.value)}>
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="confident">Confident</option>
              <option value="enthusiastic">Enthusiastic</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Length</label>
            <select className="input mt-1" value={length} onChange={(e) => setLength(e.target.value)}>
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>
        </div>

        <button onClick={generate} disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? "Generating..." : letter ? <><RefreshCw size={16} /> Regenerate</> : "Generate"}
        </button>

        {letter && (
          <div className="relative">
            <textarea
              className="input mt-2 h-64"
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
            />
            <button
              onClick={() => navigator.clipboard.writeText(letter)}
              className="absolute top-4 right-2 text-slate-400 hover:text-primary"
              title="Copy"
            >
              <Copy size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CoverLetterPage() {
  return (
    <ProtectedRoute>
      <CoverLetterGenerator />
    </ProtectedRoute>
  );
}
