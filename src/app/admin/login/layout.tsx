import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "GemCertify Admin Login",
};

export default function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}
