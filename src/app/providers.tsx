"use client";

import { AuthProvider } from "@/context/AuthContext";
import VisitorTracker from "@/components/VisitorTracker";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <VisitorTracker />
      {children}
    </AuthProvider>
  );
}
