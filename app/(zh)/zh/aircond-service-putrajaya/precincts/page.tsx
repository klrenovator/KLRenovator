import type { Metadata } from "next";
import { LocalizedPutrajayaPage } from "@/components/project-pages/localized-seo-pages";
const canonical="https://www.klrenovator.com/zh/aircond-service-putrajaya/precincts";
export const metadata:Metadata={title:"布城 Presint 1–20 冷气服务指南",description:"布城 Presint 分组服务指南。提供准确地址和进场要求，以确认服务范围。",alternates:{canonical,languages:{"en-MY":"https://www.klrenovator.com/aircond-service-putrajaya/precincts","ms-MY":"https://www.klrenovator.com/ms/servis-aircond-putrajaya/precincts","zh-MY":canonical,"x-default":"https://www.klrenovator.com/aircond-service-putrajaya/precincts"}}};
export default function Page(){return <LocalizedPutrajayaPage locale="zh" precincts/>;}
