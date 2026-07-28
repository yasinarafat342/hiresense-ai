"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useGoogleLogin } from "@/lib/useGoogleLogin";

export default function LoginPage() {
  const { login } = useAuth();
  const googleLogin = useGoogleLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail("demo@hiresense.ai");
    setPassword("demo1234");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
      <p className="text-sm text-slate-500 mb-6">Login to see your AI-matched jobs.</p>

      <form onSubmit={submit} className="card p-6 space-y-4">
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div>
          <label className="text-sm font-medium">Email</label>
          <input type="email" required className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input type="password" required minLength={6} className="input mt-1" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Logging in..." : "Login"}
        </button>
        <button type="button" onClick={fillDemo} className="w-full text-sm text-secondary font-medium">
          Use demo credentials
        </button>
        <button type="button" onClick={googleLogin} className="w-full border border-slate-300 rounded-card py-2 text-sm font-medium">
          Continue with Google
        </button>
      </form>

      <p className="text-sm text-slate-500 mt-4 text-center">
        No account? <Link href="/register" className="text-primary font-medium">Sign up</Link>
      </p>
    </div>
  );
}
