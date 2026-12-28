import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { AiProvider } from "@/components/ai/AiContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApiKeyModal from "@/components/ai/ApiKeyModal";
import GeminiDrawer from "@/components/ai/GeminiDrawer";
import SplashScreen from "@/components/SplashScreen";

export const metadata: Metadata = {
  metadataBase: new URL("https://kal-exam-hai-mdu.vercel.app"),
  title: {
    default: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
    template: "%s",
  },
  description:
    "One-night exam prep vault & official Dec-2026 datesheet for MDU Rohtak & affiliated college B.Tech CSE 5th Sem students. All 6 subjects live: syllabus, 18 PYQs (2022–2025), RG solved guides, notes, YouTube one-shots, and a BYOK Gemini study tutor.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
    description:
      "All 6 MDU CSE 5th Sem subjects live — syllabus PDFs, 18 PYQs, RG solved books, digital & handwritten notes, one-shots, official datesheet, and a BYOK Gemini tutor.",
    type: "website",
    siteName: "Kal Exam Hai",
    locale: "en_IN",
    images: [
      {
        url: "/logo.jpg",
        width: 800,
        height: 800,
        alt: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
    description:
      "All 6 MDU CSE 5th Sem vaults live: syllabus, 18 PYQs, RG solved, notes, one-shots & Gemini AI tutor.",
    images: ["/logo.jpg"],
  },
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('keh_theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preload" as="image" href="/logo.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Fraunces:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col font-body">
        <ThemeProvider>
          <AiProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <ApiKeyModal />
            <GeminiDrawer />
            <SplashScreen />
          </AiProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
