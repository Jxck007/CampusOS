"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";

export default function FacultyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProtectedRoute allowedRoles={["faculty"]}>{children}</ProtectedRoute>;
}
