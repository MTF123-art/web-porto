export type Lang = "en" | "id";

export type ProjectCategory = "all" | "web" | "mobile" | "iot" | "govtech";

export type MockupVariant =
  | "siakad"
  | "uka"
  | "sipeka"
  | "digaji"
  | "ecosort"
  | "inscore";

export interface ProjectItem {
  id: string;
  code: string;
  domainLabel: string;
  title: string;
  client: string;
  typeLabel: string;
  categories: Exclude<ProjectCategory, "all">[];
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  variant: MockupVariant;
  /** Optional real screenshot path (e.g. "/projects/siakad.png"). Falls back to sky-blueprint browser preview when empty. */
  image?: string;
  /** Optional live URL — leave empty until you share the live link. */
  liveUrl?: string;
  /** Optional repository URL — leave empty if private or pending. */
  repoUrl?: string;
}

export interface ExperienceItem {
  index: string;
  period: string;
  company: string;
  role: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface CredentialItem {
  label: string;
  title: string;
  meta: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface DossierStat {
  value: string;
  label: string;
}

export interface PortfolioContent {
  meta: {
    brandName: string;
    firstName: string;
    lastName: string;
    roleLabel: string;
    availabilityBadge: string;
    heroSummary: string;
    locationValue: string;
    coords: string;
    primaryCta: string;
    secondaryCta: string;
    exploreLink: string;
    dossierTitle: string;
    dossierTag: string;
    dossierStats: DossierStat[];
    heroHeadlineLead: string;
    heroHeadlineAccent: string;
    heroHeadlineTail: string;
    specLabel: string;
    scrollLabel: string;
    skipToContent: string;
    projectPlaceholderToast: string;
    noticeEmailCta: string;
    noticeEmailSubject: string;
    noticeCloseLabel: string;
  };
  nav: {
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    cvShort: string;
    openMenu: string;
    closeMenu: string;
    navigationMenu: string;
  };
  projects: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    filterAriaLabel: string;
    filterLabels: Record<ProjectCategory, string>;
    liveCta: string;
    repoCta: string;
    pendingLiveLabel: string;
    nextBuildTitle: string;
    nextBuildDesc: string;
    nextBuildCta: string;
    items: ProjectItem[];
  };
  experience: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    moreLinkedin: string;
    showMorePoints: string;
    showLessPoints: string;
    educationTitle: string;
    credentialsTitle: string;
    education: {
      degree: string;
      period: string;
      institution: string;
      note: string;
      orgs: string[];
    };
    credentials: CredentialItem[];
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  contact: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    disciplinesLabel: string;
    disciplines: string[];
    description: string;
    whatsappCta: string;
    emailCta: string;
    metaHeading: string;
    networkHeading: string;
    linkedinLabel: string;
    githubLabel: string;
    cvLabel: string;
    copyright: string;
    backToTop: string;
  };
}

/**
 * Editable links & placeholder slots.
 * - cv-gw/ is intentionally untouched and ignored by git.
 * - Add real project liveUrl / repoUrl inside PORTFOLIO_DATA items whenever ready.
 * - Place public PDFs in /public/cv/ and fill cvPdfUrl to enable instant downloads.
 */
export const PROFILE_LINKS = {
  email: "ahmadmuqtafi091@gmail.com",
  phoneDisplay: "+62 852-3415-8833",
  whatsappUrl: "https://wa.me/6285234158833",
  linkedinUrl: "https://www.linkedin.com/in/ahmad-muqtafi-410bb830a",
  githubUrl: "https://github.com/MTF123-art",
  cvPdfUrl: {
    en: "/cv/AhmadMuqtafi_CV_ENG.pdf",
    id: "/cv/AhmadMuqtafi_CV_ID.pdf",
  } as Record<Lang, string>,
  whatsappText: {
    en: "Hello Ahmad, I found your portfolio and would like to discuss an opportunity.",
    id: "Halo Ahmad, saya melihat portfolio Anda dan ingin mendiskusikan sebuah peluang.",
  } as Record<Lang, string>,
};

export function getWhatsAppUrl(lang: Lang): string {
  return `${PROFILE_LINKS.whatsappUrl}?text=${encodeURIComponent(
    PROFILE_LINKS.whatsappText[lang],
  )}`;
}

export const LANGS: Lang[] = ["en", "id"];

export function isLang(value: string): value is Lang {
  return value === "en" || value === "id";
}

