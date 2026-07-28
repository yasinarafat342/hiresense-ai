import Link from "next/link";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">HireSense AI</h3>
          <p className="text-sm text-slate-400">
            An AI-powered job board that matches candidates to roles and helps write better applications.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/jobs" className="hover:text-white">Browse Jobs</Link></li>
            <li><Link href="/jobs/add" className="hover:text-white">Post a Job</Link></li>
            <li><Link href="/ai/recommendations" className="hover:text-white">AI Matches</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Connect</h4>
          <div className="flex gap-4 text-sm mb-3">
            <a href="mailto:hello@hiresense.ai" className="hover:text-white flex items-center gap-1">
              <Mail size={16} /> hello@hiresense.ai
            </a>
          </div>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white"><Github size={18} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-slate-500 py-4 border-t border-slate-800">
        © {new Date().getFullYear()} HireSense AI. All rights reserved.
      </div>
    </footer>
  );
}
