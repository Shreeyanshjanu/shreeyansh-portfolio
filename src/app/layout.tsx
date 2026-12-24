import type { Metadata, Viewport } from "next";
import { Raleway, Montserrat } from "next/font/google";
import "./globals.css";
import { site, profile } from "@/data/portfolio";

const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway", weight: ["500", "600", "700", "800"] });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["400", "500", "600", "700"] });

const fullName = `${profile.firstName} ${profile.lastName}`;

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: site.title,
  description: site.description,
  authors: [{ name: fullName }],
  keywords: ["Shreeyansh Janu", "Software Engineer", "AI/ML Developer", "Flutter", "FastAPI", "LangChain", "Portfolio"],
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    siteName: fullName,
    ...(site.url ? { url: site.url } : {}),
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0b0b0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
