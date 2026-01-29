import type { Metadata } from "next";
import AdminNavbar from "@/components/layout/AdminNavbar";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "GemCertify Admin Dashboard",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar />
      <div className="pt-20">
        {children}
      </div>
    </div>
  );
}
