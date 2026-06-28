import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Junaid Nawaz | AI & Agentic Development Portfolio",
  description:
    "Showcasing AI/ML projects with Streamlit, LangGraph, and n8n automations. Built by Junaid Nawaz for IDEOversity Certificate Submission.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-gray-950 text-white">{children}</body>
    </html>
  );
}
