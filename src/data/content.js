// All product copy in one place. Every feature listed here exists in the code
// of CLC One (github.com/Neerajkumar0110/CLCOne) or FranchiseX
// (github.com/Neerajkumar0110/CLCONE-FranchiseX) as of December 2026.
import {
  LayoutDashboard,
  Phone,
  MessageCircle,
  Megaphone,
  Video,
  ShieldCheck,
  Clock,
  ListChecks,
  Users,
  IndianRupee,
  Ticket,
  Lock,
  BarChart3,
  Bell,
  Network,
  Code,
  Layers,
  Workflow,
  GraduationCap,
  Eye,
  FileText,
  TrendingUp,
  Globe,
  Building2,
  MapPin,
  Wallet,
  Settings,
  Search,
  Handshake,
  UserCheck,
  ClipboardCheck,
} from "lucide-react";

/* ---------- CLC One ---------- */
export const CLC_MODULES = [
  {
    icon: LayoutDashboard,
    title: "Sales & Lead Pipeline",
    text: "Leads, a Lead Pool by stage, customers, deals and payments, with Sales 360° for every person and team.",
  },
  {
    icon: Phone,
    title: "Cloud Calling & Auto-Dialer",
    text: "Browser phone, auto-dialer, IVR menus, inbound callbacks and call history inside the CRM.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Messenger",
    text: "A shared WhatsApp inbox with auto-reply, team chat and an email centre with editable templates.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Lead Capture",
    text: "Capture Form hub, Facebook and Instagram lead forms, and a live Google Ads view.",
  },
  {
    icon: Video,
    title: "LMS & Live Classes",
    text: "Live classes, recordings with subtitles, curriculum, attendance, projects and certificates.",
  },
  {
    icon: ShieldCheck,
    title: "Assessments & Proctoring",
    text: "Question banks and AI proctoring that ends a test when the tab, camera or screen changes.",
  },
  {
    icon: Clock,
    title: "HRMS & Attendance ERP",
    text: "Employee Portal, desktop agent, shifts, breaks, leave approvals and monthly reports.",
  },
  {
    icon: ListChecks,
    title: "Task Manager",
    text: "Assign work by panel and time budget, track it with a work clock, review and close it.",
  },
  {
    icon: Users,
    title: "Assessment & Hiring",
    text: "A college talent portal: registration, system check, the paper and ranked results.",
  },
  {
    icon: IndianRupee,
    title: "Finance & Payments",
    text: "Invoices, payments and EMI tracking for the finance team.",
  },
  {
    icon: Ticket,
    title: "Support Tickets",
    text: "Learner and staff tickets with SLA timers, routing and escalation to management.",
  },
  {
    icon: Lock,
    title: "Users, Roles & Security",
    text: "Department and position roles, per-module permissions and sign-in with an email code.",
  },
];

