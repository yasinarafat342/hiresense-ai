import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, DollarSign } from "lucide-react";
import { Job } from "@/types";

export default function JobCard({ job }: { job: Job }) {
  return (
    <div className="card">
      <div className="relative w-full h-40 bg-slate-100">
        <Image
          src={job.imageURL || "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600"}
          alt={job.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-semibold text-secondary uppercase">{job.category}</span>
        <h3 className="font-bold text-slate-800 mt-1 line-clamp-1">{job.title}</h3>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2 flex-1">{job.shortDescription}</p>

        <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-3">
          <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
          <span className="flex items-center gap-1"><Clock size={14} /> {job.jobType}</span>
          {job.salaryMax > 0 && (
            <span className="flex items-center gap-1"><DollarSign size={14} /> {job.salaryMin}-{job.salaryMax}</span>
          )}
        </div>

        <Link href={`/jobs/${job._id}`} className="btn-primary text-center text-sm mt-4">
          View Details
        </Link>
      </div>
    </div>
  );
}
