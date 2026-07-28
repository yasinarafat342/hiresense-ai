"use client";

import { useCallback } from "react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import api from "./api";

export function useGoogleLogin() {
  const router = useRouter();

  return useCallback(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    console.log("DEBUG clientId:", clientId);
    console.log("DEBUG window.google:", typeof window !== "undefined" ? (window as any).google : "no window");
    if (!clientId || typeof window === "undefined" || !(window as any).google) {
      alert("Google login isn't configured yet - set NEXT_PUBLIC_GOOGLE_CLIENT_ID and load the GSI script.");
      return;
    }

    (window as any).google.accounts.id.initialize({
      client_id: clientId,
      callback: async (response: any) => {
        const payload = JSON.parse(atob(response.credential.split(".")[1]));
        const res = await api.post("/auth/google", {
          name: payload.name,
          email: payload.email,
          photoURL: payload.picture,
        });
        Cookies.set("token", res.data.token, { expires: 7 });
        router.push("/jobs");
      },
    });

    (window as any).google.accounts.id.prompt();
  }, [router]);
}
