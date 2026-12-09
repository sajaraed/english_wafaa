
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
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "Wafaa for English Language | تعلم الإنجليزية بسهولة",
    template: "%s | Wafaa English",
  },

  description:
    "Wafaa for English Language - منصة تعليمية لتعلم اللغة الإنجليزية من خلال شروحات مبسطة للقواعد والمفردات والقراءة والنصائح التعليمية.",

  keywords: [
    "تعلم اللغة الإنجليزية",
    "قواعد اللغة الإنجليزية",
    "English Grammar",
    "English Learning",
    "Present Simple",
    "First Conditional",
    "Wafaa English",
  ],

  authors: [{ name: "Wafaa for English Language" }],
  creator: "Wafaa for English Language",
  applicationName: "Wafaa English",

  icons: {
    icon: "/wafaa.png",
    shortcut: "/wafaa.png",
    apple: "/wafaa.png",
  },

  openGraph: {
    type: "website",
    locale: "ar",
    url: "/",
    siteName: "Wafaa English",
    title: "Wafaa for English Language | تعلم الإنجليزية بسهولة",
    description:
      "تعلم الإنجليزية بطريقة سهلة وممتعة من خلال شروحات مبسطة للقواعد والمفردات والقراءة والنصائح التعليمية.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Wafaa for English Language",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Wafaa for English Language | تعلم الإنجليزية بسهولة",
    description:
      "تعلم الإنجليزية بطريقة سهلة وممتعة من خلال شروحات وأمثلة تعليمية.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#233d65",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#faf9f6] font-[family-name:var(--font-cairo)] antialiased">
        {children}
      </body>
    </html>
  );
}
