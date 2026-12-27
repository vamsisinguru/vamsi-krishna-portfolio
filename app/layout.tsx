import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vamsi Krishna Singuru | Python Full Stack Developer",
  description:
    "Portfolio of Vamsi Krishna Singuru — Python-focused software developer building web applications, APIs and practical digital solutions.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Vamsi Krishna Singuru | Python Full Stack Developer",
    description: "Software developer portfolio — selected projects, skills and experience.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
