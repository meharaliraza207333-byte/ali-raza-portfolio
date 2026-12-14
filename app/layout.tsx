import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ali Raza | Full Stack Developer",
  description:
    "Ali Raza is a Lahore-based Full Stack Developer building responsive web experiences with React, Next.js, PHP, Laravel, and WordPress.",
  applicationName: "Ali Raza Portfolio",
  icons: {
    icon: "/Assets/img/ali-raza-logo.png",
    apple: "/Assets/img/ali-raza-logo.png",
  },
};

const themeScript = `(() => {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    const theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.add('js');
  } catch {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#f6f6f1" />
        <meta name="color-scheme" content="dark light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
