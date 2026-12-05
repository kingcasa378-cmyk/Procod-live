import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { StudyProvider } from "@/components/providers/study-provider";

export const metadata: Metadata = {
  title: "PROCOD — Uganda NCDC Chemistry Curriculum Hub",
  description: "Chemistry lessons, quizzes, and study progress for Senior 1 to Senior 4.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <StudyProvider>{children}</StudyProvider>
      </body>
    </html>
  );
}
