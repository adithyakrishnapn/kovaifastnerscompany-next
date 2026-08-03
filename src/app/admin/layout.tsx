import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel - Kovai Fastners",
  description: "Admin panel for managing Kovai Fastners content",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
