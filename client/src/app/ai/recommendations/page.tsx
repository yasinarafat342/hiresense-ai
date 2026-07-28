"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Recommendation } from "@/types";
import { Sparkles } from "lucide-react";

function Recommendations() {
  const [minScore, setMinScore] = useState(0);

  const { data, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["recommendations"],
    queryFn: async () => (await api.get("/ai/recommendations")).data.recommendations as Recommendation[],
  });

  const filtered = (data || []).filter((r) => r.score >= minScore);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="text-primary" /> AI Job Matches
          </h1>
          <p className="text-sm text-slate-500">Ranked by fit against your profile skills and resume summary.</p>
        </div>
        <button onClick={() => refetch()} disabled={isFetching} className="btn-secondary text-sm">
          {isFetching ? "Refreshing..." : "Refresh matches"}
        </button>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <label className="text-sm font-medium">Minimum score</label>
        <input type="range" min={0} max={100} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} />
        <span className="text-sm text-slate-500">{minScore}</span>
      </div>

      {isLoading ? (
        <p className="text-slate-500">Scoring jobs against your profile...</p>
      ) : filtered.length === 0 ? (
        <p className="text-slate-500">No matches yet — add skills and a resume summary to your profile, then refresh.</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((r) => (
            <div key={r.job._id} className="card p-4 flex justify-between items-center gap-4">
              <div>
                <Link href={`/jobs/${r.job._id}`} className="font-semibold hover:text-primary">{r.job.title}</Link>
                <p className="text-sm text-slate-500">{r.job.company} · {r.job.location}</p>
                <p className="text-xs text-slate-500 mt-1">{r.reasoning}</p>
              </div>
              <div className="shrink-0 text-center">
                <div className="text-xl font-bold text-primary">{r.score}%</div>
                <div className="text-xs text-slate-400">match</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function RecommendationsPage() {
  return (
    <ProtectedRoute>
      <Recommendations />
    </ProtectedRoute>
  );
}
