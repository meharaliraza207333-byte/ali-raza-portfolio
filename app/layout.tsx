import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/caveat/latin-600.css";
import "./globals.css";
import "./showcase.css";

export const metadata: Metadata = {
  title: "Ali Raza | Full Stack Developer in Lahore",
  description: "Explore Ali Raza’s web apps, stores and business websites. Full stack development with Next.js, React, Laravel and WordPress in Lahore, Pakistan.",
  applicationName: "Ali Raza Portfolio",
};

const themeScript = `try {
  if (localStorage.getItem('portfolio-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
  }
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
