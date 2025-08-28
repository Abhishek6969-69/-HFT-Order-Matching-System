import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner"; 
import "./globals.css";

// Google Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Metadata for SEO & sharing
export const metadata: Metadata = {
  title: "HFT Exchange",
  description: "High-Frequency Trading Exchange Dashboard",
  openGraph: {
    title: "HFT Exchange",
    description: "A modern trading platform with real-time order matching",
    url: "https://yourdomain.com",
    siteName: "HFT Exchange",
    images: [
      {
        url: "/og-image.png", // Place a real image in /public
        width: 1200,
        height: 630,
        alt: "HFT Exchange Dashboard"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@yourhandle",
    creator: "@yourhandle",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-black dark:bg-neutral-950 dark:text-white`}
      >
        {/* Theme provider for dark/light mode */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          {/* Toast notifications */}
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
