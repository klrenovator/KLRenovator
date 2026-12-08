import type { Metadata } from "next";
import { LocalizedPutrajayaPage } from "@/components/project-pages/localized-seo-pages";
const canonical = "https://www.klrenovator.com/ms/servis-aircond-putrajaya";
export const metadata: Metadata = { title: "Servis Aircond Putrajaya | Pembersihan & Penyelenggaraan", description: "Pertanyaan servis aircond untuk rumah, apartmen dan pejabat di Putrajaya. Liputan serta janji temu disahkan mengikut alamat.", alternates: { canonical, languages: { "en-MY": "https://www.klrenovator.com/aircond-service-putrajaya", "ms-MY": canonical, "zh-MY": "https://www.klrenovator.com/zh/aircond-service-putrajaya", "x-default": "https://www.klrenovator.com/aircond-service-putrajaya" } } };
export default function Page(){return <LocalizedPutrajayaPage locale="ms"/>;}
