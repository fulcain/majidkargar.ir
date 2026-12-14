import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";
import "../../style/devicons.min.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/src/i18n/routing";
import { notFound } from "next/navigation";

const mikhak = localFont({
  src: "../../style/fonts/Mikhak-VF.ttf",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFa = locale === "fa";

  // Main SEO metadata
  const pageTitle = isFa
    ? "مجید کارگر | برنامه نویس فرانت اند"
    : "Majid Kargar | Front End Developer";

  const pageDescription = isFa
    ? "مجید کارگر، برنامه نویس فرانت اند و توسعه دهنده وب با تمرکز بر طراحی و ساخت وب‌سایت‌های مدرن."
    : "Majid Kargar is a front-end developer creating modern, responsive, and user-friendly websites and web experiences.";

  // Open Graph metadata (Facebook, LinkedIn, WhatsApp, etc.)
  const socialTitle = isFa
    ? "مجید کارگر | ایده‌ها را به تجربه‌های دیجیتال تبدیل می‌کنم"
    : "Majid Kargar | Turning Ideas Into Digital Experiences";

  const socialDescription = isFa
    ? "از طراحی رابط کاربری تا توسعه وب؛ نگاهی به پروژه‌ها، مهارت‌ها و مسیر کاری من در دنیای توسعه وب."
    : "A look into my work, projects, and approach to building the web. Explore my portfolio and see how I turn ideas into functional digital experiences.";

  // Twitter / X metadata
  const twitterTitle = isFa
    ? "مجید کارگر | توسعه دهنده وب"
    : "Majid Kargar | Developer, Creator & Problem Solver";

  const twitterDescription = isFa
    ? "پروژه‌ها و تجربه‌های من در دنیای طراحی و توسعه وب را ببینید."
    : "Exploring the intersection of design and development. Take a look at my projects, skills, and the things I've been building.";

  return {
    title: pageTitle,
    description: pageDescription,

    metadataBase: new URL("https://majidkargar.ir"),

    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },

    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: `https://majidkargar.ir/${locale}`,
      siteName: isFa ? "مجید کارگر" : "Majid Kargar",
      locale: isFa ? "fa_IR" : "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image.svg",
          width: 1200,
          height: 630,
          alt: isFa
            ? "مجید کارگر | توسعه دهنده وب"
            : "Majid Kargar | Front End Developer",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: twitterTitle,
      description: twitterDescription,
      images: ["/opengraph-image.svg"],
    },

    icons: {
      shortcut: "/favicon.ico",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const isFa = locale === "fa";

  return (
    <html
      lang={isFa ? "fa-IR" : "en-US"}
      dir={isFa ? "rtl" : "ltr"}
      className={`${mikhak.className}`}
    >
      <body className="bg-black">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
