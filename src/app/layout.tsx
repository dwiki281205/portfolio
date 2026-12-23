import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { ScrollCompanion } from "@/components/ui/ScrollCompanion";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";
import { PreloaderCurtain } from "@/components/ui/PreloaderCurtain";
import { EasterEggProvider } from "@/components/ui/DontClickButton";
import { Navbar } from "@/components/layout/Navbar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Muhamad Dwiki Darmawan — Full-Stack Web Developer",
  description:
    "Portofolio pribadi Muhamad Dwiki Darmawan, Mahasiswa D3 Manajemen Informatika Politeknik Negeri Padang yang membangun aplikasi web end-to-end dengan Laravel, Vue.js, Next.js, dan Docker.",
  keywords: [
    "Muhamad Dwiki Darmawan",
    "Full-Stack Web Developer",
    "Portfolio",
    "Laravel",
    "Vue.js",
    "Next.js",
    "TypeScript",
    "Docker",
    "Politeknik Negeri Padang",
  ],
  authors: [{ name: "Muhamad Dwiki Darmawan" }],
  openGraph: {
    title: "Muhamad Dwiki Darmawan — Full-Stack Web Developer",
    description:
      "Membangun aplikasi web end-to-end dengan Laravel, Vue.js, Next.js, dan Docker.",
    type: "website",
    locale: "id_ID",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('dwiki-portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`dark max-w-full overflow-x-clip ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="relative min-h-screen w-full max-w-full overflow-x-clip bg-bg text-ink antialiased selection:bg-[#00F5A0] selection:text-[#050B14]">
        <div
          aria-hidden="true"
          className="ambient-backdrop pointer-events-none fixed inset-0 -z-10"
        />
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-[60] hidden opacity-[0.03] md:block"
        />
        <ThemeProvider>
          <SmoothScrollProvider>
            <EasterEggProvider>
              <CursorSpotlight />
              <PreloaderCurtain />
              <ScrollProgressBar />
              <Navbar />
              {children}
              <ScrollCompanion />
            </EasterEggProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
