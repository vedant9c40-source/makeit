import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Make It",
  description: "A Next.js app with Better Auth and Neon PostgreSQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

