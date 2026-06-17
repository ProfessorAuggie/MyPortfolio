import type { Metadata } from "next";
import { Fredoka, Space_Mono } from "next/font/google";
import "./globals.css";

const fontHeading = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
});

const fontBody = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-body",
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
      className={`${fontHeading.variable} ${fontBody.variable} h-full antialiased`}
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

