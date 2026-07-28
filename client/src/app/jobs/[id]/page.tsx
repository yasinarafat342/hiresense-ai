"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import api from "@/lib/api";
import { Job } from "@/types";
import { MapPin, Clock, DollarSign, Calendar, Sparkles } from "lucide-react";

export default function JobDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const res = await api.get(`/jobs/${id}`);
      return res.data as { job: Job; related: Job[] };
    },
  });

  if (isLoading) return <div className="text-center py-20 text-slate-500">Loading...</div>;
  if (!data) return <div className="text-center py-20 text-slate-500">Job not found.</div>;

  const { job, related } = data;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="relative w-full h-64 rounded-card overflow-hidden mb-6">
        <Image
          src={job.imageURL || "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200"}
          alt={job.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <span className="text-xs font-semibold text-secondary uppercase">{job.category}</span>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">{job.title}</h1>
          <p className="text-slate-500 mt-1">{job.company}</p>
        </div>
        <Link href={`/ai/cover-letter?jobId=${job._id}`} className="btn-primary flex items-center gap-2">
          <Sparkles size={16} /> Generate Cover Letter
        </Link>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-4">
        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
        <span className="flex items-center gap-1"><Clock size={14} /> {job.jobType}</span>
        {job.salaryMax > 0 && <span className="flex items-center gap-1"><DollarSign size={14} /> {job.salaryMin} - {job.salaryMax}</span>}
        <span className="flex items-center gap-1"><Calendar size={14} /> Apply by {new Date(job.deadline).toLocaleDateString()}</span>
      </div>

      {/* Description / Overview */}
      <section className="mt-8">
        <h2 className="font-semibold text-lg mb-2">Overview</h2>
        <p className="text-slate-600 whitespace-pre-line">{job.fullDescription}</p>
      </section>

      {/* Key information / specifications */}
      <section className="mt-8">
        <h2 className="font-semibold text-lg mb-2">Required Skills</h2>
        <div className="flex flex-wrap gap-2">
          {job.skillsRequired.map((s) => (
            <span key={s} className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">{s}</span>
          ))}
        </div>
      </section>

      {/* Related items */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-semibold text-lg mb-4">Related Jobs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((r) => (
              <Link key={r._id} href={`/jobs/${r._id}`} className="card p-4">
                <h3 className="font-semibold text-sm line-clamp-1">{r.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{r.company}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
