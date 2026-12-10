import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ganapathi Kakarla — Data Scientist & AI Engineer",
  description:
    "Professional portfolio of Ganapathi Kakarla — Data Scientist & AI Engineer with healthcare expertise. Published researcher, certified in AI/ML with live deployed projects.",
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
