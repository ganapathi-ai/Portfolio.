import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ganapathi Kakarla — Portfolio",
  description:
    "Portfolio of Ganapathi Kakarla — PGDM in AI & Data Science in Healthcare, Health Informatics, Data, AI, Product & Business Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-ice/30 selection:text-arctic">
        {children}
      </body>
    </html>
  );
}
