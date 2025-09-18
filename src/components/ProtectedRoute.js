"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { user, loading, login, logout } = useAuth();
  console.log(loading);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth");
    }
  }, [user, loading, router]);

  if (loading) return "Loading...";

  return user && <>{children}</>;
}
