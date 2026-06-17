import type { Metadata } from "next";
import { Geist, Geist_Mono, Kalam } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const kalam = Kalam({
  weight: ["300", "400", "700"],
  variable: "--font-kalam",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vaibhav Kushwaha | Software Engineer | Java & Backend Developer Portfolio",
  description:
    "Explore the software engineering portfolio of Vaibhav Kushwaha. Specializing in Java, Spring Boot, consistent hashing distributed caches, Kafka event streaming pipelines, and Web3 protocols. Secretary of C Square Club.",
  keywords: [
    "Vaibhav Kushwaha",
    "Software Engineer Portfolio",
    "Java Backend Developer",
    "Spring Boot Expert",
    "Distributed Systems Caching",
    "Kafka Ingestion Pipeline",
    "Competitive Programming LeetCode",
    "C Square Club President Secretary",
  ],
  authors: [{ name: "Vaibhav Kushwaha" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${kalam.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

