import type { Metadata } from "next";
import "../Assets/CSS/style.css";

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
    const theme = saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.add('js');
  } catch {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#06070c" />
        <meta name="color-scheme" content="dark light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
