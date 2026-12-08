import type { Metadata } from "next";
import { LocalizedPutrajayaPage } from "@/components/project-pages/localized-seo-pages";
const canonical="https://www.klrenovator.com/ms/servis-aircond-putrajaya/precincts";
export const metadata:Metadata={title:"Panduan Servis Aircond Presint Putrajaya 1–20",description:"Panduan servis mengikut kumpulan Presint Putrajaya. Kongsi alamat tepat dan syarat akses untuk semakan servis.",alternates:{canonical,languages:{"en-MY":"https://www.klrenovator.com/aircond-service-putrajaya/precincts","ms-MY":canonical,"zh-MY":"https://www.klrenovator.com/zh/aircond-service-putrajaya/precincts","x-default":"https://www.klrenovator.com/aircond-service-putrajaya/precincts"}}};
export default function Page(){return <LocalizedPutrajayaPage locale="ms" precincts/>;}
