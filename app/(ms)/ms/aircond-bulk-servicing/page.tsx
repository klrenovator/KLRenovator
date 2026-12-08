import type { Metadata } from "next";
import { LocalizedBulkPage } from "@/components/project-pages/localized-seo-pages";
const canonical = "https://www.klrenovator.com/ms/aircond-bulk-servicing";
export const metadata: Metadata = { title: "Servis Aircond Pukal 20+ Unit | KL Renovator", description: "Sebut harga servis aircond pukal untuk 20 unit ke atas. Kadar permulaan promosi tertakluk pada syarat, HP, lokasi dan skop.", alternates: { canonical, languages: { "en-MY": "https://www.klrenovator.com/aircond-bulk-servicing", "ms-MY": canonical, "zh-MY": "https://www.klrenovator.com/zh/aircond-bulk-servicing", "x-default": "https://www.klrenovator.com/aircond-bulk-servicing" } } };
export default function Page(){return <LocalizedBulkPage locale="ms"/>;}
