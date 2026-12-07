import React, { useState } from "react";
import "./App.css";

type Lang = "ar" | "en";
type FilterKey = "all" | "leadership" | "boards";

interface TimelineItem {
  year: string;
  role: string;
  desc: string;
}

interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

interface ProjectItem {
  cat: Exclude<FilterKey, "all">;
  tag: string;
  title: string;
  desc: string;
}

interface StatItem {
  num: string;
  label: string;
}

interface LangContent {
  dir: "rtl" | "ltr";
  langAttr: Lang;
  toggleBtn: string;
  brandName: string;
  nav_about: string;
  nav_services: string;
  nav_projects: string;
  nav_stats: string;
  nav_contact: string;
  hero_eyebrow: string;
  heroTitle: string;
  heroRole: string;
  heroDesc: string;
  cta_contact: string;
  cta_projects: string;
  cta_vcard: string;
  badge_1: string;
  badge_2: string;
  badge_3: string;
  about_eyebrow: string;
  about_title: string;
  about_subtitle: string;
  bioP1: string;
  bioP2: string;
  bioP3: string;
  timeline: TimelineItem[];
  services_eyebrow: string;
  services_title: string;
  services_subtitle: string;
  services: ServiceItem[];
  projects_eyebrow: string;
  projects_title: string;
  projects_subtitle: string;
  filters: { id: FilterKey; label: string }[];
  projects: ProjectItem[];
  stats_eyebrow: string;
  stats_title: string;
  stats: StatItem[];
  contact_eyebrow: string;
  contact_title: string;
  contact_subtitle: string;
  contact_card_title: string;
  contact_card_desc: string;
  info_entity_label: string;
  info_entity_val: string;
  info_focus_label: string;
  info_focus_val: string;
  info_region_label: string;
  info_region_val: string;
  form_name: string;
  form_email: string;
  form_subject: string;
  form_message: string;
  form_submit: string;
  form_success: string;
  footerText: string;
}

