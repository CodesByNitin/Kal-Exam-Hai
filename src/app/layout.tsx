import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { AiProvider } from "@/components/ai/AiContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApiKeyModal from "@/components/ai/ApiKeyModal";
import GeminiDrawer from "@/components/ai/GeminiDrawer";

export const metadata: Metadata = {
  title: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
  description:
    "One-night exam prep vault & official Dec-2026 datesheet for MDU Rohtak & affiliated college B.Tech CSE 5th Sem students. Syllabus, PYQs, RG solved guides, digital & handwritten notes, teacher docs, YouTube one-shots, and a BYOK Gemini study tutor.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    title: "Kal Exam Hai — MDU B.Tech CSE 5th Sem Exam Desk",
    description:
      "Everything for MDU CSE 5th Sem, organized for rapid revision. Live Software Engineering vault, full 110-row MDU datesheet, and BYOK Gemini study tutor.",
    type: "website",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap"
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
          </AiProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
