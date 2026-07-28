"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Briefcase } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const loggedOutLinks = [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const loggedInLinks = [
    ...loggedOutLinks,
    { href: "/ai/recommendations", label: "AI Matches" },
    { href: "/jobs/manage", label: "Manage Jobs" },
  ];

  const links = user ? loggedInLinks : loggedOutLinks;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <Briefcase size={22} />
          HireSense AI
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-primary">
              {l.label}
            </Link>
          ))}
          {user ? (
            <button onClick={logout} className="btn-secondary text-sm">
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-primary">
                Login
              </Link>
              <Link href="/register" className="btn-primary text-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 border-t border-slate-100">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-600" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          {user ? (
            <button onClick={logout} className="btn-secondary text-sm w-fit">
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-slate-600">Login</Link>
              <Link href="/register" className="btn-primary text-sm w-fit">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