export const CLC_DEEP = [
  {
    id: "sales",
    label: "Sales & Leads",
    icon: LayoutDashboard,
    visual: "dashboard",
    title: "Every lead, every stage, every rupee",
    text: "Leads arrive from web forms, ad lead forms and WhatsApp into one pipeline. The Lead Pool lets a team dial the stages they choose, and Sales 360° shows each person’s day — sign-ins, calls, talk time and conversions.",
    benefits: [
      "One pipeline instead of scattered sheets",
      "Managers see their whole team; everyone else sees their own work",
      "Payments and invoices sit on the same record as the lead",
    ],
    caps: [
      "Lead Pool by stage, with New Leads always first",
      "Customers, deals, payments and invoices",
      "Sales hierarchy: Sales Manager → Team Manager → Team Leader → Executive",
      "Sales 360° and a written attendance policy built in",
    ],
  },
  {
    id: "calling",
    label: "Cloud Calling",
    icon: Phone,
    visual: "calling",
    title: "A phone system inside the CRM",
    text: "Agents call from the browser. The auto-dialer reserves one free agent per call, inbound callers wait for the person they spoke to before, and scheduled breaks pause the dialer on their own.",
    benefits: [
      "No separate dialer or desk phone to manage",
      "No two agents dial the same number at once",
      "Calling hours and breaks are respected automatically",
    ],
    caps: [
      "Browser phone, auto-dialer and campaigns",
      "IVR menus, transfers and missed-call callbacks",
      "Instant ad leads go to the first free agent",
      "Rotating caller numbers for outbound calls",
    ],
  },
  {
    id: "communication",
    label: "WhatsApp & Marketing",
    icon: MessageCircle,
    visual: "inbox",
    title: "Conversations that turn into leads",
    text: "A shared WhatsApp inbox answers first messages automatically and sends an enquiry form. Team chat and an email centre keep staff in sync, and Marketing tracks every capture form and ad lead.",
    benefits: [
      "Every chat lands with the team, not on one phone",
      "First replies go out even after hours",
      "Campaign results sit next to the leads they produced",
    ],
    caps: [
      "WhatsApp inbox with auto-reply and enquiry form",
      "Team chat and scheduled emails from live templates",
      "Capture Form hub with Facebook and Instagram lead forms",
      "Live Google Ads view across ad accounts",
    ],
  },
  {
    id: "lms",
    label: "LMS & Assessments",
    icon: GraduationCap,
    visual: "lms",
    title: "Live classes, recordings and fair tests",
    text: "Teachers run live classes in the browser and recordings come back with subtitles. Learners follow their curriculum, projects and attendance, and assessments are proctored by AI.",
    benefits: [
      "Classes, content and results for every batch in one place",
      "Recordings stay available to learners after class",
      "Tests end automatically on clear proctoring violations",
    ],
    caps: [
      "Live classes on BigBlueButton with full-class recordings",
      "Curriculum, attendance, projects and certificates",
      "AI proctoring: tab, camera or screen off, two people, a phone",
      "Policy consent, weekly feedback and learner support tickets",
    ],
  },
  {
    id: "hrms",
    label: "HRMS & Tasks",
    icon: Clock,
    visual: "screenshot",
    shot: "aptitude",
    title: "People, time and work in one place",
    text: "Employees sign in, take breaks and apply for leave in the Employee Portal, and a desktop agent records active time. Managers assign tasks with a time budget, and HR runs hiring through a proctored talent assessment.",
    benefits: [
      "Attendance comes from real activity, not a register",
      "Leave requests and approvals in one flow",
      "Work is assigned, timed and reviewed in the same system",
    ],
    caps: [
      "Employee Portal: attendance, leave, calendar and profile",
      "Work & Leave Tracker with corrections and monthly reports",
      "Task Manager: one task at a time, sheets and review",
      "Assessment & Hiring portal for college candidates",
    ],
  },
  {
    id: "access",
    label: "Roles & Security",
    icon: Lock,
    visual: "screenshot",
    shot: "clcone-login",
    title: "The right access, set automatically",
    text: "People sign in with a one-time code sent to their email. Each user has a department and position, and their module permissions follow from that role — nobody has to tick boxes for a new hire.",
    benefits: [
      "No shared passwords to leak",
      "New users get the same access as others in their role",
      "Every module can be tuned per role or per person",
    ],
    caps: [
      "Departments: Sales, Finance, Support, HR, Admin, IT and LMS",
      "View, edit and delete rights per module",
      "One active session per user, with audit logs",
      "Support tickets with SLA timers and routing",
    ],
  },
];

