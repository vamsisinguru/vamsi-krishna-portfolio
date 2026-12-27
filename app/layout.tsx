import type { Metadata } from "next";
import { DM_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Vamsi Krishna Singuru | Python Full Stack Developer",
  description:
    "Portfolio of Vamsi Krishna Singuru — Python-focused software developer building web applications, APIs and practical digital solutions.",
  metadataBase: new URL("https://vamsi-krishna-portfolio-beta.vercel.app"),
  openGraph: {
    title: "Vamsi Krishna Singuru | Python Full Stack Developer",
    description: "Software developer portfolio — selected projects, skills and experience.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
