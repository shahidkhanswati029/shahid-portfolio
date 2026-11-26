import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const display = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Shahid Khan Swati | Full Stack & AI Engineer",
  description:
    "Portfolio of Shahid Khan Swati — Full Stack Software Engineer with 2+ years of experience building MERN/PERN products and AI-powered features.",
  keywords: [
    "Shahid Khan Swati",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js",
    "React",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Shahid Khan Swati" }],
  openGraph: {
    title: "Shahid Khan Swati | Full Stack & AI Engineer",
    description:
      "2+ years building production web products and intelligent AI features.",
    type: "website",
  },
};

const themeInitScript = `
(() => {
  try {
    const stored = localStorage.getItem('portfolio-theme');
    const theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    root.dataset.theme = theme;
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative min-h-full bg-background font-sans text-foreground">
        <ThemeProvider>
          <div className="noise" aria-hidden />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
