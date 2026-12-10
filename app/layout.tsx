
import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://englishwafaa.vercel.app"),

  title: {
    default: "Wafaa for English Language",
    template: "%s | Wafaa English",
  },

  description:
    "Learn English easily with Wafaa. Grammar, vocabulary, reading and practical English lessons.",

  applicationName: "Wafaa English",

  openGraph: {
    title: "Wafaa for English Language | Learn English Easily",
    description:
      "تعلم الإنجليزية بسهولة مع Wafaa من خلال دروس مبسطة في القواعد والمفردات والقراءة.",
    url: "https://englishwafaa.vercel.app/",
    siteName: "Wafaa English",
    locale: "ar",
    type: "website",
    images: [
      {
        url: "/wafaa.png",
        width: 1200,
        height: 630,
        alt: "Wafaa for English Language",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Wafaa for English Language",
    description:
      "Learn English easily with simple lessons in grammar, vocabulary and reading.",
        images: ["/wafaa.png"],
  },

  icons: {
    icon: [{ url: "/wafaa.png", type: "image/png" }],
    shortcut: "/wafaa.png",
    apple: "/wafaa.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body
        className={`${cairo.variable} ${inter.variable} bg-[#090a0f] text-slate-100 antialiased`}
        style={{
          fontFamily:
            "var(--font-cairo), var(--font-inter), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