export const CLC_MORE = [
  {
    icon: IndianRupee,
    title: "Finance & Payments",
    text: "Invoices, payments and EMI, with Finance Manager, Executive and Support positions.",
  },
  {
    icon: Ticket,
    title: "Support desk",
    text: "Tickets from learners, email and staff, with acknowledgement and resolve timers.",
  },
  {
    icon: BarChart3,
    title: "Dashboards & performance",
    text: "Module dashboards on one shell, with dark mode and drill-through.",
  },
  {
    icon: Bell,
    title: "Real-time notifications",
    text: "New leads, ticket replies, task updates and approvals arrive instantly.",
  },
  {
    icon: Network,
    title: "FranchiseX owner view",
    text: "Every FranchiseX form and partner profile, visible inside CLC One.",
  },
  {
    icon: Code,
    title: "Built-in code editor",
    text: "A permission-gated VS Code workspace for the technical team.",
  },
];

/* ---------- FranchiseX ---------- */
export const FX_ROLES = [
  {
    icon: ShieldCheck,
    tone: "blue",
    kind: "CLC",
    title: "Super Admin",
    text: "Sets fees, EMI rules, incentives and programs, and sees every partner.",
  },
  {
    icon: Settings,
    tone: "blue",
    kind: "CLC",
    title: "Admin",
    text: "Reviews referrals, verifies documents and manages districts.",
  },
  {
    icon: Building2,
    tone: "teal",
    kind: "Partner",
    title: "Franchisor",
    text: "Holds states and districts and builds a franchisee network.",
  },
  {
    icon: MapPin,
    tone: "teal",
    kind: "Partner",
    title: "Franchisee",
    text: "Runs a district, refers candidates and tracks admissions.",
  },
  {
    icon: Users,
    tone: "teal",
    kind: "Partner",
    title: "Collaborator",
    text: "Refers candidates and earns a set amount per admission.",
  },
];

export const FX_STAGES = [
  ["New Referral", "The candidate and program are submitted."],
  ["Under Review", "CLC checks the referral details."],
  ["Documents Pending", "Waiting for the candidate’s documents."],
  ["Verification Pending", "Documents are being verified."],
  ["Approved", "The candidate is cleared to join."],
  ["Admission in Progress", "Fees and enrolment are under way."],
  ["Admitted", "The candidate has joined the program."],
];

// districts per state, from FranchiseX's district list (services/franchisex/data/indiaDistricts.json)
export const FX_DISTRICT_TOTALS = { states: 36, districts: 728 };
export const FX_TOP_STATES = [
  ["Uttar Pradesh", 75],
  ["Madhya Pradesh", 55],
  ["Bihar", 38],
  ["Maharashtra", 36],
  ["Assam", 33],
  ["Gujarat", 33],
  ["Rajasthan", 33],
  ["Tamil Nadu", 32],
];

export const FX_DOC_STATES = [
  ["Missing", "gray"],
  ["Uploaded", "blue"],
  ["Verified", "teal"],
  ["Rejected", "orange"],
];
export const FX_TENURES = [6, 12, 18, 24, 36];
export const FX_REPORTS = [
  "Monthly admissions by district",
  "Outstanding fees & EMI ageing",
  "Referral payouts (collaborators)",
  "Documents pending more than 3 days",
  "All referrals with current filters",
];
export const FX_PUBLIC = [
  "Become a Franchisee (investor) form",
  "List Your Brand (franchisor) form",
  "Consultation & contact form",
  "Search across services and franchises",
  "Career Lab Assistant chat",
  "Partner sign-in with an email code",
];

