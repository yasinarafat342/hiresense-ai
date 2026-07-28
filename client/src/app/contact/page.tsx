"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-3xl font-bold mb-4">Contact us</h1>
        <p className="text-slate-600 mb-6">Questions, feedback, or partnership ideas — reach out.</p>
        <div className="space-y-3 text-sm text-slate-600">
          <p className="flex items-center gap-2"><Mail size={16} /> hello@hiresense.ai</p>
          <p className="flex items-center gap-2"><Phone size={16} /> +880 1XXX-XXXXXX</p>
          <p className="flex items-center gap-2"><MapPin size={16} /> Dhaka, Bangladesh</p>
        </div>
      </div>

      <form onSubmit={submit} className="card p-6 space-y-4">
        {sent && <p className="text-sm text-secondary">Thanks — we&apos;ll get back to you soon.</p>}
        <div>
          <label className="text-sm font-medium">Name</label>
          <input required className="input mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input required type="email" className="input mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium">Message</label>
          <textarea required rows={4} className="input mt-1" />
        </div>
        <button type="submit" className="btn-primary w-full">Send message</button>
      </form>
    </div>
  );
}
