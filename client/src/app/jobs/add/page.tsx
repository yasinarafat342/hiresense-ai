"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";

const CATEGORIES = ["Engineering", "Design", "Marketing", "Internships", "Data & AI", "Sales", "Support", "Product"];
const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract", "Remote"];

function AddJobForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "", company: "", shortDescription: "", fullDescription: "",
    location: "", jobType: "Full-time", category: "Engineering",
    salaryMin: "", salaryMax: "", skillsRequired: "", imageURL: "", deadline: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string) => setForm({ ...form, [k]: v });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/jobs", {
        ...form,
        salaryMin: Number(form.salaryMin) || 0,
        salaryMax: Number(form.salaryMax) || 0,
        skillsRequired: form.skillsRequired.split(",").map((s) => s.trim()).filter(Boolean),
      });
      router.push("/jobs/manage");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Post a Job</h1>
      <form onSubmit={submit} className="card p-6 space-y-4">
        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Title</label>
            <input required className="input mt-1" value={form.title} onChange={(e) => set("title", e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Company</label>
            <input required className="input mt-1" value={form.company} onChange={(e) => set("company", e.target.value)} />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Short description (max 200 chars)</label>
          <input required maxLength={200} className="input mt-1" value={form.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} />
        </div>

        <div>
          <label className="text-sm font-medium">Full description</label>
          <textarea required rows={5} className="input mt-1" value={form.fullDescription} onChange={(e) => set("fullDescription", e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Location</label>
            <input required className="input mt-1" value={form.location} onChange={(e) => set("location", e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Job Type</label>
            <select className="input mt-1" value={form.jobType} onChange={(e) => set("jobType", e.target.value)}>
              {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">Category</label>
            <select className="input mt-1" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Salary min</label>
            <input type="number" className="input mt-1" value={form.salaryMin} onChange={(e) => set("salaryMin", e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Salary max</label>
            <input type="number" className="input mt-1" value={form.salaryMax} onChange={(e) => set("salaryMax", e.target.value)} />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium">Required skills (comma-separated)</label>
          <input required className="input mt-1" placeholder="React, Node.js, MongoDB" value={form.skillsRequired} onChange={(e) => set("skillsRequired", e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Image URL (optional)</label>
            <input className="input mt-1" value={form.imageURL} onChange={(e) => set("imageURL", e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Application deadline</label>
            <input required type="date" className="input mt-1" value={form.deadline} onChange={(e) => set("deadline", e.target.value)} />
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Posting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default function AddJobPage() {
  return (
    <ProtectedRoute>
      <AddJobForm />
    </ProtectedRoute>
  );
}
