import Link from "next/link";
import Image from "next/image";
import { Sparkles, Target, FileText, MessageSquare, Search, Rocket, Users } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      {/* Hero — capped height, clear CTA */}
      <section className="h-[65vh] min-h-[420px] flex items-center bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center w-full">
          <div>
            <span className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-xs font-medium mb-4">
              <Sparkles size={14} /> AI-powered job matching
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Find the right job. Let AI write the pitch.
            </h1>
            <p className="mt-4 text-white/90 max-w-md">
              HireSense AI scores every job against your profile and drafts a tailored cover letter in seconds.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/jobs" className="bg-white text-primary font-semibold px-5 py-3 rounded-card">
                Browse Jobs
              </Link>
              <Link href="/register" className="border border-white/60 px-5 py-3 rounded-card font-semibold">
                Get Started
              </Link>
            </div>
          </div>
          <div className="relative h-64 md:h-80 rounded-card overflow-hidden hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800"
              alt="Team collaborating"
              fill
              className="object-cover rounded-card"
            />
          </div>
        </div>
      </section>

      {/* 1. Stats */}
      <section className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          ["1,200+", "Active listings"],
          ["340", "Companies hiring"],
          ["92%", "Match accuracy"],
          ["8k+", "Cover letters generated"],
        ].map(([n, l]) => (
          <div key={l}>
            <div className="text-3xl font-extrabold text-primary">{n}</div>
            <div className="text-sm text-slate-500 mt-1">{l}</div>
          </div>
        ))}
      </section>

      {/* 2. Features */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-center mb-10">Why HireSense AI</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: "Smart Matching", desc: "AI scores every posting against your skills and resume, with a plain-English reason." },
            { icon: FileText, title: "Cover Letter Generator", desc: "Custom prompt templates, adjustable length, regenerate until it's right." },
            { icon: MessageSquare, title: "AI Assistant", desc: "Ask questions about any listing or your applications, with follow-up context." },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <f.icon className="text-primary mb-3" size={28} />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How it works */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              [Search, "Search", "Filter by category, type, location and salary."],
              [Users, "Build profile", "Add your skills and a short resume summary."],
              [Sparkles, "Get matched", "AI ranks jobs and explains the fit."],
              [Rocket, "Apply", "Generate a tailored cover letter and submit."],
            ].map(([Icon, t, d]: any) => (
              <div key={t} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} />
                </div>
                <h4 className="font-semibold">{t}</h4>
                <p className="text-sm text-slate-500 mt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Categories */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-center mb-10">Popular categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Engineering", "Design", "Marketing", "Internships", "Data & AI", "Sales", "Support", "Product"].map((c) => (
            <Link key={c} href={`/jobs?category=${encodeURIComponent(c)}`} className="card p-4 text-center font-medium hover:border-primary">
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">What candidates say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["The AI match score saved me hours of scrolling through irrelevant listings.", "Nusrat, Frontend Dev"],
              ["Generated cover letter needed only small edits — huge time saver.", "Rafi, Backend Intern"],
              ["Filtering by category and salary made the search actually usable.", "Tania, UI Designer"],
            ].map(([q, a]) => (
              <div key={a} className="card p-6">
                <p className="text-sm text-slate-600">&ldquo;{q}&rdquo;</p>
                <p className="text-sm font-semibold text-slate-800 mt-4">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-center mb-10">FAQ</h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            ["Is HireSense AI free to use?", "Yes, browsing and applying to jobs is free for job seekers."],
            ["How does the AI matching work?", "It compares your skills and resume summary against each job's requirements and returns a score with reasoning."],
            ["Can I edit the AI-generated cover letter?", "Yes — it's a starting draft you can regenerate or edit before submitting."],
          ].map(([q, a]) => (
            <details key={q} className="card p-4">
              <summary className="font-medium cursor-pointer">{q}</summary>
              <p className="text-sm text-slate-500 mt-2">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 7. CTA */}
      <section className="bg-primary text-white py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">Ready to find your next role?</h2>
        <p className="text-white/80 mt-2">Create a profile and get AI-ranked matches in minutes.</p>
        <Link href="/register" className="inline-block bg-white text-primary font-semibold px-6 py-3 rounded-card mt-6">
          Create your profile
        </Link>
      </section>
    </div>
  );
}
