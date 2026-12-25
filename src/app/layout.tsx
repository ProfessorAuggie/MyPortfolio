import type { Metadata } from "next";
import "@fontsource-variable/geist/index.css";
import "@fontsource/kalam/latin-700.css";
import "./globals.css";

const title = "Vaibhav Kushwaha | Backend Software Engineer";
const description = "Explore Vaibhav’s Java and Spring Boot projects, from distributed caching and Kafka pipelines to interactive algorithm visualizations.";

export const metadata: Metadata = {
  title, description,
  metadataBase: new URL("https://professor-auggie.vercel.app"),
  openGraph: { title, description, images: [{url: "/assets/images/Vaibhav-640.jpg", alt: "Vaibhav Kushwaha"}] },
  authors: [{ name: "Vaibhav Kushwaha" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="dark antialiased">
    <body>{children}</body>
  </html>;
}
