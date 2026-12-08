import type { Metadata } from "next";
import { LocalizedPutrajayaPage } from "@/components/project-pages/localized-seo-pages";
const canonical = "https://www.klrenovator.com/zh/aircond-service-putrajaya";
export const metadata: Metadata = { title: "布城冷气服务 | 清洗与维护", description: "布城住宅、公寓和办公室冷气服务咨询。服务范围与预约情况按具体地址确认。", alternates: { canonical, languages: { "en-MY": "https://www.klrenovator.com/aircond-service-putrajaya", "ms-MY": "https://www.klrenovator.com/ms/servis-aircond-putrajaya", "zh-MY": canonical, "x-default": "https://www.klrenovator.com/aircond-service-putrajaya" } } };
export default function Page(){return <LocalizedPutrajayaPage locale="zh"/>;}
