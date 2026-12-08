import type { BlogPost } from "./blog-posts";
import { projectBlogPostLocales } from "./project-blog-locales";

const localizedFaqs = (items: readonly (readonly [string, string])[]) => items.map(([q, a]) => ({ q, a }));

export const projectBlogPosts: BlogPost[] = [
  {
    slug: "aircond-servicing-putrajaya",
    title: "Aircond Servicing in Putrajaya: Cleaning, Chemical Service & Maintenance Guide",
    titleMS: projectBlogPostLocales["aircond-servicing-putrajaya"].ms.title, titleZH: projectBlogPostLocales["aircond-servicing-putrajaya"].zh.title,
    excerpt: "A practical guide to aircond servicing in Putrajaya: routine cleaning, chemical wash decisions, service intervals, apartments, offices and multi-unit maintenance.",
    excerptMS: projectBlogPostLocales["aircond-servicing-putrajaya"].ms.excerpt, excerptZH: projectBlogPostLocales["aircond-servicing-putrajaya"].zh.excerpt,
    category: "Putrajaya Local Guide", categoryMS: projectBlogPostLocales["aircond-servicing-putrajaya"].ms.category, categoryZH: projectBlogPostLocales["aircond-servicing-putrajaya"].zh.category,
    tags: ["aircond servicing Putrajaya", "aircond cleaning Putrajaya", "chemical aircond cleaning", "aircond maintenance", "Putrajaya Presint"],
    date: "2026-12-06", dateDisplay: "December 2026", readTime: 9, relatedService: "Aircond Servicing Putrajaya",
    image: "/hero/generic-aircond-basic-servicing-kuala-lumpur-161.webp",
    imageAlt: "Aircond technician carrying out routine indoor-unit servicing in Kuala Lumpur",
    faqs: [
      { q: "How often should an aircond be serviced in Putrajaya?", a: "For a home unit used regularly, routine cleaning every few months is a common starting point; usage, pets, dust and indoor conditions can change the interval. Offices or units running for long hours may need a more frequent plan based on inspection." },
      { q: "What is the difference between basic servicing and chemical cleaning?", a: "Basic servicing is routine cleaning and checking of accessible components. Chemical cleaning is a deeper cleaning method used when condition and equipment design call for it. The technician should confirm the suitable scope before work." },
      { q: "How can I tell if an aircond needs cleaning?", a: "Common prompts include reduced airflow, visible dirt, musty odour, water drainage issues or cooling that has changed. These symptoms can also have other causes, so inspection is appropriate if cleaning does not resolve the concern." },
      { q: "Do you service apartments and condominiums in Putrajaya?", a: "Enquiries are welcome. Share the building and Presint, management booking rules, unit type and any outdoor-unit access constraints so appointment feasibility can be checked." },
      { q: "Can offices arrange servicing outside business hours?", a: "Include the required work window, unit count and building access rules in your enquiry. The team can confirm whether a suitable appointment is available." },
      { q: "Can several aircond units be serviced in one booking?", a: "Yes, provide an estimated unit list and property location. Scheduling and quotation depend on the total scope and time required." },
      { q: "Does chemical cleaning always fix weak cooling?", a: "No. Weak cooling can have causes beyond dirt, including airflow obstruction, refrigerant leakage or electrical/mechanical faults. A technician should diagnose the symptom before recommending work." },
      { q: "What affects the cost of aircond service?", a: "Unit horsepower and type, condition, access, location, number of units and requested work all affect the final quote. Ask for the price and inclusions to be confirmed before service." },
      { q: "Is Cyberjaya part of Putrajaya?", a: "No. Cyberjaya is a separate locality in Selangor. Give the exact location when requesting service so coverage can be checked correctly." },
      { q: "How do I request a Putrajaya quotation?", a: "Send your Presint or address, number of units, unit type/HP if known, the symptoms or requested service and preferred date via WhatsApp. For 20+ units, use the bulk enquiry route." },
    ],
    faqsMS: localizedFaqs(projectBlogPostLocales["aircond-servicing-putrajaya"].ms.faqs), faqsZH: localizedFaqs(projectBlogPostLocales["aircond-servicing-putrajaya"].zh.faqs),
    content: `
      <p>Planning aircond maintenance in Putrajaya? The right service depends on how the unit is used, its condition, the equipment type and the building’s access rules. This guide explains routine servicing, when deeper cleaning may be appropriate, and what to prepare before arranging a visit. For location-specific enquiries, see <a href="/aircond-service-putrajaya">Aircond Servicing in Putrajaya</a>.</p>
      <h2>Why regular aircond servicing matters</h2>
      <p>Filters and accessible indoor-unit parts collect dust during normal use. Keeping them clean supports airflow and gives a technician an opportunity to notice drainage, noise or visible condition concerns. Servicing is maintenance, not a guarantee that a unit will never fail or that energy use will fall by a fixed amount.</p>
      <h2>Basic servicing versus chemical cleaning</h2>
      <table><thead><tr><th>Option</th><th>Typical purpose</th><th>When to discuss it</th></tr></thead><tbody><tr><td>Basic servicing</td><td>Routine cleaning and checks of accessible components</td><td>Regular upkeep where the unit is operating normally and condition is suitable</td></tr><tr><td>Chemical cleaning</td><td>Deeper cleaning of components using an appropriate cleaning method</td><td>When inspection shows heavier deposits or routine cleaning is not the right scope</td></tr></tbody></table>
      <p>Methods differ by unit design. Chemical work should not be prescribed automatically; ask what parts are included, what protection is used and whether the equipment is suitable for the proposed method. See <a href="/services/basic-servicing">basic aircond servicing</a> and <a href="/services/chemical-wash">chemical cleaning details</a>.</p>
      <h2>How often should an aircond be serviced?</h2>
      <p>There is no single interval for every property. A home unit used occasionally may need a different schedule from an office unit running for long hours. Use manufacturer guidance and have the interval adjusted for usage, dust, occupants, pets and the observed condition. If a unit develops a smell, leak, unusual noise or reduced airflow, request an assessment rather than waiting for the next routine date.</p>
      <h2>Common residential symptoms</h2>
      <ul><li>Airflow feels weaker than usual or filters are visibly dusty.</li><li>A musty odour appears when the unit starts.</li><li>Water drips from the indoor unit or drainage appears restricted.</li><li>Cooling changes, icing appears, or the unit cycles unusually.</li></ul>
      <p>These symptoms are not a diagnosis. A refrigerant or electrical issue will not be solved by cleaning alone; describe the symptom clearly when booking.</p>
      <h2>Putrajaya apartments, landed homes and offices</h2>
      <p>Putrajaya’s numbered Presint structure includes residential, civic, administrative and commercial properties. The service requirements of a private apartment are different from a government office or shared-property plant area. For apartments, confirm management approval, visitor registration, lift/loading access and outdoor-unit rules. Landed-property customers can share the unit count, locations of units and access constraints. Office and commercial managers should include operating hours, required work windows and whether work needs to be phased.</p>
      <p>Presint numbers are useful for routing but do not prove that every building is serviceable on every date. Give the exact building or street to check coverage. <a href="/aircond-service-putrajaya/precincts">Read the grouped Putrajaya precinct guide</a>. Cyberjaya is separate from Putrajaya; use its own location when enquiring.</p>
      <h2>Multiple-unit and bulk servicing</h2>
      <p>For several units, prepare a simple schedule listing floor or room, unit type, HP where known, reported issue and access notes. This makes a quote and appointment plan clearer. Standard quantity discounts apply to their defined lower quantity bands; the separate 20+ bulk pricing arrangement does not stack with the 5% or 10% discounts. For 20 or more units, use the <a href="/aircond-bulk-servicing">bulk aircond servicing page</a> and provide the portfolio scope. Projects of 100+ units require a customised quotation.</p>
      <h2>What affects the service cost?</h2>
      <p>Pricing can depend on horsepower, wall-mounted versus cassette or other equipment, condition, cleaning method, height/access, travel coverage, number of units and any required after-hours or site coordination. For standard work, review the <a href="/pricing">published price guide</a>; request written confirmation of the scope and total before the technician starts. Bulk promotional starting prices are only for qualifying projects and are not a universal per-unit rate.</p>
      <h2>Choosing a service provider and preparing to book</h2>
      <ul><li>Ask for the work scope and price to be confirmed before work begins.</li><li>Describe symptoms accurately; do not assume every issue is a dirty filter.</li><li>Confirm the technician can access the unit safely and that building approval is in place.</li><li>For portfolios, agree the unit list, sequence, working hours and handover process.</li></ul>
      <p>To request an appointment, send the Putrajaya Presint/address, property type, unit count, unit type and preferred date to KL Renovator on WhatsApp. The team will confirm coverage and availability. Open the <a href="/aircond-service-putrajaya">Putrajaya service page</a> or <a href="/aircond-bulk-servicing">request a bulk quotation</a>.</p>
      <h2>Frequently asked questions</h2>
      <p>Use the FAQs below as a starting point; building-specific access and equipment condition should be confirmed for each visit. For portfolio planning, read the <a href="/blog/aircond-bulk-servicing-guide">bulk servicing guide</a>.</p>
    `,
    contentMS: projectBlogPostLocales["aircond-servicing-putrajaya"].ms.content, contentZH: projectBlogPostLocales["aircond-servicing-putrajaya"].zh.content,
  },
  {
    slug: "aircond-bulk-servicing-guide",
    title: "Bulk Aircond Servicing in Malaysia: A Guide for Offices, Condominiums & Commercial Buildings",
    titleMS: projectBlogPostLocales["aircond-bulk-servicing-guide"].ms.title, titleZH: projectBlogPostLocales["aircond-bulk-servicing-guide"].zh.title,
    excerpt: "Plan bulk aircond servicing for 20+ units: compare routine service and chemical cleaning, prepare a unit inventory, understand discount bands and request corporate quotations.",
    excerptMS: projectBlogPostLocales["aircond-bulk-servicing-guide"].ms.excerpt, excerptZH: projectBlogPostLocales["aircond-bulk-servicing-guide"].zh.excerpt,
    category: "Commercial Maintenance", categoryMS: projectBlogPostLocales["aircond-bulk-servicing-guide"].ms.category, categoryZH: projectBlogPostLocales["aircond-bulk-servicing-guide"].zh.category,
    tags: ["bulk aircond servicing", "commercial aircond maintenance", "office aircond servicing", "condominium maintenance", "corporate aircond quotation"],
    date: "2026-12-06", dateDisplay: "December 2026", readTime: 11, relatedService: "Aircond Bulk Servicing",
    image: "/hero/aircond-ceiling-cassette-installation-commercial.webp",
    imageAlt: "Ceiling cassette air-conditioning equipment in a commercial workspace",
    faqs: [
      { q: "What does bulk aircond servicing mean?", a: "It is a coordinated service plan or quotation for a property portfolio with many units, usually planned around an inventory, access conditions and a defined work scope." },
      { q: "What is the minimum quantity for the new bulk category?", a: "The separate bulk pricing category is for 20 or more units. Standard 5% and 10% discounts remain separate for 5–9 and 10–19 units." },
      { q: "What are the bulk starting prices?", a: "For qualifying projects, basic servicing starts from RM75 per unit and chemical aircond cleaning from RM95 per unit. These are promotional starting rates subject to unit HP/type, location, service requirements and scope." },
      { q: "Can a 20+ customer also claim the 10% discount?", a: "No. Bulk promotional pricing and the existing standard quantity discounts cannot be stacked. The quote will follow the applicable arrangement." },
      { q: "How are 100+ units priced?", a: "A customised corporate quotation is required. The team needs a site and unit inventory, requested services, access conditions and scheduling needs to scope it." },
      { q: "How should we manage 20–50 aircond units?", a: "Create an asset list, group units by floor or property, record type/HP and known symptoms, and agree a sequence and access window before the service date." },
      { q: "How do we organise 100 or more units?", a: "Nominate a site contact, provide an inventory and building access requirements, identify operational blackout periods, and request a written scope and phased schedule." },
      { q: "What should a 200–500+ unit maintenance plan include?", a: "Discuss sites, unit inventory, service cycles, reporting and handover needs, risk/access constraints and escalation contacts. Large-scale arrangements are custom-scoped." },
      { q: "Should every unit receive chemical cleaning?", a: "Not automatically. Use inspection and condition to decide which units need deeper cleaning; the service provider should confirm suitability and scope." },
      { q: "Can condominium managers arrange common-area and residential unit work?", a: "Enquiries are welcome. Clarify whether the assets are private units or common-property equipment and obtain the required management approvals before work is scheduled." },
      { q: "Can servicing be done outside office hours?", a: "State the required window and building rules in your enquiry; availability is confirmed for each project." },
      { q: "What affects a bulk quotation?", a: "Unit type and HP, count, condition, location, access, service mix, work hours, phasing and reporting requirements can all affect scope and pricing." },
      { q: "Are recurring maintenance contracts available?", a: "The website lists annual maintenance options; multi-unit and commercial scope is quoted on enquiry. Review the contract details and exclusions before agreeing." },
      { q: "What information should I provide for a corporate quote?", a: "Company and site contact, site addresses, unit inventory or count, types/HP, services required, preferred timeline, access rules and reporting needs." },
      { q: "Do you cover Putrajaya as well as KL and Selangor?", a: "We welcome project enquiries across Kuala Lumpur, Selangor and Putrajaya. Share exact site addresses so serviceability and scheduling can be confirmed." },
    ],
    faqsMS: localizedFaqs(projectBlogPostLocales["aircond-bulk-servicing-guide"].ms.faqs), faqsZH: localizedFaqs(projectBlogPostLocales["aircond-bulk-servicing-guide"].zh.faqs),
    content: `
      <p>When many aircond units serve the same property or portfolio, coordinating maintenance is as important as the cleaning itself. A clear inventory, agreed access plan and scope help building managers, facility teams and business owners request a useful quotation. This guide explains how to organise a 20+ unit enquiry and what changes as a project grows.</p>
      <h2>What is bulk aircond servicing?</h2>
      <p>Bulk servicing is a coordinated quotation or maintenance arrangement for multiple air-conditioning units. It can cover a residence with many units, an apartment portfolio, offices, retail sites, hotels, schools, warehouses or other facilities. “Bulk” does not mean every unit needs the same treatment: equipment, condition and access may vary from room to room.</p>
      <h2>Why coordinate maintenance across units?</h2>
      <p>A consolidated plan helps the property contact organise access, sequence work, record which units were inspected and reduce the administrative burden of booking each unit separately. It also gives the service provider one view of the requested scope. Do not assume a single visit or common price is appropriate for every building; agree the schedule and quote in writing.</p>
      <h2>Basic servicing or chemical cleaning?</h2>
      <p><strong>Basic servicing</strong> is routine cleaning and checking of accessible components. <strong>Chemical cleaning</strong> is a deeper method that should be selected when the unit condition and design warrant it. The proper service mix may differ across a site. Ask how the provider determines which equipment needs deeper cleaning and what the quoted scope includes. See <a href="/services/basic-servicing">basic servicing</a> and <a href="/services/chemical-wash">chemical aircond cleaning</a>.</p>
      <h2>Published discount bands and 20+ bulk pricing</h2>
      <table><thead><tr><th>Quantity</th><th>Pricing route</th><th>Important note</th></tr></thead><tbody><tr><td>1–4 units</td><td>Regular price</td><td>Use published service rates as a guide; confirm scope.</td></tr><tr><td>5–9 units</td><td>Existing 5% discount</td><td>Standard quantity tier.</td></tr><tr><td>10–19 units</td><td>Existing 10% discount</td><td>Standard quantity tier.</td></tr><tr><td>20+ units</td><td>Separate bulk pricing category</td><td>Does not combine with the 5% or 10% discounts.</td></tr></tbody></table>
      <p>For qualifying bulk projects, the stated promotional starting prices are <strong>basic aircond servicing from RM75 per unit</strong> and <strong>chemical aircond cleaning from RM95 per unit</strong>. They are subject to qualifying service conditions, horsepower, equipment type, location, service requirements and project scope. They are not guaranteed rates for every asset or a further discount on top of standard tiers. For 100+ units, request a customised corporate quotation. For 500+ units, request a large-scale maintenance proposal; no fixed price is published for these categories.</p>
      <h2>Planning a 20–50 unit project</h2>
      <ol><li>List each unit by floor, room or tenant reference.</li><li>Record wall-mounted, cassette or other type and HP/model where available.</li><li>Note known symptoms and the requested service, without presuming a diagnosis.</li><li>Agree access, occupant notification, parking and a preferred work sequence.</li><li>Ask for the total scope, unit assumptions and exclusions in the quotation.</li></ol>
      <h2>Arranging 100+ units and corporate projects</h2>
      <p>For a larger portfolio, identify a decision-maker and on-site coordinator. Provide site addresses, estimated counts by equipment type, operating constraints, asset register if available, required service mix, preferred period and any reporting or purchase-order process. The provider can then assess whether the work should be staged by building, floor or date. A site assessment or custom proposal may be appropriate before fixing dates.</p>
      <h2>200–500+ units: maintenance planning</h2>
      <p>Large projects benefit from a documented scope: service frequencies, access windows, responsibility for management approvals, work completion records, escalation contacts and handover expectations. If assets are spread across locations, send each address separately. At 500+ units, request a tailored maintenance proposal rather than assuming a per-unit promotional starting rate applies unchanged.</p>
      <h2>Condominiums, offices and commercial buildings</h2>
      <p>Condominium managers should distinguish private airconds from shared or common-property equipment and confirm owner consent and building rules. Office managers should plan around occupied hours, meeting rooms and any areas that cannot be taken offline. Retail and hospitality operators may need phased access to protect business operations. Factories and warehouses should provide safe access information and identify any equipment requiring specialist scope assessment.</p>
      <h2>Scheduled and recurring maintenance</h2>
      <p>Recurring plans can help teams budget and keep records, but a contract should state the number and type of visits, what cleaning includes, response terms, exclusions and how parts or repairs are quoted. KL Renovator publishes annual maintenance options; commercial multi-unit plans are subject to quotation. Review the contract conditions before signing.</p>
      <h2>Requesting a corporate quotation</h2>
      <p>Use the <a href="/aircond-bulk-servicing">Aircond Bulk Servicing page</a> to send property type, location, unit band, HP/type, requested service, date and additional requirements. A WhatsApp message is prepared for the team; the quote and serviceability are confirmed directly. For Putrajaya sites, see <a href="/aircond-service-putrajaya">Putrajaya aircond servicing</a> and the <a href="/aircond-service-putrajaya/precincts">Presint guide</a>. Existing service coverage also includes <a href="/areas/kuala-lumpur">Kuala Lumpur</a> and <a href="/areas/shah-alam">Shah Alam</a> and other Selangor area pages.</p>
      <h2>Frequently asked questions</h2>
      <p>These answers are general planning guidance. Final inclusion, price and schedule are confirmed for the actual equipment and site. For Putrajaya-specific planning, read the <a href="/blog/aircond-servicing-putrajaya">Putrajaya servicing guide</a>.</p>
    `,
    contentMS: projectBlogPostLocales["aircond-bulk-servicing-guide"].ms.content, contentZH: projectBlogPostLocales["aircond-bulk-servicing-guide"].zh.content,
  },
];
