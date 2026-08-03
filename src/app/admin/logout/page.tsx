"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AdminLogout() {
  const { logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const performLogout = async () => {
      try {
        await logout();
        router.push("/");
      } catch (error) {
        console.error("Logout failed:", error);
        router.push("/");
      }
    };

    performLogout();
  }, [logout, router]);

  return (
    <div className="container-fluid bg-white p-0">
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Logging out...</span>
          </div>
          <p className="mt-3">Logging out...</p>
        </div>
      </div>
    </div>
  );
}