const DATA: Record<Lang, LangContent> = {
  ar: {
    dir: "rtl",
    langAttr: "ar",
    toggleBtn: "English",
    brandName: "جاسر بهجت",
    nav_about: "نبذة",
    nav_services: "التخصصات",
    nav_projects: "المشاريع والخبرات",
    nav_stats: "الإنجازات",
    nav_contact: "تواصل",
    hero_eyebrow: "قيادة تنفيذية في التطوير العقاري",
    heroTitle: "جاسر بهجت",
    heroRole: "رئيس مجلس الإدارة والعضو المنتدب لشركة Melee · عضو مجلس إدارة نادي بلاتينيوم",
    heroDesc:
      "قائد ورؤيوي في قطاع التطوير العقاري بخبرة تمتد لأكثر من 28 عاماً منذ عام 1995، يجمع بين تخطيط الأعمال، التسويق والمبيعات، فنون التفاوض، والابتكار لإعادة تعريف معايير التطوير العقاري والضيافة والترفيه.",
    cta_contact: "تواصل مع المكتب التنفيذي",
    cta_projects: "استعراض المسيرة والمشاريع",
    cta_vcard: "حفظ جهة الاتصال (vCard)",
    badge_1: "رئيس مجلس الإدارة والعضو المنتدب — Melee",
    badge_2: "عضو مجلس إدارة — نادي بلاتينيوم",
    badge_3: "عضو مجلس إدارة — غرفة التطوير العقاري",
    about_eyebrow: "نبذة ومسيرة مهنية",
    about_title: "رؤية قيادية تمتد لأكثر من 28 عاماً",
    about_subtitle: "مسيرة حافلة بالقيادة والتأسيس وإحداث نقلة نوعية في سوق التطوير العقاري المصري.",
    bioP1:
      "يُعد جاسر بهجت من أبرز القيادات في صناعة التطوير العقاري بخبرة تتجاوز 28 عاماً، يتمتع برؤية استراتيجية وخبرة متعمقة في تخطيط الأعمال، الإدارة، التسويق، المبيعات، السلع الفاخرة، وفنون التفاوض.",
    bioP2:
      "بدأ مسيرته عام 1995 في شركة الأهلي صبور للتنمية العقارية، ثم تولى منصب رئيس مجلس الإدارة والرئيس التنفيذي لشركة الشرقيون للتنمية العمرانية (OUD)، وتولى عام 2015 رئاسة مجلس الإدارة والرئيس التنفيذي لشركة مدار للتطوير العقاري.",
    bioP3:
      "انضم عام 2021 إلى مجلس إدارة نادي بلاتينيوم وساهم في ترسيخ مكانته كعلامة بارزة، ثم انضم عام 2022 إلى مجلس إدارة غرفة التطوير العقاري، ويقود اليوم شركة Melee نحو نموذج مبتكر يعيد صياغة معايير التطوير العقاري.",
    timeline: [
      {
        year: "1995",
        role: "الأهلي صبور للتنمية العقارية",
        desc: "بداية المسيرة العقارية واللعب بدور محوري في نجاح العديد من المشروعات وبناء ثقة المطورين والمستثمرين.",
      },
      {
        year: "الشرقيون للتنمية العمرانية",
        role: "رئيس مجلس الإدارة والرئيس التنفيذي — OUD",
        desc: "قيادة ومساهمات مؤثرة في تنمية المشروعات ودعم نمو الشركة.",
      },
      {
        year: "2015",
        role: "رئيس مجلس الإدارة والرئيس التنفيذي — مدار للتطوير",
        desc: "تحقيق إنجازات بارزة وتوسع ملحوظ وحضور قوي في السوق العقاري.",
      },
      {
        year: "2021",
        role: "عضو مجلس إدارة — نادي بلاتينيوم",
        desc: "المساهمة في بناء وتطوير الهوية والمكانة التجارية للنادي في السوق.",
      },
      {
        year: "2022",
        role: "عضو مجلس إدارة — غرفة التطوير العقاري",
        desc: "المشاركة في مبادرات تطوير القطاع العقاري ورفع مستوى الممارسات والحلول.",
      },
      {
        year: "الحاضر",
        role: "رئيس مجلس الإدارة والعضو المنتدب — Melee",
        desc: "قيادة رؤية مبتكرة تعتمد على التكنولوجيا والبيانات والتحليل لإحداث نقلة نوعية في التطوير العقاري.",
      },
    ],
    services_eyebrow: "الخدمات والتخصصات",
    services_title: "مجالات الخبرة والقيادة الاستراتيجية",
    services_subtitle: "تكامل بين الرؤية العقارية والضيافة والترفيه والرياضة وإدارة الأعمال.",
    services: [
      {
        icon: "01",
        title: "التطوير العقاري والمشروعات المتكاملة",
        desc: "تصميم وتنفيذ رؤى تطويرية متكاملة ترتكز على الابتكار وتحليل السوق وتلبية تطلعات العملاء.",
      },
      {
        icon: "02",
        title: "تخطيط الأعمال والإدارة التنفيذية",
        desc: "بناء الخطط الاستراتيجية وقيادة المؤسسات نحو النمو المستدام واتخاذ القرارات الحاسمة.",
      },
      {
        icon: "03",
        title: "التسويق، المبيعات والسلع الفاخرة",
        desc: "خبرة متقدمة في بناء العلامات التجارية، إدارة المبيعات، وفهم متطلبات الأسواق والمنتجات الفاخرة.",
      },
      {
        icon: "04",
        title: "فنون التفاوض وبناء الشراكات",
        desc: "إدارة المفاوضات المعقدة وتكوين شراكات استراتيجية طويلة الأمد مع المستثمرين والجهات المعنية.",
      },
      {
        icon: "05",
        title: "الضيافة والترفيه والمرافق الرياضية",
        desc: "رؤية شاملة لقطاعات الضيافة والترفيه والوجهات المتكاملة والمنشآت الرياضية.",
      },
      {
        icon: "06",
        title: "الابتكار والتحول الرقمي العقاري",
        desc: "توظيف التقنيات الحديثة والبيانات والتحليلات لتطوير أساليب التخطيط والتصميم والتنفيذ.",
      },
    ],
    projects_eyebrow: "المشاريع وسابقة الأعمال",
    projects_title: "محطات وكيانات قيادية بارزة",
    projects_subtitle: "استعراض أبرز الكيانات والمناصب والمبادرات التي ساهم في قيادتها وتطويرها.",
    filters: [
      { id: "all", label: "الكل" },
      { id: "leadership", label: "القيادة التنفيذية" },
      { id: "boards", label: "مجالس الإدارة والقطاع" },
    ],
    projects: [
      {
        cat: "leadership",
        tag: "القيادة التنفيذية · Melee",
        title: "رؤية شركة Melee للتطوير العقاري",
        desc: "قيادة الشركة نحو نموذج مختلف يعتمد على الإبداع، التكنولوجيا، والبيانات لإعادة تعريف معايير التطوير العقاري.",
      },
      {
        cat: "leadership",
        tag: "القيادة التنفيذية · 2015",
        title: "مدار للتطوير العقاري (Madaar)",
        desc: "تولي رئاسة مجلس الإدارة والرئيس التنفيذي وتحقيق محطات نمو لافتة.",
      },
      {
        cat: "leadership",
        tag: "القيادة التنفيذية · OUD",
        title: "الشرقيون للتنمية العمرانية",
        desc: "قيادة الشركة وتقديم مساهمات مؤثرة في تطوير مشروعاتها وتعزيز حضورها.",
      },
      {
        cat: "boards",
        tag: "مجلس الإدارة · 2021",
        title: "نادي بلاتينيوم (Platinum Club)",
        desc: "المساهمة في ترسيخ مكانة النادي كعلامة مميزة في السوق.",
      },
      {
        cat: "boards",
        tag: "القطاع العقاري · 2022",
        title: "غرفة التطوير العقاري",
        desc: "العمل ضمن مجلس الإدارة لدعم مبادرات تطوير منظومة العقار وتعزيز الحلول القطاعية.",
      },
      {
        cat: "leadership",
        tag: "النشأة · 1995",
        title: "الأهلي صبور للتنمية العقارية",
        desc: "الانطلاقة المهنية والمشاركة في نجاح مشروعات كبرى وبناء شبكة علاقات قوية في القطاع.",
      },
    ],
    stats_eyebrow: "أرقام وإنجازات",
    stats_title: "مؤشرات المسيرة والأثر",
    stats: [
      { num: "+28", label: "عاماً من الخبرة العقارية" },
      { num: "1995", label: "عام بداية المسيرة المهنية" },
      { num: "3+", label: "كيانات كبرى في القيادة التنفيذية" },
      { num: "2", label: "عضوية مجالس إدارة وقطاع بارزة" },
    ],
    contact_eyebrow: "التواصل",
    contact_title: "تواصل مع المكتب التنفيذي",
    contact_subtitle: "للاستفسارات المؤسسية، الشراكات الاستراتيجية، والاجتماعات.",
    contact_card_title: "بيانات التواصل",
    contact_card_desc: "يمكن إرسال رسالة مباشرة عبر النموذج أو حفظ بطاقة الاتصال الرقمية.",
    info_entity_label: "الكيان القيادي الحالي",
    info_entity_val: "Melee · Platinum Club",
    info_focus_label: "القطاع الأساسي",
    info_focus_val: "التطوير العقاري، الضيافة، الترفيه والرياضة",
    info_region_label: "النطاق الجغرافي",
    info_region_val: "مصر والأسواق الإقليمية",
    form_name: "الاسم الكامل",
    form_email: "البريد الإلكتروني",
    form_subject: "الموضوع",
    form_message: "الرسالة",
    form_submit: "إرسال الرسالة",
    form_success:
      "تم تسجيل رسالتك بنجاح. يمكنك أيضاً التواصل مباشرة عبر القنوات الرسمية للمكتب التنفيذي.",
    footerText: "© 2026 جاسر بهجت — جميع الحقوق محفوظة",
  },

  en: {
    dir: "ltr",
    langAttr: "en",
    toggleBtn: "العربية",
    brandName: "Gasser Bahgat",
    nav_about: "About",
    nav_services: "Specializations",
    nav_projects: "Track Record",
    nav_stats: "Achievements",
    nav_contact: "Contact",
    hero_eyebrow: "Executive Leadership in Real Estate",
    heroTitle: "Gasser Bahgat",
    heroRole: "Chairman & CEO of Melee · Platinum Club Board Member",
    heroDesc:
      "A visionary real estate development leader with over 28 years of experience since 1995, combining business planning, marketing, sales, negotiation, and innovation to redefine real estate, hospitality, and leisure.",
    cta_contact: "Contact Executive Office",
    cta_projects: "Explore Track Record",
    cta_vcard: "Save Contact (vCard)",
    badge_1: "Chairman & CEO — Melee",
    badge_2: "Board Member — Platinum Club",
    badge_3: "Board Member — Chamber of Real Estate Development",
    about_eyebrow: "About & Career",
    about_title: "Over 28 Years of Visionary Leadership",
    about_subtitle:
      "A career marked by executive leadership, strategic growth, and impactful contributions to real estate.",
    bioP1:
      "Gasser Bahgat stands out as a visionary leader in real estate development with more than 28 years of experience and deep expertise in business planning, management, marketing, sales, luxury goods, and negotiation.",
    bioP2:
      "He began his real estate journey in 1995 at Al-Ahly Sabbour Real Estate, later served as Chairman and CEO of Orientals for Urban Development (OUD), and became Chairman and CEO of Madaar Development in 2015.",
    bioP3:
      "In 2021, he joined the Board of Directors of Platinum Club, followed by joining the Board of Directors of the Chamber of Real Estate Development in 2022, and today leads Melee with a forward-looking vision.",
    timeline: [
      {
        year: "1995",
        role: "Al-Ahly Sabbour Real Estate",
        desc: "Started his real estate career and played a key role in the success of numerous projects.",
      },
      {
        year: "OUD",
        role: "Chairman & CEO — Orientals for Urban Development",
        desc: "Contributed significantly to project growth and organizational milestones.",
      },
      {
        year: "2015",
        role: "Chairman & CEO — Madaar Development",
        desc: "Led the company through major achievements and broad market recognition.",
      },
      {
        year: "2021",
        role: "Board Member — Platinum Club",
        desc: "Helped shape and strengthen the club's brand presence in the market.",
      },
      {
        year: "2022",
        role: "Board Member — Chamber of Real Estate Development",
        desc: "Advocated sector initiatives and solutions to advance real estate development.",
      },
      {
        year: "Present",
        role: "Chairman & CEO — Melee",
        desc: "Driving innovation, data, and technology to redefine how real estate projects are conceived and delivered.",
      },
    ],
    services_eyebrow: "Services & Specializations",
    services_title: "Core Expertise & Strategic Focus",
    services_subtitle:
      "Bringing together real estate development, hospitality, leisure, sports, and business strategy.",
    services: [
      {
        icon: "01",
        title: "Real Estate Development",
        desc: "Conceiving and executing integrated developments driven by market insight and innovation.",
      },
      {
        icon: "02",
        title: "Business Planning & Executive Leadership",
        desc: "Aligning long-term strategy, operational execution, and decisive leadership.",
      },
      {
        icon: "03",
        title: "Marketing, Sales & Luxury Goods",
        desc: "Extensive background in brand building, sales strategy, and luxury market dynamics.",
      },
      {
        icon: "04",
        title: "Negotiation & Partnerships",
        desc: "Structuring complex negotiations and strategic partnerships across stakeholders.",
      },
      {
        icon: "05",
        title: "Hospitality, Leisure & Sports",
        desc: "Cross-sector leadership spanning hospitality, entertainment, leisure, and sports destinations.",
      },
      {
        icon: "06",
        title: "Innovation & Data-Driven Execution",
        desc: "Leveraging modern technologies, data, and analytics to transform project delivery.",
      },
    ],
    projects_eyebrow: "Projects & Track Record",
    projects_title: "Key Roles, Entities & Milestones",
    projects_subtitle: "Highlighting leadership roles, institutional boards, and strategic milestones.",
    filters: [
      { id: "all", label: "All" },
      { id: "leadership", label: "Executive Leadership" },
      { id: "boards", label: "Boards & Sector" },
    ],
    projects: [
      {
        cat: "leadership",
        tag: "Executive Leadership · Melee",
        title: "Melee Real Estate Vision",
        desc: "Leading Melee as a disruptive, forward-looking force powered by creativity, technology, and analytics.",
      },
      {
        cat: "leadership",
        tag: "Executive Leadership · 2015",
        title: "Madaar Development",
        desc: "Served as Chairman & CEO during a period of notable milestones and market recognition.",
      },
      {
        cat: "leadership",
        tag: "Executive Leadership · OUD",
        title: "Orientals for Urban Development (OUD)",
        desc: "Served as Chairman & CEO, contributing to key developments and company growth.",
      },
      {
        cat: "boards",
        tag: "Board of Directors · 2021",
        title: "Platinum Club",
        desc: "Joined the Board of Directors and helped establish the club as a prominent brand.",
      },
      {
        cat: "boards",
        tag: "Industry Board · 2022",
        title: "Chamber of Real Estate Development",
        desc: "Joined the Board of Directors to support sector advancement and practical solutions.",
      },
      {
        cat: "leadership",
        tag: "Career Start · 1995",
        title: "Al-Ahly Sabbour Real Estate",
        desc: "Began his career in real estate and contributed to key project milestones.",
      },
    ],
    stats_eyebrow: "Numbers & Achievements",
    stats_title: "Career Milestones & Impact",
    stats: [
      { num: "28+", label: "Years of Real Estate Experience" },
      { num: "1995", label: "Career Commencement Year" },
      { num: "3+", label: "Major Executive Leadership Roles" },
      { num: "2", label: "Key Board & Industry Memberships" },
    ],
    contact_eyebrow: "Contact",
    contact_title: "Get in Touch",
    contact_subtitle: "For institutional inquiries, strategic partnerships, and executive meetings.",
    contact_card_title: "Executive Contact Details",
    contact_card_desc: "Send a message directly using the form or download the contact card.",
    info_entity_label: "Current Leadership Roles",
    info_entity_val: "Melee · Platinum Club",
    info_focus_label: "Core Sectors",
    info_focus_val: "Real Estate, Hospitality, Leisure & Sports",
    info_region_label: "Geographic Scope",
    info_region_val: "Egypt & Regional Markets",
    form_name: "Full Name",
    form_email: "Email Address",
    form_subject: "Subject",
    form_message: "Message",
    form_submit: "Send Message",
    form_success:
      "Your message has been recorded locally. Please use official executive channels for direct correspondence.",
    footerText: "© 2026 Gasser Bahgat — All Rights Reserved",
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const d = DATA[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const handleDownloadVcard = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Bahgat;Gasser;;Mr.;",
      "FN:Gasser Bahgat",
      "ORG:Melee;Platinum Club",
      "TITLE:Chairman & CEO, Melee | Board Member, Platinum Club",
      "END:VCARD",
    ].join("\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Gasser-Bahgat.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const filteredProjects =
    filter === "all" ? d.projects : d.projects.filter((p) => p.cat === filter);

  return (
    <div className="page-shell" lang={d.langAttr} dir={d.dir}>
      <header>
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">GB</span>
            <span>{d.brandName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#about">{d.nav_about}</a>
            <a href="#services">{d.nav_services}</a>
            <a href="#projects">{d.nav_projects}</a>
            <a href="#stats">{d.nav_stats}</a>
            <a href="#contact">{d.nav_contact}</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleToggleLang}
            >
              {d.toggleBtn}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 1. Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">{d.hero_eyebrow}</div>
              <h1>{d.heroTitle}</h1>
              <div className="hero-role">{d.heroRole}</div>
              <p className="hero-desc">{d.heroDesc}</p>

              <div className="hero-cta">
                <a href="#contact" className="btn btn-gold">
                  {d.cta_contact}
                </a>

                <a href="#projects" className="btn btn-outline">
                  {d.cta_projects}
                </a>

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleDownloadVcard}
                >
                  {d.cta_vcard}
                </button>
              </div>

              <div className="hero-badges">
                <span className="pill">{d.badge_1}</span>
                <span className="pill">{d.badge_2}</span>
                <span className="pill">{d.badge_3}</span>
              </div>
            </div>

            {/* صورة جاسر بدون أي نص أو أزرار أسفلها */}
            <div className="portrait-card">
              <div className="portrait-frame">
                <img
                  src="/gasser-bahgat.jpeg"
                  alt="Gasser Bahgat"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About & Experience */}
        <section id="about">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">{d.about_eyebrow}</div>
              <h2 className="section-title">{d.about_title}</h2>
              <p className="section-subtitle">{d.about_subtitle}</p>
            </div>

            <div className="about-grid">
              <div className="card">
                <p>{d.bioP1}</p>
                <p>{d.bioP2}</p>
                <p>{d.bioP3}</p>
              </div>

              <div className="timeline">
                {d.timeline.map((item, idx) => (
                  <div className="timeline-item" key={idx}>
                    <span className="timeline-year">{item.year}</span>
                    <div className="timeline-role">{item.role}</div>
                    <div className="timeline-desc">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Services & Specializations */}
        <section id="services">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">{d.services_eyebrow}</div>
              <h2 className="section-title">{d.services_title}</h2>
              <p className="section-subtitle">{d.services_subtitle}</p>
            </div>

            <div className="grid-3">
              {d.services.map((s) => (
                <div className="service-card" key={s.icon}>
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projects & Track Record */}
        <section id="projects">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">{d.projects_eyebrow}</div>
              <h2 className="section-title">{d.projects_title}</h2>
              <p className="section-subtitle">{d.projects_subtitle}</p>
            </div>

            <div className="filter-bar">
              {d.filters.map((f) => (
                <button
                  type="button"
                  key={f.id}
                  className={`filter-btn ${filter === f.id ? "active" : ""}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid-3">
              {filteredProjects.map((p, idx) => (
                <div className="project-card" key={idx}>
                  <div>
                    <span className="project-tag">{p.tag}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Numbers & Achievements */}
        <section id="stats">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">{d.stats_eyebrow}</div>
              <h2 className="section-title">{d.stats_title}</h2>
            </div>

            <div className="stats-grid">
              {d.stats.map((st, idx) => (
                <div className="stat-box" key={idx}>
                  <div className="stat-num">{st.num}</div>
                  <div className="stat-label">{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Contact */}
        <section id="contact">
          <div className="container">
            <div className="section-header">
              <div className="eyebrow">{d.contact_eyebrow}</div>
              <h2 className="section-title">{d.contact_title}</h2>
              <p className="section-subtitle">{d.contact_subtitle}</p>
            </div>

            <div className="contact-grid">
              <div className="card">
                <h3 className="contact-card-title">{d.contact_card_title}</h3>
                <p className="contact-card-desc">{d.contact_card_desc}</p>

                <div className="contact-info-list">
                  <div className="contact-item">
                    <span>{d.info_entity_label}</span>
                    <strong>{d.info_entity_val}</strong>
                  </div>

                  <div className="contact-item">
                    <span>{d.info_focus_label}</span>
                    <strong>{d.info_focus_val}</strong>
                  </div>

                  <div className="contact-item">
                    <span>{d.info_region_label}</span>
                    <strong>{d.info_region_val}</strong>
                  </div>
                </div>
              </div>

              <div className="card">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="senderName">{d.form_name}</label>
                    <input
                      type="text"
                      id="senderName"
                      className="form-control"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="senderEmail">{d.form_email}</label>
                    <input
                      type="email"
                      id="senderEmail"
                      className="form-control"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="senderSubject">{d.form_subject}</label>
                    <input
                      type="text"
                      id="senderSubject"
                      className="form-control"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState({ ...formState, subject: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="senderMessage">{d.form_message}</label>
                    <textarea
                      id="senderMessage"
                      className="form-control"
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-gold">
                    {d.form_submit}
                  </button>

                  {submitted && (
                    <div className="form-status">{d.form_success}</div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <span>{d.footerText}</span>
        </div>
      </footer>
    </div>
  );
}