export const FX_FEATURES = [
  {
    icon: Network,
    title: "Franchise dashboard",
    text: "Each role opens to its own dashboard with the numbers that matter to it.",
  },
  {
    icon: Building2,
    title: "Franchisor management",
    text: "Franchisors hold states and districts and see their franchisee network.",
  },
  {
    icon: MapPin,
    title: "Franchisee management",
    text: "Franchisees join under a franchisor and run their district.",
  },
  {
    icon: Handshake,
    title: "Collaborator partners",
    text: "Collaborators refer candidates and track the incentive they earn.",
  },
  {
    icon: UserCheck,
    title: "Candidate referrals",
    text: "A referral form captures the candidate, program and division.",
  },
  {
    icon: Globe,
    title: "State & district allocation",
    text: "An all-India district list with PIN code lookup for city and state.",
  },
  {
    icon: GraduationCap,
    title: "Internship & training divisions",
    text: "Referrals go to the B2C Internship or Training division.",
  },
  {
    icon: FileText,
    title: "Documents",
    text: "Uploads are verified or rejected with a reason and stored encrypted.",
  },
  {
    icon: IndianRupee,
    title: "Fees & EMI",
    text: "Per-candidate fees with no-cost EMI up to a set number of months.",
  },
  {
    icon: ClipboardCheck,
    title: "Admission tracking",
    text: "Seven stages from new referral to admitted, with a full timeline.",
  },
  {
    icon: Wallet,
    title: "Earnings & payouts",
    text: "Partners see what they earned and when it is paid.",
  },
  {
    icon: BarChart3,
    title: "Reports & CSV exports",
    text: "Referrals vs admissions, sources and district conversion.",
  },
];

/* ---------- shared ---------- */
export const BUSINESS_LINES = [
  "Training Division",
  "AI Development",
  "HireX",
  "FreelanceX",
  "SaaS Products",
  "FranchiseX",
];
// where each business-line chip opens (FranchiseX is a page of this site)
export const BUSINESS_URLS = {
  "Training Division": "https://www.careerlabconsulting.com/internship",
  "AI Development": "https://www.careerlabconsulting.com/",
  HireX: "https://www.careerlabconsulting.com/hirex",
  FreelanceX: "https://www.careerlabconsulting.com/freelancex",
  "SaaS Products": "https://www.careerlabconsulting.com/product",
  FranchiseX: "/franchisex",
};
export const MORE_ABOUT_URL =
  "https://www.careerlabconsulting.com/product/more";

export const ABOUT_PILLARS = [
  {
    icon: Layers,
    title: "Digital transformation",
    text: "Paper and spreadsheet work moved into one connected platform.",
  },
  {
    icon: Workflow,
    title: "Workflow automation",
    text: "Auto-dialing, routing, reminders and SLA timers do the repetitive work.",
  },
  {
    icon: GraduationCap,
    title: "Education ecosystem",
    text: "Live classes, assessments and certificates for every learner batch.",
  },
  {
    icon: Network,
    title: "Franchise development",
    text: "Partners across India grow with CLC through FranchiseX.",
  },
];

export const GLANCE = [
  { value: 2, label: "Platforms — CLC One and FranchiseX" },
  { value: 23, label: "Permission-controlled modules in CLC One" },
  { value: 36, label: "States and union territories in FranchiseX" },
  { value: 728, label: "Districts available for franchise allocation" },
];

export const COMPARISON = [
  [
    "Built for",
    "Running the business day to day",
    "Growing through franchise partners",
  ],
  [
    "Who uses it",
    "Sales, Support, Finance, HR, IT, teachers and learners",
    "Franchisors, franchisees, collaborators and CLC admins",
  ],
  [
    "Core workflow",
    "Lead → call → follow-up → deal → payment",
    "Referral → documents → admission → fees & EMI",
  ],
  [
    "Communication",
    "Cloud calling, WhatsApp, team chat, email, tickets",
    "Notifications, consultation and contact forms",
  ],
  [
    "Organised by",
    "Departments, teams and class batches",
    "States and districts, with PIN code lookup",
  ],
  [
    "Access control",
    "Department roles with per-module permissions",
    "Five roles, each with its own scoped dashboard",
  ],
  [
    "Reporting",
    "Sales 360°, module dashboards, attendance reports",
    "Referrals vs admissions, district conversion, CSV exports",
  ],
];

