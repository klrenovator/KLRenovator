"use client";

import { useState } from "react";
import { waLink } from "@/lib/whatsapp";
import { trackQuoteSubmit } from "@/lib/analytics";

const input = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200";
const qtyOptions = ["20–49", "50–99", "100–199", "200–499", "500+"];
const selectOptions = {
  en: { property: ["Condominium / apartment", "Landed residential", "Office", "Retail / shoplot", "Hotel / school", "Factory / warehouse", "Other"], hp: ["Not sure / mixed HP", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0 HP and above"], type: ["Mixed / not sure", "Wall-mounted", "Ceiling cassette", "Ducted / central", "Other"], service: ["Basic Aircond Servicing", "Chemical Aircond Cleaning", "Both Services", "Corporate Maintenance Contract", "Site Assessment / Custom Proposal"] },
  ms: { property: ["Kondominium / apartmen", "Kediaman bertanah", "Pejabat", "Runcit / lot kedai", "Hotel / sekolah", "Kilang / gudang", "Lain-lain"], hp: ["Tidak pasti / HP bercampur", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0 HP ke atas"], type: ["Bercampur / tidak pasti", "Jenis dinding", "Ceiling cassette", "Ducted / berpusat", "Lain-lain"], service: ["Servis asas aircond", "Cuci kimia aircond", "Kedua-dua servis", "Kontrak penyelenggaraan korporat", "Pemeriksaan tapak / cadangan tersuai"] },
  zh: { property: ["公寓 / 共管公寓", "独立住宅", "办公室", "零售 / 店铺", "酒店 / 学校", "工厂 / 仓库", "其他"], hp: ["不确定 / 混合 HP", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP", "4.0 HP 及以上"], type: ["混合 / 不确定", "壁挂式", "天花板卡式", "风管式 / 中央系统", "其他"], service: ["基础冷气保养", "冷气化学清洗", "两项服务", "企业维护合同", "现场评估 / 定制方案"] },
};

export function BulkEnquiryForm({ tier = "20+", locale = "en" }: { tier?: string; locale?: "en" | "ms" | "zh" }) {
  const copy = {
    en: { heading: "Tell us about your site", intro: "Share the basics; our team can confirm scope, access and scheduling directly with you.", name: "Full name", company: "Company name", phone: "Contact number", email: "Email", location: "Property location", property: "Property type", units: "Number of units", exact: "Approximate exact unit count", hp: "Aircond horsepower", type: "Aircond type", service: "Required service", date: "Preferred date", extra: "Additional requirements", note: "{copy.note}", button: "Request a Bulk Quote via WhatsApp", busy: "Preparing your enquiry…", consent: "I agree that KL Renovator may use these details to respond to this quotation request.", bandError: "Enter a whole unit count from 20 to 10,000 that matches the selected quantity band.", sent: "Enquiry ready in WhatsApp", sendNote: "Your form was submitted. Lead storage depends on system configuration; WhatsApp should open with your details. Please send the message to complete the enquiry." },
    ms: { heading: "Kongsi maklumat lokasi anda", intro: "Berikan maklumat asas; pasukan kami akan mengesahkan skop, akses dan jadual bersama anda.", name: "Nama penuh", company: "Nama syarikat", phone: "Nombor telefon", email: "E-mel", location: "Lokasi hartanah", property: "Jenis hartanah", units: "Bilangan unit", exact: "Anggaran bilangan unit tepat", hp: "Kuasa kuda aircond", type: "Jenis aircond", service: "Servis diperlukan", date: "Tarikh pilihan", extra: "Keperluan tambahan", note: "Kadar permulaan promosi dan sebut harga pukal tertakluk pada syarat kelayakan, HP/jenis unit, lokasi dan skop projek. Borang akan membuka WhatsApp untuk anda menghantar pertanyaan.", button: "Minta Sebut Harga Pukal melalui WhatsApp", busy: "Menyediakan pertanyaan…", consent: "Saya bersetuju KL Renovator menggunakan maklumat ini untuk menjawab permintaan sebut harga.", bandError: "Masukkan bilangan bulat 20 hingga 10,000 yang sepadan dengan jalur kuantiti.", sent: "Pertanyaan sedia dalam WhatsApp", sendNote: "Borang anda telah dihantar. Penyimpanan prospek bergantung pada konfigurasi sistem; WhatsApp sepatutnya terbuka dengan butiran anda. Sila hantar mesej untuk melengkapkan pertanyaan." },
    zh: { heading: "请提供项目地点资料", intro: "提交基本信息后，团队会与您确认服务范围、进场条件和安排时间。", name: "姓名", company: "公司名称", phone: "联系电话", email: "电子邮件", location: "物业地点", property: "物业类型", units: "设备数量范围", exact: "预计设备准确数量", hp: "冷气马力（HP）", type: "冷气类型", service: "所需服务", date: "期望日期", extra: "其他要求", note: "批量促销起价和报价须符合条件，并受设备 HP/类型、地点及项目范围影响。提交后会打开 WhatsApp，请您发送咨询信息。", button: "通过 WhatsApp 申请批量报价", busy: "正在准备咨询…", consent: "我同意 KL Renovator 使用这些资料回复本次报价咨询。", bandError: "请输入 20 至 10,000 的整数，并确保与所选数量范围一致。", sent: "WhatsApp 咨询信息已准备好", sendNote: "表单已提交。线索是否保存取决于系统配置；WhatsApp 应会打开并显示相关信息，请发送消息以完成咨询。" },
  }[locale];
  const options = selectOptions[locale];
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(form.entries());
    const exactCount = Number(values.units_exact);
    const selectedBand = String(values.units);
    const matchesBand = selectedBand === "500+" ? exactCount >= 500 : (() => {
      const [low, high] = selectedBand.split("–").map(Number);
      return exactCount >= low && exactCount <= high;
    })();
    if (!Number.isInteger(exactCount) || exactCount < 20 || exactCount > 10_000 || !matchesBand) {
      setError(copy.bandError);
      setBusy(false);
      return;
    }
    const details = [
      "Bulk aircond servicing quotation request", `Name: ${values.name}`, `Company: ${values.company || "Not provided"}`,
      `Phone: ${values.phone}`, `Email: ${values.email}`, `Location: ${values.location}`, `Property: ${values.property}`,
      `Unit band: ${values.units}`, `Approximate unit count: ${values.units_exact}`, `HP: ${values.hp || "Not sure"}`, `Aircond type: ${values.type || "Not sure"}`,
      `Service: ${values.service}`, `Preferred date: ${values.date || "Flexible"}`, `Requirements: ${values.requirements || "None supplied"}`,
    ].join("\n");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: String(values.name), area: String(values.location), service: `Bulk servicing enquiry — ${values.service}`,
        units: String(values.units_exact || values.units), hp: String(values.hp || ""), message: details,
      }) });
      if (!response.ok) throw new Error("We could not record your enquiry. Please try again.");
      const opened = window.open(waLink(`Hi KL Renovator, please assist with this bulk aircond servicing enquiry:\n\n${details}`), "_blank", "noopener,noreferrer");
      if (!opened) window.location.href = waLink(`Hi KL Renovator, please assist with this bulk aircond servicing enquiry:\n\n${details}`);
      trackQuoteSubmit("bulk_servicing_form", { units: String(values.units), service: String(values.service), tier });
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to submit. Please contact us via WhatsApp.");
    } finally { setBusy(false); }
  }
  if (sent) return <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950" role="status"><h3 className="text-xl font-bold">{copy.sent}</h3><p className="mt-2">{copy.sendNote}</p></div>;
  return <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-7">
    <div className="sm:col-span-2"><p className="text-xs font-bold uppercase tracking-widest text-sky-700">Bulk quotation · {tier}</p><h3 className="mt-1 text-2xl font-black text-slate-950">{copy.heading}</h3><p className="mt-2 text-sm text-slate-600">{copy.intro}</p></div>
    <Field label={copy.name} name="name" required autoComplete="name" />
    <Field label={copy.company} name="company" autoComplete="organization" />
    <Field label={copy.phone} name="phone" required type="tel" autoComplete="tel" />
    <Field label={copy.email} name="email" required type="email" autoComplete="email" />
    <Field label={copy.location} name="location" required placeholder={locale === "en" ? "Putrajaya, Kuala Lumpur, Selangor…" : locale === "ms" ? "Putrajaya, Kuala Lumpur, Selangor…" : "布城、吉隆坡、雪兰莪…"} />
    <Select label={copy.property} name="property" required options={options.property} />
    <Select label={copy.units} name="units" required defaultValue={qtyOptions.includes(tier) ? tier : "20–49"} options={qtyOptions} />
    <Field label={copy.exact} name="units_exact" type="number" required placeholder="e.g. 24" min={20} max={10_000} />
    <Select label={copy.hp} name="hp" options={options.hp} />
    <Select label={copy.type} name="type" options={options.type} />
    <Select label={copy.service} name="service" required options={options.service} />
    <Field label={copy.date} name="date" type="date" />
    <label className="text-sm font-semibold text-slate-700 sm:col-span-2">{copy.extra}<textarea name="requirements" rows={4} maxLength={1000} className={input + " mt-1 block"} placeholder={locale === "en" ? "Access arrangements, operating hours, site survey needs, preferred schedule…" : locale === "ms" ? "Aturan akses, waktu operasi, keperluan lawatan tapak, jadual pilihan…" : "进场安排、营业时间、现场勘察需求、期望时间…"} /></label>
    <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-700 sm:col-span-2"><input type="checkbox" name="privacy_consent" required className="mt-1 h-4 w-4 accent-sky-700" /><span>{copy.consent} <a className="font-bold underline" href={locale === "en" ? "/privacy-policy" : locale === "ms" ? "/ms/privacy-policy" : "/zh/privacy-policy"}>{locale === "en" ? "Privacy Policy" : locale === "ms" ? "Dasar Privasi" : "隐私政策"}</a>.</span></label>
    <p className="text-xs leading-relaxed text-slate-600 sm:col-span-2">{copy.note}</p>
    {error && <p className="text-sm font-semibold text-red-700 sm:col-span-2" role="alert">{error}</p>}
    <button disabled={busy} className="rounded-xl bg-slate-950 px-5 py-4 font-bold text-white hover:bg-slate-800 disabled:opacity-60 sm:col-span-2">{busy ? copy.busy : copy.button}</button>
  </form>;
}
function Field({ label, name, required, type = "text", autoComplete, placeholder, min, max }: { label: string; name: string; required?: boolean; type?: string; autoComplete?: string; placeholder?: string; min?: number; max?: number }) {
  return <label className="text-sm font-semibold text-slate-700">{label}{required && <span aria-hidden="true"> *</span>}<input className={input + " mt-1 block"} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} min={min} max={max} step={type === "number" ? 1 : undefined} /></label>;
}
function Select({ label, name, options, required, defaultValue }: { label: string; name: string; options: string[]; required?: boolean; defaultValue?: string }) {
  return <label className="text-sm font-semibold text-slate-700">{label}{required && <span aria-hidden="true"> *</span>}<select className={input + " mt-1 block"} name={name} required={required} defaultValue={defaultValue ?? options[0]}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
}
