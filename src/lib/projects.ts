export type Result = { stat: string; label: string };

/** A screenshot of the real system. All client data must be hidden before adding one. */
export type Screen = { src: string; alt: string; label: string; caption?: string };

export type Project = {
  slug: string;
  sector: string;
  title: string;
  /** Named only where the client has agreed. Otherwise a short anonymous description. */
  client: string;
  /** One or two sentences used on cards and in meta descriptions. */
  summary: string;
  /** Case studies have the full story; other builds can leave these out. */
  challenge?: string;
  solution?: string[];
  results?: Result[];
  chips: string[];
  videoUrl?: string;
  poster?: string;
  screens?: Screen[];
  featured: boolean;
};

export const PROJECTS: Project[] = [
  // ── Featured case studies (from the NeoFlow Labs company profile) ──────────────
  {
    slug: "garment-order-management",
    sector: "Garment manufacturing",
    title: "Inquiry-to-quote platform with WhatsApp",
    client: "A custom garment manufacturer",
    summary:
      "A single platform that takes customer inquiries through WhatsApp, prices them automatically and sends branded quotes in seconds, with live dashboards for every team.",
    challenge:
      "The whole inquiry-to-quote process ran through WhatsApp groups. The call centre retyped customer details for the costing team, prices were worked out by hand, and quotes were relayed back through the same chain. There were no records or audit trail, management had no visibility, and quotes took three to six hours.",
    solution: [
      "Structured WhatsApp Flow form so customers send complete inquiries the first time",
      "Rules-based costing engine that prices standard orders automatically",
      "Branded PDF quotes delivered to the customer on WhatsApp within seconds",
      "WhatsApp assistant for follow-up questions, handing over to staff when needed",
      "Role-based dashboards for the call centre, costing team and management",
    ],
    results: [
      { stat: "Under 60 sec", label: "quote turnaround for standard orders" },
      { stat: "~65%", label: "less manual work for the call centre" },
      { stat: "First-ever", label: "live view of the pipeline for management" },
    ],
    chips: ["WhatsApp Business Platform", "WhatsApp Flows", "Costing engine", "PDF generation", "Dashboards"],
    featured: true,
  },
  {
    slug: "ita-payment-management",
    sector: "Education",
    title: "Automated payment management system",
    client: "International Talent Association (ITA)",
    summary:
      "A payment tracking platform that generates schedules, reconciles receipts and flags overdue payments, so the finance team can focus on students rather than spreadsheets.",
    challenge:
      "Student payment schedules, dues and receipts were managed entirely in spreadsheets with manual follow-ups. Overdue payments were often missed and reconciliation took days every month.",
    solution: [
      "Automatic payment schedule generation for each student",
      "Receipt upload with automatic reconciliation",
      "Overdue payments flagged as soon as they fall due",
      "Real-time revenue dashboards for management",
    ],
    results: [
      { stat: "~80%", label: "less time spent on reconciliation" },
      { stat: "~12 hrs/week", label: "given back to the finance team" },
      { stat: "Real-time", label: "visibility of overdue payments" },
    ],
    chips: ["Custom web platform", "Workflow automation", "Dashboards"],
    screens: [
      {
        src: "/projects/ita-unipay.webp",
        alt: "ITA UniPay overview dashboard with programme fees, collections, outstanding balances and students by programme",
        label: "ITA UniPay",
        caption: "The management overview: fees, collections and outstanding balances at a glance. Figures hidden for privacy.",
      },
    ],
    featured: true,
  },
  {
    slug: "tour-operations-platform",
    sector: "Tourism & hospitality",
    title: "Itinerary and tour operations platform",
    client: "A growing tour operations company",
    summary:
      "A web platform for building itineraries, producing branded client documents and handling WhatsApp enquiries, with a CRM that shows the full sales pipeline.",
    challenge:
      "Every client itinerary was built and formatted by hand, then sent over WhatsApp and email with no version control or central record. As bookings grew, this became the team's biggest bottleneck.",
    solution: [
      "Structured digital itinerary builder",
      "PDF engine producing professionally branded client documents",
      "AI-assisted WhatsApp automation for enquiries and lead qualification",
      "CRM layer giving management full pipeline visibility",
    ],
    results: [
      { stat: "~70%", label: "less time producing itineraries" },
      { stat: "Automated", label: "handling of WhatsApp enquiries" },
      { stat: "First-ever", label: "view of the sales pipeline" },
    ],
    chips: ["Custom web platform", "WhatsApp Business Platform", "AI assistant", "CRM", "PDF generation"],
    featured: true,
  },
  {
    slug: "digital-gate-pass-system",
    sector: "Manufacturing",
    title: "Digital gate pass and security management",
    client: "A large manufacturing facility",
    summary:
      "A digital gate pass system that logs vehicles, visitors and contractors in real time and gives site management a live view of everyone on site.",
    challenge:
      "Vehicle and personnel entry and exit were recorded in paper logbooks at several gates. This caused queues, left gaps in the audit trail and gave site management no real-time view.",
    solution: [
      "Real-time logging of vehicles, visitors and contractors at every gate",
      "Automated permit and approval workflows",
      "Live dashboard of all on-site movement for management",
      "Complete digital audit trail",
    ],
    results: [
      { stat: "~65%", label: "faster entry processing" },
      { stat: "100%", label: "digital audit trail" },
      { stat: "First-ever", label: "real-time site visibility" },
    ],
    chips: ["Access systems", "Workflow automation", "Dashboards"],
    featured: true,
  },
  {
    slug: "multichannel-lead-inquiry-system",
    sector: "Education",
    title: "Multi-channel lead inquiry system",
    client: "International Talent Association (ITA)",
    summary:
      "One pipeline for student inquiries from WhatsApp, Messenger, Instagram and email, with fair auto-assignment to admissions staff and a director's dashboard.",
    challenge:
      "Student inquiries arrived across WhatsApp, Facebook Messenger, Instagram and email. Tracking who had replied, who should follow up and how many inquiries became enrolments meant checking each channel by hand.",
    solution: [
      "WhatsApp, Messenger, Instagram and email connected into a single pipeline",
      "Instant first responses, then fair auto-assignment to the right admissions officer",
      "Follow-up scheduling so no inquiry is forgotten",
      "Real-time director's dashboard for lead volume and conversion",
    ],
    chips: ["WhatsApp Business Platform", "Messenger API", "Instagram API", "Lead management"],
    screens: [
      {
        src: "/projects/ita-unileads.webp",
        alt: "ITA UniLeads inquiries view with the lead inbox and a live team summary of unassigned, overdue and pipeline stages",
        label: "ITA UniLeads",
        caption: "The admissions team's inbox and live summary. Lead names, messages and counts hidden for privacy.",
      },
    ],
    featured: true,
  },

  // ── Other systems we've built ──────────────────────────────────────────────────
  {
    slug: "whatsapp-booking-automation",
    sector: "Salon & services",
    title: "WhatsApp booking assistant",
    client: "Salon booking system",
    summary:
      "Customers book, confirm and reschedule appointments in WhatsApp, and get reminders before their visit. Staff see every booking in one place.",
    chips: ["WhatsApp Business Platform", "Bookings", "Reminders"],
    videoUrl: "/videos/whatsapp-booking-automation.mp4",
    poster: "/videos/whatsapp-booking-automation.webp",
    featured: false,
  },
  {
    slug: "automated-booking-website",
    sector: "Automotive services",
    title: "Website with booking engine and owner dashboard",
    client: "Vehicle detailing website",
    summary:
      "A branded website with online booking and quotes, plus an owner dashboard showing bookings, customers and revenue in one place.",
    chips: ["Website", "Bookings", "Dashboard"],
    videoUrl: "/videos/automated-booking-website.mp4",
    poster: "/videos/automated-booking-website.webp",
    featured: false,
  },
  {
    slug: "clinic-management-system",
    sector: "Healthcare",
    title: "Clinic website and appointment system",
    client: "Clinic booking system",
    summary:
      "A clinic website with appointment booking, patient records and billing, designed around the day-to-day running of a busy practice.",
    chips: ["Website", "Appointments", "Patient records"],
    videoUrl: "/videos/clinic-management-system.mp4",
    poster: "/videos/clinic-management-system.webp",
    featured: false,
  },
  {
    slug: "pos-system",
    sector: "Food & beverage",
    title: "Restaurant POS with kitchen display",
    client: "Restaurant point of sale",
    summary:
      "A counter POS with kitchen display routing, modifiers, split bills and end-of-day sales reports, built for a fast-moving burger kitchen.",
    chips: ["POS", "Kitchen display", "Sales reports"],
    featured: false,
  },
  {
    slug: "learning-management-system",
    sector: "Education",
    title: "Learning management system",
    client: "Online learning platform",
    summary: "Course delivery, quizzes and progress tracking for institutes teaching online.",
    chips: ["LMS", "Assessments", "Progress tracking"],
    featured: false,
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const OTHER = PROJECTS.filter((p) => !p.featured);

export const getProjectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
