"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import JobCard from "@/components/JobCard";
import SkeletonCard from "@/components/SkeletonCard";
import { Job } from "@/types";
import { Search } from "lucide-react";

const CATEGORIES = ["Engineering", "Design", "Marketing", "Internships", "Data & AI", "Sales", "Support", "Product"];
const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [jobType, setJobType] = useState("");
  const [sort, setSort] = useState("-createdAt");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["jobs", search, category, jobType, sort, page],
    queryFn: async () => {
      const res = await api.get("/jobs", {
        params: { search, category, jobType, sort, page, limit: 8 },
      });
      return res.data as { jobs: Job[]; total: number; totalPages: number };
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Explore Jobs</h1>

      {/* Search + filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            className="input pl-9"
            placeholder="Search title, company..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select className="input w-auto" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input w-auto" value={jobType} onChange={(e) => { setJobType(e.target.value); setPage(1); }}>
          <option value="">All types</option>
          {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="input w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="-createdAt">Newest</option>
          <option value="createdAt">Oldest</option>
          <option value="-salaryMax">Salary: High to Low</option>
          <option value="salaryMin">Salary: Low to High</option>
        </select>
      </div>

      {/* Grid: 4 cards per row on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
          : data?.jobs.map((job) => <JobCard key={job._id} job={job} />)}
      </div>

      {!isLoading && data?.jobs.length === 0 && (
        <p className="text-center text-slate-500 py-16">No jobs match your filters.</p>
      )}

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: data.totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-card text-sm font-medium ${page === i + 1 ? "bg-primary text-white" : "bg-white border border-slate-200"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
