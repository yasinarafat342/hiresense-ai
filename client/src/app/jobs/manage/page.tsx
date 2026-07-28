"use client";

import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Job } from "@/types";
import { Eye, Trash2 } from "lucide-react";

function ManageJobsTable() {
  const qc = useQueryClient();
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["myJobs"],
    queryFn: async () => (await api.get("/jobs/mine")).data as Job[],
  });

  const remove = async (id: string) => {
    if (!confirm("Delete this job posting?")) return;
    await api.delete(`/jobs/${id}`);
    qc.invalidateQueries({ queryKey: ["myJobs"] });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage Jobs</h1>
        <Link href="/jobs/add" className="btn-primary text-sm">+ Post a Job</Link>
      </div>

      {isLoading ? (
        <p className="text-slate-500">Loading...</p>
      ) : jobs?.length === 0 ? (
        <p className="text-slate-500">You haven&apos;t posted any jobs yet.</p>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Category</th>
                <th className="p-3">Type</th>
                <th className="p-3">Deadline</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs?.map((job) => (
                <tr key={job._id} className="border-t border-slate-100">
                  <td className="p-3 font-medium">{job.title}</td>
                  <td className="p-3">{job.category}</td>
                  <td className="p-3">{job.jobType}</td>
                  <td className="p-3">{new Date(job.deadline).toLocaleDateString()}</td>
                  <td className="p-3">
                    <div className="flex justify-end gap-3">
                      <Link href={`/jobs/${job._id}`} className="text-primary" title="View"><Eye size={16} /></Link>
                      <button onClick={() => remove(job._id)} className="text-red-500" title="Delete"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function ManageJobsPage() {
  return (
    <ProtectedRoute>
      <ManageJobsTable />
    </ProtectedRoute>
  );
}
