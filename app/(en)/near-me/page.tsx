import type { Metadata } from "next";
import { padMetaDescription } from "@/lib/seo-description-optimizer";
import { clampMetaTitle } from "@/lib/seo-title-optimizer";
import { buildTrilingualHreflang } from "@/lib/hreflang-canonical";
import NearMeClient from "./near-me-client";
import { BreadcrumbSchema } from "@/components/breadcrumb-schema";

export const metadata: Metadata = {
  title: clampMetaTitle("Aircond Service Near Me — KL & Selangor | KL Renovator"),
  description:
    padMetaDescription("Aircond service near you in KL & Selangor. Get upfront pricing, service for major brands and a WhatsApp reply within 30 minutes. Chemical wash from RM 120."),
  alternates: buildTrilingualHreflang("/near-me"),
  openGraph: {
    title: clampMetaTitle("Aircond Service Near Me — KL & Selangor | KL Renovator"),
    description:
      "Aircond service across KL & Selangor with upfront pricing, major-brand support and a WhatsApp reply within 30 minutes. Chemical wash from RM 120.",
    url: "https://www.klrenovator.com/near-me",
    type: "website",
    locale: "en_MY",
    alternateLocale: ["ms_MY", "zh_MY"],
    images: [
      {
        url: "https://www.klrenovator.com/hero/york-aircond-chemical-overhaul-subang-jaya-26.webp",
        width: 1200,
        height: 630,
        alt: "KL Renovator aircond technician — local service across KL & Selangor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: clampMetaTitle("Aircond Service Near Me — KL & Selangor | KL Renovator"),
    description:
      "Aircond service across KL & Selangor. Check appointment availability, get upfront pricing and a WhatsApp reply within 30 minutes.",
    images: ["https://www.klrenovator.com/hero/york-aircond-chemical-overhaul-subang-jaya-26.webp"],
  },
};

export default function NearMePage() {
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.klrenovator.com/" },
        { name: "Aircond Service Near Me", url: "https://www.klrenovator.com/near-me" },
      ]} />
      <NearMeClient initialLang="en" />
    </>
  );
}