export const PORTFOLIO_DATA: Record<Lang, PortfolioContent> = {
  en: {
    meta: {
      brandName: "Ahmad Muqtafi",
      firstName: "Ahmad",
      lastName: "Muqtafi",
      roleLabel: "Full Stack & Mobile Developer",
      availabilityBadge: "Open for Junior Full Stack / Backend",
      heroSummary:
        "Informatics graduate (Dec 2026) building dependable web systems, REST APIs, IoT integrations, and Flutter apps for schools, government agencies, SMEs, and national bootcamps.",
      locationValue: "Sumenep, East Java",
      coords: "7.0083° S, 113.8576° E",
      primaryCta: "View LinkedIn",
      secondaryCta: "Download CV",
      exploreLink: "Explore Projects",
      dossierTitle: "Engineering Dossier",
      dossierTag: "2024 — 2026",
      dossierStats: [
        { value: "06", label: "Shipped Systems" },
        { value: "128", label: "PHPUnit Tests (SIAKAD)" },
        { value: "1st", label: "AID Sumenep 2025" },
        { value: "Top 100", label: "BEKUP Create Nat'l" },
      ],
      heroHeadlineLead: "Engineering",
      heroHeadlineAccent: "dependable systems",
      heroHeadlineTail: "for schools, government & growing businesses.",
      specLabel: "SPEC",
      scrollLabel: "SCROLL",
      skipToContent: "Skip to projects",
      projectPlaceholderToast:
        "This project's public link is being finalized. Feel free to request a walkthrough via Email or LinkedIn.",
      noticeEmailCta: "Email Request",
      noticeEmailSubject: "Project Walkthrough Request — Ahmad Muqtafi",
      noticeCloseLabel: "Close notice",
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      cvShort: "CV",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      navigationMenu: "Navigation menu",
    },
    projects: {
      eyebrow: "Selected Work",
      headingLead: "PROJECT",
      headingAccent: "index.",
      filterAriaLabel: "Filter projects by category",
      filterLabels: {
        all: "All",
        web: "Web",
        mobile: "Mobile",
        iot: "IoT",
        govtech: "GovTech",
      },
      liveCta: "Open Live Site",
      repoCta: "View Repository",
      pendingLiveLabel: "Link Soon",
      nextBuildTitle: "Have a system in mind?",
      nextBuildDesc:
        "Available for Junior Full Stack / Backend roles, custom school systems, and freelance web platforms.",
      nextBuildCta: "Start a Conversation",
      items: [
        {
          id: "01",
          code: "AM-01",
          domainLabel: "siakad.mata.sch.id",
          title: "SIAKAD MATA",
          client: "Madrasah Aliyah Tahfidz Annuqayah",
          typeLabel: "Academic & Attendance Platform",
          categories: ["web"],
          year: "2026",
          description:
            "School academic and attendance system with 6 roles, 23 granular permissions, HMAC-SHA256 signed QR gate cards, GPS geofence teacher check-in, conflict-aware scheduling, 6 cron jobs, and 128 PHPUnit test files.",
          highlights: ["6 Roles / 23 Perms", "HMAC-SHA256 QR", "128 PHPUnit Tests"],
          stack: ["Laravel 13", "PHP 8.3", "PostgreSQL", "Docker", "Tailwind v4"],
          variant: "siakad",
          image: "/projects/siakad.webp",
          liveUrl: "https://siakad.mata.sch.id/",
        },
        {
          id: "02",
          code: "AM-02",
          domainLabel: "ukagallery.id",
          title: "UKA Gallery",
          client: "UKA Makeup & Gallery",
          typeLabel: "Rental & Booking Platform",
          categories: ["web"],
          year: "2026",
          description:
            "Costume rental and MUA booking system with a no-login booking wizard, real-time date-range stock checks, automatic 50% DP calculation, lockForUpdate double-booking prevention, PDF invoices, and Filament admin panel.",
          highlights: ["lockForUpdate()", "Auto 50% DP", "31 PHPUnit Tests"],
          stack: ["Laravel 13", "Filament 5", "Livewire", "MySQL", "DomPDF"],
          variant: "uka",
          image: "/projects/uka-gallery.webp",
          liveUrl: "https://ukagallery.id/",
        },
        {
          id: "03",
          code: "AM-03",
          domainLabel: "sipeka.sdntlontoraja6.sch.id",
          title: "SIPEKA IoT",
          client: "SDN Tlontoraja 6 Pamekasan",
          typeLabel: "School Info + Hardware Scanner",
          categories: ["web", "iot"],
          year: "2026",
          description:
            "Solo-developed in 1 month with 8 core modules (attendance, grades, billing, parent-teacher chat, leave, violations, announcements, surveys) connected to an ESP32 + GM65 QR scanner via secured RESTful API.",
          highlights: ["8 Core Modules", "ESP32 + GM65", "Livewire Polling"],
          stack: ["Laravel 12", "Filament v5", "Livewire v4", "ESP32", "MySQL"],
          variant: "sipeka",
          image: "/projects/sipeka.webp",
          liveUrl: "https://sipeka.sdntlontoraja6.sch.id/",
        },
        {
          id: "04",
          code: "AM-04",
          domainLabel: "digaji.brida-sumenep",
          title: "DiGaji ASN",
          client: "BRIDA Kabupaten Sumenep",
          typeLabel: "GovTech · 1st Place AID 2025",
          categories: ["web", "govtech"],
          year: "2025",
          description:
            "Digital payroll system for Civil Servants (ASN) delivered in under 1 month with periodic salary calculation, record management, and printable reports. Winner of 1st Place at Anugerah Inovasi Daerah Sumenep 2025.",
          highlights: ["1st Place AID 2025", "Built in < 1 Mo", "GovTech"],
          stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "PDF Reports"],
          variant: "digaji",
          liveUrl: "",
        },
        {
          id: "05",
          code: "AM-05",
          domainLabel: "github.com/MTF123-art/EcoSort",
          title: "EcoSort AI",
          client: "Personal Project",
          typeLabel: "Flutter + Gemini AI Mobile App",
          categories: ["mobile"],
          year: "2025",
          description:
            "Cross-platform mobile app that identifies and classifies waste types using Gemini AI image recognition and returns practical recycling tips after each scan. Packaged as an installable APK.",
          highlights: ["Gemini Vision AI", "Recycling Tips", "Installable APK"],
          stack: ["Flutter", "Dart", "Gemini API", "Material Design"],
          variant: "ecosort",
          repoUrl: "https://github.com/MTF123-art/EcoSort",
        },
        {
          id: "06",
          code: "AM-06",
          domainLabel: "github.com/AZulUye/Inscore-App",
          title: "Inscore MVP",
          client: "BEKUP Create Bootcamp 2025",
          typeLabel: "Startup Capstone · Top 100 Nat'l",
          categories: ["mobile", "web"],
          year: "2025",
          description:
            "Capstone MVP from Kemenekraf's BEKUP Create 2025 (100 participants nationwide). Turns SME social media metrics via Meta Graph API into a unified digital credibility score for lenders.",
          highlights: ["Top 100 National", "Meta Graph API", "Team of 4"],
          stack: ["Flutter", "Laravel", "Meta Graph API", "REST API"],
          variant: "inscore",
          repoUrl: "https://github.com/AZulUye/Inscore-App",
        },
      ],
    },
    experience: {
      eyebrow: "Career & Academic Ledger",
      headingLead: "EXPERIENCE",
      headingAccent: "ledger.",
      moreLinkedin: "Full profile on LinkedIn",
      showMorePoints: "Show more points",
      showLessPoints: "Show fewer points",
      educationTitle: "Education",
      credentialsTitle: "Awards & Certifications",
      education: {
        degree: "Bachelor of Informatics (S.Kom.)",
        period: "Aug 2023 – Dec 2026",
        institution: "Universitas KH. Bahaudin Mudhary Madura",
        note: "Graduated December 11, 2026",
        orgs: [
          "Coordinator of Academic Division — HIMATIF",
          "Member & Open Contributor — Turbo Community (team module, Laravel/MySQL)",
        ],
      },
      credentials: [
        {
          label: "Award · 2025",
          title: "1st Place — Anugerah Inovasi Daerah (AID) Kabupaten Sumenep",
          meta: "Government Governance Category · DiGaji Digital Payroll",
        },
        {
          label: "Certification · 2025",
          title: "Multi-Platform App Developer — BEKUP Create 2025",
          meta: "Baparekraf for Startup × Dicoding · Top 100 National Cohort",
        },
      ],
      items: [
        {
          index: "01",
          period: "Oct 2026 – Nov 2026",
          company: "Madrasah Aliyah Tahfidz Annuqayah",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Built SIAKAD MATA with 6 user roles and 23 granular permissions (spatie/laravel-permission).",
            "Implemented HMAC-SHA256 signed QR gate attendance, logo card generator, batch ZIP export, and token-protected kiosk scanner.",
            "Designed teacher attendance with GPS geofence (Leaflet/OpenStreetMap), teaching journals, leave requests, and substitutes.",
            "Developed conflict-aware scheduling, batch grades, discipline points, CSV/XLSX import, Excel/PDF exports, and 6 scheduled cron jobs.",
            "Applied rate limiting, private file storage, layered authorization, and wrote 128 PHPUnit test files.",
          ],
          tags: ["Laravel 13", "PHP 8.3", "PostgreSQL", "Docker", "Tailwind v4", "PHPUnit"],
        },
        {
          index: "02",
          period: "Jun 2026 – Sep 2026",
          company: "UKA MUA (Makeup & Gallery)",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Built UKA Gallery, a costume rental and MUA booking platform with public catalog and no-login booking wizard.",
            "Implemented real-time date-range stock checks, automatic 50% DP calculation, promo codes, and KTP/payment proof uploads.",
            "Prevented double booking via a transactional service layer with row-level locking (lockForUpdate).",
            "Delivered customer booking tracking, cancellations, PDF invoices (DomPDF), and a 2-role Filament admin panel.",
            "Added SEO (OpenGraph, JSON-LD, dynamic sitemap), CSP security headers, rate limiting, and 31 PHPUnit test files.",
          ],
          tags: ["Laravel 13", "Filament 5", "Livewire", "Alpine.js", "MySQL", "DomPDF"],
        },
        {
          index: "03",
          period: "May 2026 – Jun 2026",
          company: "SDN Tlontoraja 6",
          role: "Full Stack Web Developer · Freelance",
          location: "Pamekasan (Remote)",
          bullets: [
            "Solo-developed SIPEKA within 1 month, replacing manual workflows across the entire school.",
            "Built 8 core modules: attendance, grades, billing, parent-teacher chat, leave requests, violations, announcements, and dynamic surveys.",
            "Integrated an IoT QR attendance scanner (ESP32 + GM65) through a secured RESTful API for physical QR card check-in/out.",
            "Built real-time bulk import progress tracking via Livewire cache polling and multi-format Excel/PDF/ZIP exports.",
            "Handled server deployment, daily cron jobs, and background queue workers.",
          ],
          tags: ["Laravel 12", "Filament v5", "Livewire v4", "ESP32 IoT", "REST API", "MySQL"],
        },
        {
          index: "04",
          period: "Apr 2026 – May 2026",
          company: "MAS Nasy'atul Muta'allimin",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Designed and built a QR Code-based Digital Attendance System replacing manual roll-call for teachers and students.",
            "Engineered a race-condition-safe scan engine with pessimistic locking, cooldown validation, and late-threshold detection.",
            "Auto-generated student QR cards with school logo overlay on registration using PHP GD.",
            "Built a classroom promotion engine to manage end-of-year student grade transitions.",
          ],
          tags: ["Laravel", "MySQL", "Alpine.js", "html5-qrcode", "PHP GD"],
        },
        {
          index: "05",
          period: "Jul 2025 – Aug 2025",
          company: "BRIDA Kabupaten Sumenep",
          role: "Full Stack Web Developer · Internship",
          location: "Sumenep, East Java",
          bullets: [
            "Built DiGaji, a digital ASN payroll system from scratch (periodic salary calc, ASN records, printable reports) in under 1 month.",
            "Won 1st Place, Government Governance Category, Anugerah Inovasi Daerah (AID) Kabupaten Sumenep 2025.",
            "Developed an integrated chatbot on the agency's official website to improve public information access.",
            "Migrated the survey page to a standalone URL for offline QR distribution and added daily staff scheduling & exports.",
          ],
          tags: ["Laravel", "PHP", "MySQL", "Chatbot", "GovTech", "AID 2025"],
        },
        {
          index: "06",
          period: "Jul 2024 – Jun 2025",
          company: "UNIBA Madura",
          role: "Laboratory Assistant · Data Structures & Algorithms",
          location: "Sumenep, East Java",
          bullets: [
            "Guided 30–35+ students per semester in hands-on C++ labs for Data Structures and Programming Algorithms.",
            "Authored structured lab modules, learning materials, and practical assignments.",
            "Evaluated and graded lab reports with constructive written feedback and hosted extra demo mentoring sessions.",
          ],
          tags: ["C++", "Data Structures", "Algorithms", "Mentoring"],
        },
      ],
    },
    skills: {
      eyebrow: "Technical Capabilities",
      headingLead: "TECH",
      headingAccent: "specifications.",
      subtitle:
        "A pragmatic engineering stack focused on maintainable backends, responsive web UIs, cross-platform mobile apps, and hardware integration.",
      groups: [
        {
          title: "Backend & Web",
          subtitle: "Core production stack",
          items: [
            "PHP",
            "Laravel",
            "Filament",
            "Livewire",
            "Alpine.js",
            "Tailwind CSS",
            "JavaScript",
            "Blade",
            "REST API",
            "Queues & Cron",
          ],
        },
        {
          title: "Mobile & IoT",
          subtitle: "Apps & hardware bridge",
          items: [
            "Flutter",
            "Dart",
            "Material Design",
            "Gemini API",
            "ESP32",
            "Arduino Uno",
            "GM65 QR Module",
            "RESTful Hardware Sync",
          ],
        },
        {
          title: "Database & Infra",
          subtitle: "Storage & deployment",
          items: [
            "MySQL",
            "PostgreSQL",
            "SQLite",
            "flutter_secure_storage",
            "Docker (basic)",
            "PHPUnit",
            "Cron Deployment",
          ],
        },
        {
          title: "Tools & Languages",
          subtitle: "Workflow & communication",
          items: [
            "Git",
            "GitHub",
            "VS Code",
            "Android Studio",
            "Postman",
            "Insomnia",
            "Indonesian (Native)",
            "English (Technical)",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Get in Touch",
      headingLead: "OPEN TO WORK",
      headingAccent: "let's talk.",
      disciplinesLabel: "DISCIPLINES",
      disciplines: [
        "Full Stack Web",
        "Laravel & REST API",
        "Mobile (Flutter)",
        "IoT Integration",
      ],
      description:
        "Currently open for Junior Full Stack / Backend Developer roles, school or institutional systems, and freelance web projects.",
      whatsappCta: "Chat on WhatsApp",
      emailCta: "Send an Email",
      metaHeading: "Direct Channels",
      networkHeading: "Links & Resume",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "Download CV (PDF)",
      copyright: "© 2026 Ahmad Muqtafi · Sumenep, East Java",
      backToTop: "Back to top",
    },
  },

  id: {
    meta: {
      brandName: "Ahmad Muqtafi",
      firstName: "Ahmad",
      lastName: "Muqtafi",
      roleLabel: "Full Stack & Mobile Developer",
      availabilityBadge: "Terbuka untuk Junior Full Stack / Backend",
      heroSummary:
        "Lulusan S1 Informatika (Des 2026) yang membangun sistem web andal, REST API, integrasi IoT, dan aplikasi Flutter untuk sekolah, instansi pemerintah, UMKM, hingga bootcamp startup nasional.",
      locationValue: "Sumenep, Jawa Timur",
      coords: "7.0083° S, 113.8576° E",
      primaryCta: "Lihat LinkedIn",
      secondaryCta: "Unduh CV",
      exploreLink: "Lihat Proyek",
      dossierTitle: "Ringkasan Teknis",
      dossierTag: "2024 — 2026",
      dossierStats: [
        { value: "06", label: "Sistem Selesai" },
        { value: "128", label: "Tes PHPUnit (SIAKAD)" },
        { value: "Juara 1", label: "AID Sumenep 2025" },
        { value: "Top 100", label: "BEKUP Create Nasional" },
      ],
      heroHeadlineLead: "Merancang",
      heroHeadlineAccent: "sistem yang tangguh",
      heroHeadlineTail: "untuk sekolah, instansi & bisnis yang bertumbuh.",
      specLabel: "SPEK",
      scrollLabel: "GULIR",
      skipToContent: "Lewati ke proyek",
      projectPlaceholderToast:
        "Tautan publik proyek ini sedang disiapkan. Silakan minta demo atau rinciannya lewat Email atau LinkedIn.",
      noticeEmailCta: "Minta via Email",
      noticeEmailSubject: "Permintaan Demo Proyek — Ahmad Muqtafi",
      noticeCloseLabel: "Tutup pemberitahuan",
    },
    nav: {
      projects: "Proyek",
      experience: "Pengalaman",
      skills: "Keahlian",
      contact: "Kontak",
      cvShort: "CV",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      navigationMenu: "Menu navigasi",
    },
    projects: {
      eyebrow: "Karya Pilihan",
      headingLead: "INDEKS",
      headingAccent: "karya.",
      filterAriaLabel: "Filter proyek berdasarkan kategori",
      filterLabels: {
        all: "Semua",
        web: "Web",
        mobile: "Mobile",
        iot: "IoT",
        govtech: "GovTech",
      },
      liveCta: "Buka Situs",
      repoCta: "Lihat Repositori",
      pendingLiveLabel: "Link Menyusul",
      nextBuildTitle: "Ada kebutuhan sistem khusus?",
      nextBuildDesc:
        "Terbuka untuk posisi Junior Full Stack / Backend, digitalisasi sekolah, maupun proyek web freelance.",
      nextBuildCta: "Hubungi Saya",
      items: [
        {
          id: "01",
          code: "AM-01",
          domainLabel: "siakad.mata.sch.id",
          title: "SIAKAD MATA",
          client: "Madrasah Aliyah Tahfidz Annuqayah",
          typeLabel: "Sistem Akademik & Presensi",
          categories: ["web"],
          year: "2026",
          description:
            "Sistem informasi akademik dan presensi sekolah dengan 6 peran, 23 hak akses granular, kartu QR bertanda tangan HMAC-SHA256, geofence GPS guru, penjadwalan anti-bentrok, 6 cron job, dan 128 berkas pengujian PHPUnit.",
          highlights: ["6 Peran / 23 Izin", "QR HMAC-SHA256", "128 Tes PHPUnit"],
          stack: ["Laravel 13", "PHP 8.3", "PostgreSQL", "Docker", "Tailwind v4"],
          variant: "siakad",
          image: "/projects/siakad.webp",
          liveUrl: "https://siakad.mata.sch.id/",
        },
        {
          id: "02",
          code: "AM-02",
          domainLabel: "ukagallery.id",
          title: "UKA Gallery",
          client: "UKA Makeup & Gallery",
          typeLabel: "Platform Rental & Booking MUA",
          categories: ["web"],
          year: "2026",
          description:
            "Sistem penyewaan kostum dan booking jasa rias dengan wizard tanpa login, cek stok real-time per rentang tanggal, kalkulasi DP 50% otomatis, lockForUpdate anti-double-booking, faktur PDF, dan panel admin Filament.",
          highlights: ["lockForUpdate()", "DP 50% Otomatis", "31 Tes PHPUnit"],
          stack: ["Laravel 13", "Filament 5", "Livewire", "MySQL", "DomPDF"],
          variant: "uka",
          image: "/projects/uka-gallery.webp",
          liveUrl: "https://ukagallery.id/",
        },
        {
          id: "03",
          code: "AM-03",
          domainLabel: "sipeka.sdntlontoraja6.sch.id",
          title: "SIPEKA IoT",
          client: "SDN Tlontoraja 6 Pamekasan",
          typeLabel: "Info Sekolah + Pemindai IoT",
          categories: ["web", "iot"],
          year: "2026",
          description:
            "Dikembangkan mandiri dalam 1 bulan dengan 8 modul inti (presensi, nilai, tagihan, obrolan orang tua–guru, izin, pelanggaran, pengumuman, survei) yang terintegrasi ke pemindai QR ESP32 + GM65 via REST API.",
          highlights: ["8 Modul Inti", "ESP32 + GM65", "Livewire Polling"],
          stack: ["Laravel 12", "Filament v5", "Livewire v4", "ESP32", "MySQL"],
          variant: "sipeka",
          image: "/projects/sipeka.webp",
          liveUrl: "https://sipeka.sdntlontoraja6.sch.id/",
        },
        {
          id: "04",
          code: "AM-04",
          domainLabel: "digaji.brida-sumenep",
          title: "DiGaji ASN",
          client: "BRIDA Kabupaten Sumenep",
          typeLabel: "GovTech · Juara 1 AID 2025",
          categories: ["web", "govtech"],
          year: "2025",
          description:
            "Sistem penggajian digital ASN dari nol dalam waktu kurang dari 1 bulan mencakup perhitungan gaji berkala, pengelolaan data, dan laporan siap cetak. Juara 1 Anugerah Inovasi Daerah Sumenep 2025.",
          highlights: ["Juara 1 AID 2025", "Rilis < 1 Bulan", "GovTech"],
          stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Laporan PDF"],
          variant: "digaji",
          liveUrl: "",
        },
        {
          id: "05",
          code: "AM-05",
          domainLabel: "github.com/MTF123-art/EcoSort",
          title: "EcoSort AI",
          client: "Proyek Pribadi",
          typeLabel: "Aplikasi Mobile Flutter + Gemini AI",
          categories: ["mobile"],
          year: "2025",
          description:
            "Aplikasi mobile lintas platform yang mengenali dan mengklasifikasikan jenis sampah melalui pengenalan gambar AI serta memberikan tips daur ulang berdasarkan hasil pindai. Dirilis sebagai APK siap pasang.",
          highlights: ["Gemini Vision AI", "Tips Daur Ulang", "APK Siap Pasang"],
          stack: ["Flutter", "Dart", "Gemini API", "Material Design"],
          variant: "ecosort",
          repoUrl: "https://github.com/MTF123-art/EcoSort",
        },
        {
          id: "06",
          code: "AM-06",
          domainLabel: "github.com/AZulUye/Inscore-App",
          title: "Inscore MVP",
          client: "BEKUP Create Bootcamp 2025",
          typeLabel: "Capstone Startup · 100 Besar",
          categories: ["mobile", "web"],
          year: "2025",
          description:
            "Proyek akhir BEKUP Create Bootcamp 2025 (Kemenekraf, 100 peserta nasional). Mengolah metrik media sosial UMKM lewat Meta Graph API menjadi satu skor kelayakan usaha bagi pemberi pinjaman.",
          highlights: ["100 Besar Nasional", "Meta Graph API", "Tim 4 Orang"],
          stack: ["Flutter", "Laravel", "Meta Graph API", "REST API"],
          variant: "inscore",
          repoUrl: "https://github.com/AZulUye/Inscore-App",
        },
      ],
    },
    experience: {
      eyebrow: "Rekam Jejak & Akademik",
      headingLead: "RIWAYAT",
      headingAccent: "kerja.",
      moreLinkedin: "Profil lengkap di LinkedIn",
      showMorePoints: "Lihat poin lainnya",
      showLessPoints: "Ringkas poin",
      educationTitle: "Pendidikan",
      credentialsTitle: "Penghargaan & Sertifikasi",
      education: {
        degree: "S1 Informatika (S.Kom.)",
        period: "Agu 2023 – Des 2026",
        institution: "Universitas KH. Bahaudin Mudhary Madura",
        note: "Lulus 11 Desember 2026",
        orgs: [
          "Koordinator Divisi Akademik — HIMATIF",
          "Anggota & Kontributor — Turbo Community (modul tim, Laravel/MySQL)",
        ],
      },
      credentials: [
        {
          label: "Penghargaan · 2025",
          title: "Juara 1 — Anugerah Inovasi Daerah (AID) Kabupaten Sumenep",
          meta: "Kategori Tata Kelola Pemerintahan · DiGaji",
        },
        {
          label: "Sertifikasi · 2025",
          title: "Multi-Platform App Developer — BEKUP Create 2025",
          meta: "Baparekraf for Startup × Dicoding · 100 Peserta Nasional",
        },
      ],
      items: [
        {
          index: "01",
          period: "Okt 2026 – Nov 2026",
          company: "Madrasah Aliyah Tahfidz Annuqayah",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Membangun SIAKAD MATA dengan 6 peran pengguna dan 23 hak akses granular (spatie/laravel-permission).",
            "Mengimplementasikan presensi gerbang QR bertanda tangan HMAC-SHA256, generator kartu berlogo, ekspor ZIP massal, dan pemindai kios bertoken.",
            "Merancang presensi guru dengan geofence GPS (Leaflet/OpenStreetMap), jurnal mengajar wajib, izin/cuti, dan guru pengganti.",
            "Mengembangkan penjadwalan anti-bentrok, input nilai massal, poin kedisiplinan, impor CSV/XLSX, ekspor Excel/PDF, dan 6 tugas cron.",
            "Menerapkan rate limiting, penyimpanan privat, otorisasi berlapis, serta menulis 128 berkas pengujian PHPUnit.",
          ],
          tags: ["Laravel 13", "PHP 8.3", "PostgreSQL", "Docker", "Tailwind v4", "PHPUnit"],
        },
        {
          index: "02",
          period: "Jun 2026 – Sep 2026",
          company: "UKA MUA (Makeup & Gallery)",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Membangun UKA Gallery, sistem penyewaan kostum dan booking MUA lengkap dengan katalog publik dan wizard pemesanan tanpa login.",
            "Mengimplementasikan pengecekan stok waktu nyata per rentang tanggal, DP 50% otomatis, kode promo, dan unggah KTP/bukti bayar.",
            "Mencegah pemesanan ganda (double booking) melalui layanan transaksional dengan penguncian baris (lockForUpdate).",
            "Membangun pelacakan status pesanan, pengajuan batal, faktur PDF (DomPDF), dan panel admin Filament 2 peran.",
            "Menambahkan SEO (OpenGraph, JSON-LD, sitemap dinamis), header CSP, rate limiting, serta 31 berkas pengujian PHPUnit.",
          ],
          tags: ["Laravel 13", "Filament 5", "Livewire", "Alpine.js", "MySQL", "DomPDF"],
        },
        {
          index: "03",
          period: "Mei 2026 – Jun 2026",
          company: "SDN Tlontoraja 6",
          role: "Full Stack Web Developer · Freelance",
          location: "Pamekasan (Remote)",
          bullets: [
            "Mengembangkan SIPEKA secara mandiri dalam 1 bulan untuk mendigitalisasi seluruh proses manual sekolah.",
            "Membangun 8 modul inti: presensi, nilai, tagihan, obrolan orang tua–guru, izin, pelanggaran, pengumuman, dan survei dinamis.",
            "Mengintegrasikan pemindai presensi IoT (ESP32 + GM65) melalui RESTful API terproteksi untuk kartu QR fisik.",
            "Menerapkan pelacakan progres impor massal via cache polling Livewire dan ekspor multi-format (Excel, PDF, ZIP).",
            "Menangani deployment server, cron job harian, dan queue worker untuk proses latar belakang.",
          ],
          tags: ["Laravel 12", "Filament v5", "Livewire v4", "ESP32 IoT", "REST API", "MySQL"],
        },
        {
          index: "04",
          period: "Apr 2026 – Mei 2026",
          company: "MAS Nasy'atul Muta'allimin",
          role: "Full Stack Web Developer · Freelance",
          location: "Sumenep (Remote)",
          bullets: [
            "Merancang dan mengembangkan Sistem Presensi Digital berbasis QR Code untuk guru dan siswa.",
            "Membangun mesin pemindai aman dari race condition dengan pessimistic locking, jeda pindai (cooldown), dan batas keterlambatan.",
            "Mengotomatiskan pembuatan kartu QR siswa berlogo sekolah saat pendaftaran menggunakan PHP GD.",
            "Membangun fitur kenaikan kelas untuk transisi tingkat siswa pada akhir tahun ajaran.",
          ],
          tags: ["Laravel", "MySQL", "Alpine.js", "html5-qrcode", "PHP GD"],
        },
        {
          index: "05",
          period: "Jul 2025 – Agu 2025",
          company: "BRIDA Kabupaten Sumenep",
          role: "Full Stack Web Developer · Magang",
          location: "Sumenep, Jawa Timur",
          bullets: [
            "Membangun DiGaji, sistem penggajian digital ASN dari nol (gaji berkala, data ASN, laporan siap cetak) dalam waktu < 1 bulan.",
            "Meraih Juara 1, Kategori Tata Kelola Pemerintahan, Anugerah Inovasi Daerah (AID) Kabupaten Sumenep 2025.",
            "Mengembangkan chatbot terintegrasi di situs resmi instansi untuk mempermudah akses informasi publik.",
            "Memigrasikan survei ke URL mandiri berbasis QR luring serta membangun jadwal kegiatan harian & ekspor arsip.",
          ],
          tags: ["Laravel", "PHP", "MySQL", "Chatbot", "GovTech", "AID 2025"],
        },
        {
          index: "06",
          period: "Jul 2024 – Jun 2025",
          company: "UNIBA Madura",
          role: "Asisten Laboratorium · Struktur Data & Algoritma",
          location: "Sumenep, Jawa Timur",
          bullets: [
            "Membimbing 30–35+ mahasiswa per semester pada praktikum langsung C++ untuk Struktur Data dan Algoritma Pemrograman.",
            "Menyusun modul praktikum, materi pembelajaran, dan tugas praktik yang terstruktur.",
            "Mengevaluasi laporan praktikum dengan umpan balik tertulis serta mendampingi sesi demo di luar jam terjadwal.",
          ],
          tags: ["C++", "Struktur Data", "Algoritma", "Mentoring"],
        },
      ],
    },
    skills: {
      eyebrow: "Kemampuan Teknis",
      headingLead: "SPESIFIKASI",
      headingAccent: "teknis.",
      subtitle:
        "Stack rekayasa pragmatis untuk membangun backend yang rapi, antarmuka web responsif, aplikasi mobile lintas platform, dan integrasi perangkat IoT.",
      groups: [
        {
          title: "Backend & Web",
          subtitle: "Stack produksi utama",
          items: [
            "PHP",
            "Laravel",
            "Filament",
            "Livewire",
            "Alpine.js",
            "Tailwind CSS",
            "JavaScript",
            "Blade",
            "REST API",
            "Queues & Cron",
          ],
        },
        {
          title: "Mobile & IoT",
          subtitle: "Aplikasi & perangkat keras",
          items: [
            "Flutter",
            "Dart",
            "Material Design",
            "Gemini API",
            "ESP32",
            "Arduino Uno",
            "Modul QR GM65",
            "RESTful Hardware Sync",
          ],
        },
        {
          title: "Basis Data & Infra",
          subtitle: "Penyimpanan & deployment",
          items: [
            "MySQL",
            "PostgreSQL",
            "SQLite",
            "flutter_secure_storage",
            "Docker (dasar)",
            "PHPUnit",
            "Deployment Cron",
          ],
        },
        {
          title: "Alat & Bahasa",
          subtitle: "Alur kerja & komunikasi",
          items: [
            "Git",
            "GitHub",
            "VS Code",
            "Android Studio",
            "Postman",
            "Insomnia",
            "Bahasa Indonesia (Asli)",
            "Bahasa Inggris (Teknis)",
          ],
        },
      ],
    },
    contact: {
      eyebrow: "Mari Terhubung",
      headingLead: "SIAP BERGABUNG",
      headingAccent: "mari berdiskusi.",
      disciplinesLabel: "DISIPLIN",
      disciplines: [
        "Full Stack Web",
        "Laravel & REST API",
        "Mobile (Flutter)",
        "Integrasi IoT",
      ],
      description:
        "Saat ini terbuka untuk posisi Junior Full Stack / Backend Developer, digitalisasi sekolah atau instansi, serta proyek web freelance.",
      whatsappCta: "Chat via WhatsApp",
      emailCta: "Kirim Email",
      metaHeading: "Kontak Langsung",
      networkHeading: "Tautan & Resume",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
      cvLabel: "Unduh CV (PDF)",
      copyright: "© 2026 Ahmad Muqtafi · Sumenep, Jawa Timur",
      backToTop: "Kembali ke atas",
    },
  },
};
