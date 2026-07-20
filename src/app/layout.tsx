import type { Metadata } from "next";
import "./globals.css";
import BackgroundShader from "@/components/BackgroundShader";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Kamran | Premium AI Developer & Video Editor Portfolio",
  description: "Kamran is a premium Frontend Developer & AI Automation Engineer crafting high-performance digital experiences and automation workflows.",
  openGraph: {
    title: "Kamran | Premium AI Developer & Video Editor Portfolio",
    description: "Kamran is a premium Frontend Developer & AI Automation Engineer crafting high-performance digital experiences and automation workflows.",
    type: "website",
    locale: "en_US",
    url: "https://kamran.dev",
    siteName: "Kamran Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamran | Premium AI Developer & Video Editor Portfolio",
    description: "Kamran is a premium Frontend Developer & AI Automation Engineer crafting high-performance digital experiences and automation workflows.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Kamran",
              "jobTitle": "Frontend Developer & AI Automation Engineer",
              "url": "https://kamran.dev",
              "sameAs": [
                "https://github.com/itxunknown39-web",
                "https://linkedin.com/in/kamran"
              ]
            })
          }}
        />
      </head>
      <body className="bg-background text-on-background font-body-md antialiased overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container relative min-h-screen">
        <BackgroundShader />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>

  );
}

