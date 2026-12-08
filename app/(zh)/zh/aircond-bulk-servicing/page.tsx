import type { Metadata } from "next";
import { LocalizedBulkPage } from "@/components/project-pages/localized-seo-pages";
const canonical = "https://www.klrenovator.com/zh/aircond-bulk-servicing";
export const metadata: Metadata = { title: "20 台以上冷气批量服务 | KL Renovator", description: "申请 20 台以上冷气批量服务报价。促销起价须符合设备、地点和项目范围条件。", alternates: { canonical, languages: { "en-MY": "https://www.klrenovator.com/aircond-bulk-servicing", "ms-MY": "https://www.klrenovator.com/ms/aircond-bulk-servicing", "zh-MY": canonical, "x-default": "https://www.klrenovator.com/aircond-bulk-servicing" } } };
export default function Page(){return <LocalizedBulkPage locale="zh"/>;}
