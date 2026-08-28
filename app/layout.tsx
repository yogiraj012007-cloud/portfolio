import type { Metadata } from "next";
import { Hurricane } from "next/font/google";
import "./globals.css";
import FloatingNav from "@/components/FloatingNav";

const hurricane = Hurricane({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-hurricane",
});

export const metadata: Metadata = {
  title: "Yogiraj Kulkarni | Software Engineer & CS Student",
  description:
    "Portfolio of Yogiraj Kulkarni — Computer Science and Business Systems student building scalable software and AI-driven solutions. Open to internships at Google and Microsoft.",
  keywords: [
    "Yogiraj Kulkarni",
    "Software Engineer",
    "Portfolio",
    "Computer Science",
    "Full-Stack Developer",
    "AI",
    "Next.js",
  ],
  authors: [{ name: "Yogiraj Kulkarni" }],
  openGraph: {
    title: "Yogiraj Kulkarni | Software Engineer & CS Student",
    description:
      "Building scalable software and AI-driven solutions to solve real-world problems.",
    url: "https://yogirajkulkarni.dev",
    siteName: "Yogiraj Kulkarni Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogiraj Kulkarni | Software Engineer",
    description:
      "Building scalable software and AI-driven solutions to solve real-world problems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hurricane.variable}`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary font-body antialiased">
        <FloatingNav />
        {children}
      </body>
    </html>
  );
}
