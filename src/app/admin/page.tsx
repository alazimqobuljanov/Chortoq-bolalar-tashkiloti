"use client";

import { useEffect, useState } from "react";
import AdminLogin, { hasAdminSession } from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setAuthed(hasAdminSession());
    setChecked(true);
  }, []);

  if (!checked) return null;

  return authed ? (
    <AdminDashboard />
  ) : (
    <AdminLogin onSuccess={() => setAuthed(true)} />
  );
}
