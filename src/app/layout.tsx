import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ViewportRefresh from "@/components/ViewportRefresh";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import { ConditionalLayout } from "@/components/conditional-layout";

// Self-hosted variable fonts (latin): the Vercel build could not reliably fetch Google Fonts.
const openSans = localFont({
  src: "./fonts/open-sans-latin-wght-normal.woff2",
  weight: "300 800",
  variable: "--font-opensans",
});

const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans",
});

// Device-width viewport. Pinch-zoom is blocked with touch-action in globals.css: maximumScale/userScalable made iPad landscape keep the portrait width (blank strip on the right).
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  title: "InstaSignTracker",
  description: "Real Estate Signage Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
      >
        <ThemeProvider>
          <AuthProvider>
            <ViewportRefresh />
            <ConditionalLayout>{children}</ConditionalLayout>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