export const CLC_STEPS = [
  [
    "Set up departments",
    "Sales, Support, Finance, HR, IT and LMS — each with its positions.",
  ],
  [
    "Give the right access",
    "Email-code sign-in and per-module permissions, set automatically by role.",
  ],
  [
    "Capture every lead",
    "Web forms, ad lead forms and WhatsApp chats land in one pipeline.",
  ],
  [
    "Work the pipeline",
    "Call, follow up and convert — the auto-dialer keeps the day moving.",
  ],
  [
    "Stay in touch",
    "WhatsApp, team chat, email and tickets, from the same screen.",
  ],
  [
    "Review and report",
    "Dashboards, Sales 360° and attendance show what happened and why.",
  ],
];

export const FX_STEPS = [
  [
    "Partner sign-up",
    "Sign in with an email code and choose Franchisor, Franchisee or Collaborator.",
  ],
  [
    "Franchisor allocation",
    "States and districts are assigned to the franchisor.",
  ],
  [
    "Franchisee onboarding",
    "Franchisees join under a franchisor, district by district.",
  ],
  [
    "Collaborator registration",
    "Collaborators join and share their referral link.",
  ],
  [
    "Candidate referral",
    "A referral form captures the candidate and the program.",
  ],
  [
    "Documents & verification",
    "Documents are uploaded, checked and stored encrypted.",
  ],
  [
    "Admission, fees & payouts",
    "Fees and EMI are tracked; partners see their earnings.",
  ],
];

export const WHY = [
  {
    icon: Layers,
    title: "Centralised management",
    text: "Sales, classes, HR and support in one system instead of many tools.",
  },
  {
    icon: Eye,
    title: "Better visibility",
    text: "Managers see their whole team; everyone else sees their own work.",
  },
  {
    icon: Workflow,
    title: "Structured workflows",
    text: "Stages, SLAs and reviews keep work moving in the same order every time.",
  },
  {
    icon: Lock,
    title: "Role-based access",
    text: "Every module is gated by role, and new users get the right access automatically.",
  },
  {
    icon: Handshake,
    title: "Business collaboration",
    text: "Franchise partners and CLC teams work on the same referrals.",
  },
  {
    icon: FileText,
    title: "Organised data",
    text: "Identity and bank documents are stored encrypted, not in inboxes.",
  },
  {
    icon: TrendingUp,
    title: "Performance tracking",
    text: "Calls, conversions, attendance and referrals measured as they happen.",
  },
  {
    icon: Globe,
    title: "Scalable ecosystem",
    text: "From one team to partners in districts across India.",
  },
];

/* ---------- screenshots (all captured from the live products) ---------- */
export const SCREENSHOTS = [
  {
    id: "franchisex-home",
    product: "FranchiseX",
    category: "Website",
    title: "FranchiseX home page",
    where: "Public website",
  },
  {
    id: "clcone-login",
    product: "CLC One",
    category: "Sign-in",
    title: "Sign in with an email code",
    where: "CRM sign-in",
  },
  {
    id: "fx-franchise",
    product: "FranchiseX",
    category: "Website",
    title: "Franchise opportunities",
    where: "Public website",
  },
  {
    id: "clc-employee",
    product: "CLC One",
    category: "Sign-in",
    title: "Employee Portal sign-in",
    where: "Attendance & leave",
  },
  {
    id: "fx-become",
    product: "FranchiseX",
    category: "Forms",
    title: "Become a franchise investor",
    where: "Investor application",
  },
  {
    id: "aptitude",
    product: "CLC One",
    category: "Forms",
    title: "Talent Assessment registration",
    where: "Assessment & Hiring",
  },
  {
    id: "fx-listbrand",
    product: "FranchiseX",
    category: "Forms",
    title: "List your franchise brand",
    where: "Franchisor registration",
  },
  {
    id: "fx-services",
    product: "FranchiseX",
    category: "Website",
    title: "Services & products",
    where: "Public website",
  },
  {
    id: "fx-contact",
    product: "FranchiseX",
    category: "Forms",
    title: "Contact & free consultation",
    where: "Public website",
  },
];
export const shotSrc = (id, small = false) =>
  `/screenshots/${id}${small ? "-sm" : ""}.webp`;

export const SearchIcon = Search;
