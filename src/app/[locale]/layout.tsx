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

  const pageTitle = isFa
    ? "مجید کارگر | برنامه نویس وب"
    : "Majid Kargar | Web Developer";

  const pageDescription = isFa
    ? "مجید کارگر، برنامه نویس وب با تمرکز بر توسعه فرانت اند و طراحی وب‌سایت."
    : "Majid Kargar is a web developer focused on front-end development and website design.";

  const socialTitle = isFa
    ? "مجید کارگر | توسعه دهنده فرانت اند"
    : "Majid Kargar | Front-End Developer";

  const socialDescription = isFa
    ? "وب‌سایت شخصی و نمونه‌کارهای مجید کارگر. آشنایی با پروژه‌ها و مهارت‌های من در توسعه وب."
    : "Personal portfolio of Majid Kargar. Explore my web development projects, skills, and experience.";

  const twitterTitle = isFa
    ? "مجید کارگر | توسعه دهنده وب"
    : "Majid Kargar | Web Developer";

  const twitterDescription = isFa
    ? "نمونه‌کارها، پروژه‌ها و اطلاعات بیشتر درباره مجید کارگر."
    : "Web development projects, portfolio, and information about Majid Kargar.";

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
            ? "مجید کارگر، برنامه نویس وب"
            : "Majid Kargar, Web Developer",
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
