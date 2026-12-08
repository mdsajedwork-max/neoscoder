export interface FeatureItem {
  name: string;
  description: string;
}

export interface FeatureGroup {
  title: string;
  items: FeatureItem[];
}

export interface SoftwareProductItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string; // transparent image
  bgImage: string; // image with bg
  price?: string;
  tag?: string;
  keyHighlights?: string[];
  specs?: { label: string; value: string }[];
  featureGroups?: FeatureGroup[];
}

export const softwareData = {
  hero: {
    title: "ENTERPRISE SOFTWARE SUITE",
    description:
      "Engineered for scalable performance, seamless API integrations, and robust real-time operations across retail, logistics, HR, and custom enterprise ecosystems.",
    image: "/software_transparent/MABI.png",
    bgImage: "/software_with_bg/MABI.png",
  },
  products: [
    {
      id: "mabi",
      title: "MABI — Market Audit & Business Intelligence",
      category: "Market Audit & Business Intelligence",
      description:
        "MABI is a full-stack field audit and business intelligence platform that connects HQ management with the field force in real time. It replaces paper-based market audits with a web dashboard for management and a tablet app for auditors, giving businesses live visibility into outlet coverage, product presence, and regional performance — with an offline-first design that keeps working even without signal in the field.",
      image: "/software_transparent/MABI.png",
      bgImage: "/software_with_bg/MABI.png",
      price: "Enterprise Solution",
      tag: "Flagship",
      keyHighlights: [
        "Platform: Web (Management) + Tablet App (Field Force)",
        "Architecture: Offline-first — works with zero signal, auto-syncs on reconnect",
        "13 Web Platform features, 11 Tablet App features, 1 managed hardware component",
        "Real-time dashboards, GPS-verified presence, and geo-tagged outlet registration",
        "Role-based access, permission management, and full audit logs",
        "Live since 26 April 2026 — 37 auditors trained, nationwide deployment across Bangladesh",
      ],
      specs: [
        {
          label: "Platform",
          value: "Web (Management) • Tablet App (Field Force) • Offline-First Architecture",
        },
        {
          label: "Deployment",
          value: "Live since 26 April 2026 • 37 Auditors trained • Nationwide deployment across Bangladesh",
        },
      ],
      featureGroups: [
        {
          title: "Web Platform Features",
          items: [
            {
              name: "Dashboard & Analytics",
              description: "Real-time KPI cards, trend charts, and regional performance overview.",
            },
            {
              name: "Role Permission & User Management",
              description: "Assign access levels and manage user accounts from one admin panel.",
            },
            {
              name: "Auditor Mapping",
              description: "Assign auditors to specific outlets, territories, and regions.",
            },
            {
              name: "Product Master",
              description: "Centralized catalogue management: SKU configuration, category setup, product hierarchy.",
            },
            {
              name: "Tour Plan Management",
              description: "Plan, approve, and monitor field visit schedules with route optimization.",
            },
            {
              name: "Presence Report",
              description: "Track auditor attendance and field activity with GPS-backed verification.",
            },
            {
              name: "Display Report",
              description: "Monitor product display compliance and shelf visibility across outlets.",
            },
            {
              name: "Region-wise Report",
              description: "Break down performance by region, territory, or area, filterable and exportable.",
            },
            {
              name: "Summary Report",
              description: "Consolidated cross-module executive report with dashboard export.",
            },
            {
              name: "Outlet Registration (Geo-tagging)",
              description: "Register new outlets with GPS coordinates, photos, and location validation.",
            },
            {
              name: "Questionnaire Builder",
              description: "Create dynamic surveys and push them to auditors' tablets on demand.",
            },
            {
              name: "Demarcation Mapping",
              description: "Configure territory and boundary rules for clean, non-overlapping coverage.",
            },
            {
              name: "Settings & Security",
              description: "System-wide configurations: password policy, session management, full audit logs.",
            },
          ],
        },
        {
          title: "Tablet App Features",
          items: [
            {
              name: "Role-Based Authentication",
              description: "Email/password login with role-specific access.",
            },
            {
              name: "Dashboard Overview",
              description: "6 live KPI tiles (Total Outlets, Targeted Survey, visit stats) updated in real time.",
            },
            {
              name: "User Journey / Tour Plan",
              description: "View and manage assigned tour plans with visit scheduling and approval workflow.",
            },
            {
              name: "Create New Tour",
              description: "Build next-day tours via Line → State → Region → Area → Territory → Point flow.",
            },
            {
              name: "Today's Tour / View Tour",
              description: "View the day's outlets, select shops, and start the tour in one tap.",
            },
            {
              name: "Outlet Registration & Geo-tagging",
              description: "Register new shops on the spot with GPS, photo capture, and login notes.",
            },
            {
              name: "Outlet List",
              description: "Searchable list of assigned outlets with address, section, and route details.",
            },
            {
              name: "Product Presence Audit",
              description: "Log product presence and display compliance per category, with photo preview.",
            },
            {
              name: "Questionnaire (Yes/No + MCQ)",
              description: "Answer damaged/short-dated/fault/trade offer questions in structured format.",
            },
            {
              name: "Tour List (History)",
              description: "Full historical log of completed tours, filterable and reviewable.",
            },
            {
              name: "Offline Sync (Mandatory Daily)",
              description: "Works without internet; data queues locally and auto-syncs at logout.",
            },
          ],
        },
        {
          title: "Hardware Component",
          items: [
            {
              name: "Intune-Configured Tablet Device",
              description: "Company-provisioned, MDM-enrolled tablet pre-loaded with MABI, SIM-enabled, fully managed.",
            },
          ],
        },
      ],
    },
    {
      id: "hris",
      title: "NEOS HRIS — Human Resource Information System",
      category: "Human Resource Information System",
      description:
        "NEOS HRIS is a comprehensive, Bangladesh-first HRIS built by NeosCoder that automates the entire employee lifecycle — from organisation setup and recruitment through attendance, leave, payroll, performance, and final exit settlement — across 17 integrated modules. Unlike generic global HRIS platforms, it's engineered from the ground up for Bangladesh Labour Act 2006, NBR tax slabs, and PF Trust compliance, with bilingual (English/Bangla) document generation and a mobile-first ESS/MSS app for employees and managers.",
      image: "/software_transparent/HRIS.png",
      bgImage: "/software_with_bg/HRIS.png",
      price: "Enterprise Suite",
      tag: "17 Modules",
      keyHighlights: [
        "17 modules covering the full Hire-to-Retire employee lifecycle",
        "45+ salary heads with Bangladesh-native payroll engine (Corporate vs Factory OT rules)",
        "Provident Fund Trust integration with 7 PF decision tables and Oracle ERP sync",
        "Multi-concern single platform — one deployment across all Akij Venture Group entities",
        "Bilingual (English/Bangla) appointment letters, payslips, and PIF forms",
        "Mobile ESS + MSS app for on-the-go leave, attendance, payslips, and approvals",
        "Biometric attendance integration and configurable multi-level workflow engine",
        "RBAC, AES-256 encryption, and immutable audit trail across all modules",
      ],
      specs: [
        {
          label: "Platform",
          value: "Web (Admin/HR) • Mobile App — ESS (Employee Self-Service) + MSS (Manager Self-Service)",
        },
        {
          label: "Coverage",
          value: "17 Modules • 45+ Salary Heads • 6 Employee Categories • Multi-Concern (single platform across all Akij entities)",
        },
        {
          label: "Integrations",
          value: "Oracle ERP (GL posting, PF company code sync) • Biometric devices (real-time attendance)",
        },
        {
          label: "Compliance",
          value: "Bangladesh Labour Act 2006 • NBR tax slabs • PF Trust rules (Companies Act 1994)",
        },
      ],
      featureGroups: [
        {
          title: "Foundation Modules",
          items: [
            {
              name: "Core HR & Masterdata",
              description: "Employee master record: personal info, NID, bank, department, designation, grade, reporting line, document repository.",
            },
            {
              name: "Organisation Setup",
              description: "Company structure, concerns, departments, designations, grades, cost centres, geo/location hierarchy.",
            },
            {
              name: "Workflow Engine",
              description: "Configurable multi-level approval chains with SLA timers, escalation, and HR override.",
            },
            {
              name: "Audit & Security",
              description: "RBAC, AES-256 encryption, session management, immutable audit trail for every action.",
            },
          ],
        },
        {
          title: "Hire Modules",
          items: [
            {
              name: "Recruitment",
              description: "Manpower requisition → vacancy → candidate pipeline → interview scoring → offer → employee conversion (15-stage workflow).",
            },
            {
              name: "Manpower Position Register",
              description: "Organogram-linked headcount with Filled/Vacant/Under-Recruitment status, no-overfill rules, auto-MRF.",
            },
          ],
        },
        {
          title: "Manage Modules",
          items: [
            {
              name: "Attendance Management",
              description: "Biometric integration, shift management, roster, late/early tracking, web-attendance, OT calculation (Corporate vs Factory).",
            },
            {
              name: "Leave Management",
              description: "20+ leave types, policy engine, balance tracking, carry-forward, encashment, LWP deduction.",
            },
            {
              name: "Salary Structure Builder",
              description: "45+ salary heads (earnings + deductions), employee category rules, allowance/benefit assignment, OT formulas.",
            },
            {
              name: "Punishment / Deduction",
              description: "Auto-calculated late, absent, and leave-violation deductions with Corporate vs Factory rules.",
            },
            {
              name: "Allowance Module",
              description: "Default and individual allowances, TA/DA, night/hazard benefits, driver/mobile/fuel/city allowances.",
            },
          ],
        },
        {
          title: "Pay Modules",
          items: [
            {
              name: "Payroll Engine",
              description: "Master orchestrator: pulls attendance, leave, OT, allowances, punishments, loans, PF, tax → computes net salary → cash/bank split → payslip.",
            },
            {
              name: "Tax & Statutory",
              description: "Bangladesh NBR slab-based annual projection/12, auto-deduction, Tax Card, annual certificate, compliance reports.",
            },
            {
              name: "Provident Fund",
              description: "Employee + employer contribution, 7 PF decision tables, PF loan with EMI, Oracle ERP sync, final settlement computation.",
            },
            {
              name: "Loan Management",
              description: "4 loan types (General, Hajj, Home, Car/Motorcycle), EMI scheduling, approval workflow, auto-deduction, exit recovery.",
            },
          ],
        },
        {
          title: "Grow Modules",
          items: [
            {
              name: "Performance (PMS)",
              description: "Annual/half-yearly/quarterly cycles, KPI/KRA framework, self-assessment, manager evaluation, calibration, PIP management.",
            },
            {
              name: "Learning (LMS)",
              description: "Course creation, enrollment, attendance, assessment, certification tracking.",
            },
            {
              name: "TA/DA Module",
              description: "Travel and daily allowance claims, policy-based limits, multi-level approval, reimbursement tracking.",
            },
          ],
        },
        {
          title: "Self-Service Modules",
          items: [
            {
              name: "Employee Self-Service (ESS)",
              description: "Dashboard, payslip view/download, leave application, attendance view, tax certificate, PF statement, PMS history.",
            },
            {
              name: "Manager Self-Service (MSS)",
              description: "Approval queue, team analytics (headcount, attendance %, leave utilisation, performance), PMS reviews.",
            },
          ],
        },
        {
          title: "Exit Module",
          items: [
            {
              name: "Exit & Final Settlement",
              description: "Resignation → notice period → multi-dept clearance (Admin/Finance/IT) → salary hold → leave encashment + PF + loan recovery → closure.",
            },
          ],
        },
      ],
    },
    {
      id: "v-card",
      title: "NEOS vCard — NFC-Enabled Digital vCard",
      category: "NFC-Enabled Digital vCard",
      description:
        "NEOS vCard is an NFC-enabled digital contact card — a smart card or key ring with a tiny chip inside. Held near any modern phone, it instantly shares a full profile: name, role, phone, email, social and company links. There's nothing to type, nothing to install, and no paper to run out of — just a clean, professional first impression every time, backed by a database that can hold far more than a regular contact card, from university project history to full professional career details.",
      image: "/software_transparent/V card.png",
      bgImage: "/software_with_bg/v-card.png",
      price: "Digital Contact Card",
      tag: "NFC Smart Card",
      keyHighlights: [
        "NFC-enabled tap-to-share — no app required for the receiver",
        "One profile update instantly refreshes every card already shared",
        "Built-in ATS-proof resume builder, website builder, and email signature generator",
        "Uploadable virtual meeting background carrying the user's credentials",
        "Admin dashboard with analytics for headcount and candidate shortlisting",
        "Eco-friendly — one reusable card replaces stacks of printed paper",
        "Target groups: socially affluent class, students, corporate professionals",
      ],
      specs: [
        {
          label: "Platform",
          value: "NFC Physical Card / Key Ring + Digital Profile",
        },
        {
          label: "Pricing",
          value: "NFC Tag Enablement – ৳50 • NFC Key Ring – ৳150 • Complete Bundle (Tag + Key Ring) – ৳180, + annual digital vCard subscription. Launch offer: 4th–6th customers get 1 year subscription free.",
        },
      ],
      featureGroups: [
        {
          title: "Core Features",
          items: [
            {
              name: "NFC Enabled",
              description: "Tap-to-share via a smart chip embedded in the card or key ring.",
            },
            {
              name: "Contact Sharing",
              description: "Full profile (name, role, phone, email, social, company links) appears instantly on tap.",
            },
            {
              name: "ATS-Proof Resume Builder",
              description: "Build resumes formatted to pass Applicant Tracking Systems.",
            },
            {
              name: "Website Builder",
              description: "Create a personal or professional website linked to the vCard profile.",
            },
            {
              name: "Email Signature",
              description: "Generate a branded email signature synced with the vCard profile.",
            },
            {
              name: "Virtual Meeting Background",
              description: "Uploadable branded background carrying the user's credentials for video calls.",
            },
          ],
        },
        {
          title: "Smarter Than a Paper Card",
          items: [
            {
              name: "No App for Receiver",
              description: "The recipient just taps their phone; the card opens instantly, no install needed.",
            },
            {
              name: "Always Up to Date",
              description: "Update a number once and every card already shared reflects the change.",
            },
            {
              name: "Professional & Branded",
              description: "One tap carries role, links, and profile in a single sleek card.",
            },
            {
              name: "Eco-Friendly",
              description: "One reusable card replaces stacks of printed paper cards.",
            },
          ],
        },
        {
          title: "Admin & Analytics",
          items: [
            {
              name: "Admin Dashboard",
              description: "View analytics and headcount data to shortlist candidates and identify the right resources.",
            },
          ],
        },
        {
          title: "Competitive Differentiators",
          items: [
            {
              name: "Enriched Contact Profiles",
              description: "Company size, industry, revenue, and the prospect's role and decision-making authority.",
            },
            {
              name: "Company Intelligence",
              description: "Recent company news, mutual connections, and engagement history.",
            },
            {
              name: "Customizable Landing Pages",
              description: "Personalized profile landing page per user.",
            },
            {
              name: "Job Platform Login",
              description: "Log in with vCard on external job and professional platforms.",
            },
            {
              name: "Full Footprint Archive",
              description: "Complete history from university to employment in one profile.",
            },
            {
              name: "ERP/CRM Integration",
              description: "Integrates with platforms such as HubSpot and Salesforce.",
            },
          ],
        },
      ],
    },
    {
      id: "hajjeasy",
      title: "HajjEasy — Hajj Simplified Application",
      category: "Hajj Simplified Application",
      description:
        "HajjEasy is a dedicated mobile application built to assist Muslims throughout their Hajj and Umrah journey, combining real-time location-based Islamic services with step-by-step pilgrimage guidance and core religious resources — all in one app for a seamless spiritual experience.",
      image: "/software_transparent/Hajj_Easy_.png",
      bgImage: "/software_with_bg/Hajj_Easy_.png",
      price: "Mobile Application",
      tag: "Mobile App",
      keyHighlights: [
        "Real-time GPS-based location detection for Islamic services",
        "Live prayer time system on the Home Screen, based on user location",
        "Complete step-by-step Hajj and Umrah guides",
        "Location-based Qurbani site and procedure guidance",
        "Full digital Holy Qur'an and the complete Six Kalimas with translations",
      ],
      specs: [
        {
          label: "Platform",
          value: "Mobile Application",
        },
        {
          label: "Version",
          value: "V1.0.0",
        },
      ],
      featureGroups: [
        {
          title: "Core Services",
          items: [
            {
              name: "User Location Detection",
              description: "Real-time GPS positioning for location-based Islamic services.",
            },
            {
              name: "Temperature Display",
              description: "Live weather information integrated with the application interface.",
            },
            {
              name: "Prayer Time System",
              description: "Accurate prayer schedules displayed on the Home Screen based on user location.",
            },
          ],
        },
        {
          title: "Pilgrimage Support",
          items: [
            {
              name: "Umrah Guide",
              description: "Step-by-step instructions covering complete Umrah procedures and rituals.",
            },
            {
              name: "Hajj Guide",
              description: "Comprehensive guidance system for Hajj pilgrimage with detailed procedures.",
            },
            {
              name: "Hajj Information",
              description: "General information section covering Hajj significance and requirements.",
            },
          ],
        },
        {
          title: "Religious Resources",
          items: [
            {
              name: "Qurbani",
              description: "Location-based system providing designated Qurbani sites and procedural guidance.",
            },
            {
              name: "Kalimas Collection",
              description: "Complete set of Six Kalimas with meanings and translations.",
            },
            {
              name: "Al-Quran Access",
              description: "Full digital Holy Quran for reading and spiritual reference.",
            },
          ],
        },
      ],
    },
    {
      id: "rtm",
      title: "RTM — Sales Force Automation (SFA) Platform",
      category: "Sales Force Automation (SFA) Platform",
      description:
        "RTM is a Sales Force Automation platform built to run the full commercial field sales operation of a multi-Business-Unit / Sub-Business-Unit organization, from outlet registration through order-taking, delivery, stock, damage settlement, and trade spend. It is used daily by Sales Officers up through Territory/Area/Regional/Sales Managers and the Head of Sales, plus distributors and HO administrative teams, and is designed to operate fully offline in the field with automatic bidirectional sync to the server and to Oracle ERP for product, pricing, shipment, employee, and finance data. Beyond core order-to-cash operations, it governs physical trade assets (coolers, outdoor signage, POSM), HR/attendance/leave policy, a gamified coin and incentive economy, and trade marketing programs, all layered with AI-assisted recommendations and configurable business rules. The specification explicitly targets a minimum 10-year operational lifespan, so scalability and configurability are treated as core requirements rather than later add-ons.",
      image: "/software_transparent/RTM.png",
      bgImage: "/software_with_bg/RTM.png",
      price: "Enterprise SFA Platform",
      tag: "AI SFA",
      keyHighlights: [
        "AI-assisted selling and monitoring — order-quantity suggestions, route optimization, image-recognition-based shelf/cooler share-of-shelf scoring, anomaly/fraud detection, outlet classification, and predictive sales",
        "Offline-first field app — pre-order, delivery, and attendance work with no connectivity and sync automatically when restored",
        "End-to-end digital damage settlement — a nine-step workflow from outlet claim through factory QC, audit approval, and F&A payout",
        "Configurable beat-cycle route scheduling — an N-day repeating cycle (7–28+ days) supporting mixed visit frequencies within the same section",
        "Dual-currency gamification — a seven-type employee coin/reward wallet plus a separate outlet-facing coin programme with its own retailer redemption portal",
        "Live, drillable role-based dashboards — real-time SO-to-HoS command centers with dual Common vs. Operational Geography reporting views",
        "Deep ERP and asset integration — real-time Oracle sync for products, pricing, shipments, and HR data, alongside full lifecycle management of coolers, outdoor signage, and POSM",
      ],
      specs: [
        {
          label: "Platform",
          value: "Mobile (Field, Offline-First) + Web (Admin/HO)",
        },
        {
          label: "Integration",
          value: "Oracle ERP (bidirectional REST API sync)",
        },
        {
          label: "Target Lifespan",
          value: "Minimum 10 years",
        },
      ],
      featureGroups: [
        {
          title: "Master Data & Outlet Setup",
          items: [
            {
              name: "Master Data Management (MDM) Module",
              description: "Central, immutable audit log governing all structural changes to employees, customers, outlets, routes/geography, stock transfers, assets, products, and user access.",
            },
            {
              name: "Outlet Registration Module",
              description: "Geo-enforced outlet onboarding with a three-tier category system (registered/system-scored/override) and a dynamic Star Outlet performance designation, driven by a monthly automated purchase-history scoring engine.",
            },
          ],
        },
        {
          title: "Field Sales Execution",
          items: [
            {
              name: "Pre-Order Module",
              description: "Beat-cycle-scheduled order-taking with journey intelligence briefings, AI order suggestions, mandatory outlet-call checklists, and SKU-level quantity restrictions by outlet category.",
            },
            {
              name: "Load Summary Module",
              description: "Converts confirmed memos into vehicle-assigned, trip-split delivery loads per route and distribution point.",
            },
            {
              name: "Delivery Module",
              description: "Stock-bound outlet delivery supporting single/bulk modes, partial and pending carry-forwards, ready sales, house sales, and a returned-stock pool.",
            },
            {
              name: "Lead Generation Module",
              description: "Captures prospective outlets and distributors in the field and runs each through a cross-SBU pipeline from identification to conversion, with AI lead scoring.",
            },
          ],
        },
        {
          title: "Stock, Damage & Distributor Finance",
          items: [
            {
              name: "Stock Management Module",
              description: "Company-controlled, per-distributor stock ledger tracking shipments, deliveries, damage deductions, and a terrain-based distributor recarrying commission.",
            },
            {
              name: "Damage Settlement Module",
              description: "Digital claim lifecycle from outlet collection through factory QC, audit approval, and financial payout.",
            },
            {
              name: "Primary Order Module",
              description: "Lets distributors view live ERP-synced credit/balance positions and place primary orders against the company directly inside the platform.",
            },
            {
              name: "Distributor Investment Tracking Module",
              description: "Aggregates a distributor's stock, damage, and claim exposure into a single investment figure and alerts management when it declines.",
            },
          ],
        },
        {
          title: "Targets, Attendance & HR",
          items: [
            {
              name: "Target Module",
              description: "Uploads and rolls up volume/value and outlet-category targets through the geography hierarchy, calculated against actual beat-cycle visit frequency.",
            },
            {
              name: "Attendance, Leave & HR Module",
              description: "Geo-bound multi-punch attendance, ERP-synced leave balances, and mandatory monthly tour plans for multi-point supervisors.",
            },
            {
              name: "Leave, Holiday, Movement & Attendance Policy Implementation",
              description: "Encodes the company's formal HR policy (leave types/entitlements, holiday calendar, movement rules, late-arrival penalties) into system logic.",
            },
          ],
        },
        {
          title: "Rewards, Trade Marketing & Physical Assets",
          items: [
            {
              name: "Employee Reward & Coin System",
              description: "A seven-type coin economy (attendance, achievement, performance, report, tour plan, break, gift) with upward flow to supervisors and app-based redemption.",
            },
            {
              name: "Incentive Programme & Tracking Module",
              description: "Admin-defined, time-bound monetary incentive campaigns with live progress widgets and slab-based payout calculation.",
            },
            {
              name: "Trade Marketing Module",
              description: "Configures and auto-applies promotional programs (discounts, free goods, combos, QPS, loyalty, coupons, competitions, display) at pre-order time, plus an outlet-facing coin programme.",
            },
            {
              name: "Cooler Asset Management Module",
              description: "Manages the full cooler lifecycle (requisition, installation, pull-out, maintenance, billing) with sales impact tracking.",
            },
            {
              name: "Outdoor Asset Management Module",
              description: "Registers and monitors outdoor signage assets with monthly active-light-based billing.",
            },
            {
              name: "POSM Distribution Tracking Module",
              description: "Tracks point-of-sale material through a photo-confirmed cascade from Brand Team down to final outlet placement.",
            },
          ],
        },
        {
          title: "Intelligence, Dashboards & Reporting",
          items: [
            {
              name: "AI & Intelligent Features",
              description: "Image recognition for share-of-shelf, order recommendation, route optimization, fraud/anomaly detection, outlet classification, predictive sales, and auto beat planning.",
            },
            {
              name: "Mandatory Reports & Advanced Analytics Suite",
              description: "A day-1 report library plus advanced analytics covering sales growth, route efficiency, trade ROI, outlet growth, distributor ROI, and coverage heat maps.",
            },
            {
              name: "Interactive Role-Based Dashboard",
              description: "Live, drillable command-center views tailored to each role from SO to Head of Sales.",
            },
            {
              name: "Field Observation Module (Comment Box)",
              description: "A digital replacement for the paper visit notebook, logging observations visible to all relevant users.",
            },
          ],
        },
        {
          title: "Integration, Notifications & Collaboration",
          items: [
            {
              name: "ERP & External Integration",
              description: "Bidirectional REST API sync with Oracle ERP for product, pricing, shipment, employee, and leave data.",
            },
            {
              name: "System Synchronization",
              description: "Bidirectional offline/online sync framework for all core modules with defined conflict-resolution rules.",
            },
            {
              name: "Notification Management Module",
              description: "Configurable in-app, SMS, WhatsApp, and email alerting covering field activity, performance, and approval workflows, plus a retailer order hotline.",
            },
            {
              name: "Support Ticket Module",
              description: "In-app/web ticketing so any user can log and track issues with the support team.",
            },
            {
              name: "Document Upload Module",
              description: "Centralized storage for attaching supporting documents (PDFs, Word files, images) to records such as distributor claims.",
            },
            {
              name: "Meeting Scheduling Module",
              description: "Formal meeting scheduling with agendas, attendee tracking, and locked meeting notes.",
            },
            {
              name: "Language, Interface & Printing Requirements",
              description: "Full Bangla/English dual-language UI, search, and memo/invoice printing support.",
            },
            {
              name: "Non-Functional Requirements",
              description: "Baseline platform commitments: offline-first mobile + web, 10-year scalability, Oracle integration, geo-enforcement thresholds, role-based security, and full audit logging.",
            },
          ],
        },
        {
          title: "Future Enhancements — Roadmap, Not Yet Built",
          items: [
            {
              name: "Geo-Fence Outlet Boundary Mapping",
              description: "Replace point-location outlets with polygon geo-fences for more accurate coverage analysis.",
            },
            {
              name: "Digital Signature on Memo & Delivery",
              description: "Add OTP/signature confirmation at delivery to reduce disputes.",
            },
            {
              name: "Outlet Scoring & Tiering Engine",
              description: "Fully automate monthly outlet category upgrades/downgrades.",
            },
            {
              name: "Secondary Sales vs. Primary Sales Reconciliation",
              description: "A dashboard comparing company shipments to outlet-level sales to surface stock diversion.",
            },
            {
              name: "Competitor Activity Capture",
              description: "A lightweight competitor pricing/presence log at pre-order.",
            },
            {
              name: "Configurable Approval Workflow Engine",
              description: "Replace hardcoded approval chains with an admin-configurable workflow builder.",
            },
            {
              name: "SO Performance Heatmap",
              description: "A geographic overlay of SO coverage density, strike rate, and order value.",
            },
            {
              name: "Shelf Visibility Score",
              description: "Extend AI image recognition into a broader planogram/cleanliness compliance score.",
            },
            {
              name: "Distributor Self-Service Portal",
              description: "View-only distributor web access to shipments, stock, and outstanding memos.",
            },
            {
              name: "API-First Architecture",
              description: "Formal, documented REST endpoints across all modules for future third-party integration.",
            },
          ],
        },
      ],
    },
    {
      id: "metro-mart-online",
      title: "Metro Mart Online — E-Commerce & Platform",
      category: "E-Commerce & Platform",
      description:
        "Metro Mart Online is the hyperlocal e-commerce and home delivery platform for Metro Mart retail outlets. Customers order online and their order is picked, packed, and delivered from the nearest Metro Mart branch — kept accurate because the platform reads products, branches, and live stock directly from the same Store Sales POS system that runs the physical stores. It's built on four connected layers: CMS (storefront content and presentation), Store Sales POS (the product/branch/stock source of truth), the MM Online Admin Panel (the operations command center), and the MM Online Customer App (native Android/iOS ordering).",
      image: "/software_transparent/Store Sales.png",
      bgImage: "/software_with_bg/store_sales.png",
      price: "E-Commerce Solution",
      tag: "Hyperlocal POS Sync",
      keyHighlights: [
        "Hyperlocal fulfillment — orders route automatically to the nearest branch that can serve the delivery address",
        "Digital shelf mirrors the physical shelf — product catalog, pricing, and live stock read directly from Store Sales POS",
        "Native Android/iOS app with OTP-only registration/login, real-time order tracking, and reorder in one tap",
        "Built-in membership program — points earned and redeemed at checkout, no separate card or portal",
        "Multiple payment methods: bKash, Nagad, credit/debit card, and cash on delivery",
        "Admin Panel operations command center — order management, delivery assignment, and cross-system reporting",
        "Content updates (banners, categories) in CMS reflect on the storefront instantly, with no developer involvement",
      ],
      specs: [
        {
          label: "Platform",
          value: "Web Storefront (Customer) • Customer App (Android/iOS) • Admin Panel (Web)",
        },
        {
          label: "Connected Systems",
          value: "CMS (Content & Presentation) • Store Sales POS (Products, Branches & Stock)",
        },
        {
          label: "Deployment",
          value: "Multi-branch, geo-demarcated, home-delivery operations across Bangladesh",
        },
      ],
      featureGroups: [
        {
          title: "CMS Integration — Content & Storefront",
          items: [
            {
              name: "Banner Management",
              description: "Marketing creates, schedules, and rotates homepage/category banners in CMS; the storefront reflects updates immediately.",
            },
            {
              name: "Product Creation & Image Management",
              description: "Product images are sourced and managed in CMS and mapped to Store Sales SKUs, displayed consistently across catalog, cart, and order detail screens.",
            },
            {
              name: "Product Category Management",
              description: "CMS defines the top-level category structure customers browse from the storefront homepage or app navigation.",
            },
            {
              name: "Product Sub-category Management",
              description: "CMS configures the nested sub-category hierarchy beneath each category for faster browse drill-down.",
            },
          ],
        },
        {
          title: "Store Sales Integration — Products, Branches & Stock",
          items: [
            {
              name: "Product Catalog Sync from Store Sales",
              description: "MM Online reads product SKU, name, description, unit, and pricing directly from Store Sales; changes there reflect automatically online.",
            },
            {
              name: "Branch List & Geo-Demarcation",
              description: "Reads the full branch list to define delivery zones, matching each delivery address to the branch that can serve it.",
            },
            {
              name: "Live Branch-level Stock Visibility",
              description: "Shows only products currently in stock at the customer's assigned branch, preventing orders for unavailable items.",
            },
            {
              name: "Retail Outlet Product Alignment",
              description: "Keeps the online catalog deliberately aligned with what physical outlets carry, since both draw from the same source.",
            },
          ],
        },
        {
          title: "Admin Panel — Operations Command Center",
          items: [
            {
              name: "Order Management Dashboard",
              description: "Centralized real-time view of all orders across branches and delivery zones, from placement through delivery.",
            },
            {
              name: "Delivery Man Assignment & Management",
              description: "Assigns delivery personnel to orders and tracks availability, area, and delivery history centrally.",
            },
            {
              name: "Membership Module & Rules Configuration",
              description: "Configures eligibility thresholds, point earn rates, redemption values, tier structures, and expiry rules.",
            },
            {
              name: "Sales Reporting",
              description: "Reports on completed orders, revenue by branch/category, average order value, and period-over-period comparisons.",
            },
            {
              name: "Delivery Performance Reporting",
              description: "Reports on delivery success rates, average delivery time, failed/returned deliveries, and branch fulfillment ratios.",
            },
            {
              name: "Business & Operational Reports",
              description: "Covers membership growth, order frequency, product return rates, and branch-level volume trends.",
            },
            {
              name: "Customer Account Management",
              description: "View, search, and manage customer accounts, order history, membership status, and resolve issues directly.",
            },
            {
              name: "Product & Offer Override Controls",
              description: "Controlled local overrides for product visibility, branch exceptions, or flash promotions, fully logged for accountability.",
            },
          ],
        },
        {
          title: "Customer App — Mobile Ordering Experience",
          items: [
            {
              name: "Customer Registration & Onboarding",
              description: "OTP-based registration and login by phone number, name, and delivery address — no password management.",
            },
            {
              name: "Product Browse & Search",
              description: "Browse by CMS-defined category/sub-category or search by name, with filters, sort, and branch-based stock visibility.",
            },
            {
              name: "Cart Management & Order Placement",
              description: "Build and review a cart, confirm delivery address and payment method, and place the order with immediate confirmation.",
            },
            {
              name: "Membership Enrolment & Points Management",
              description: "Enroll in the membership program, earn points per order, and redeem at checkout, all within the app.",
            },
            {
              name: "Real-time Order Tracking",
              description: "Track order progress (confirmed, picking, out for delivery, delivered) with push notifications at each stage.",
            },
            {
              name: "Multiple Payment Methods",
              description: "Pay via bKash, Nagad, credit/debit card, or cash on delivery, selectable before order confirmation.",
            },
            {
              name: "Order History & Reorder",
              description: "View full order history and reorder any past order with a single tap.",
            },
            {
              name: "Push Notifications & Offers",
              description: "Targeted notifications for order status, membership milestones, promotions, and new arrivals, campaign-driven from the Admin Panel.",
            },
          ],
        },
      ],
    },
    {
      id: "payflow",
      title: "Payflow — Cash Salary Disbursement System",
      category: "Payroll & Financial Systems",
      description:
        "Payflow is a cash salary disbursement system built for businesses that pay employees in cash. It digitizes salary, bonus, overtime, and TA/DA payouts from upload to disbursement, replacing manual verification with automated validation and biometric identity checks — so money reaches the right person, on time, with a full audit trail.",
      image: "/software_transparent/Payflow.png",
      bgImage: "/software_with_bg/Payflow.png",
      price: "Enterprise Solution",
      tag: "Biometric Salary",
      keyHighlights: [
        "Product Type: Cash Salary Disbursement System (software)",
        "Model: Payflow Core",
        "Identity Verification: Face-scan terminal",
        "Data Handling: Secure individual or bulk upload",
        "Reporting: Real-time payable vs. disbursed tracking",
        "Deployment: Factory floor terminal + HR/Accounts web upload",
        "Speed: Cuts factory payout duration significantly compared to manual processes.",
        "Accuracy: Automated validation prevents mismatches from similar employee names.",
        "Control: Face-scan terminal locks disbursement to the verified employee's identity.",
        "Audit Ready: Full transparency into payable, disbursed, and remaining values in real time.",
      ],
      specs: [
        { label: "Product Type", value: "Cash Salary Disbursement System (software)" },
        { label: "Model", value: "Payflow Core" },
        { label: "Identity Verification", value: "Face-scan terminal" },
        { label: "Data Handling", value: "Secure individual or bulk upload" },
        { label: "Reporting", value: "Real-time payable vs. disbursed tracking" },
        { label: "Deployment", value: "Factory floor terminal + HR/Accounts web upload" },
      ],
      featureGroups: [
        {
          title: "Key Features",
          items: [
            {
              name: "Speed",
              description: "Cuts factory payout duration significantly compared to manual processes.",
            },
            {
              name: "Accuracy",
              description: "Automated validation prevents mismatches from similar employee names.",
            },
            {
              name: "Control",
              description: "Face-scan terminal locks disbursement to the verified employee's identity.",
            },
            {
              name: "Audit Ready",
              description: "Full transparency into payable, disbursed, and remaining values in real time.",
            },
          ],
        },
        {
          title: "How It Works",
          items: [
            {
              name: "1. HR Upload",
              description: "Factory HR uploads casual employee master data individually or in bulk, securely.",
            },
            {
              name: "2. Accounts Upload",
              description: "Accounts team uploads monthly salary, bonus, overtime, and allowance records.",
            },
            {
              name: "3. System Validation",
              description: "Payflow automatically aligns employee identity, amounts, month, department, and station.",
            },
            {
              name: "4. Face Scan",
              description: "The employee scans their face at a dedicated terminal for instant biometric identification.",
            },
            {
              name: "5. Cash Delivery",
              description: "The authorized terminal operator disburses the exact validated payable amount.",
            },
            {
              name: "6. Real-Time Audit",
              description: "The system logs the transaction and updates payable vs. disbursed reports instantly.",
            },
          ],
        },
      ],
    },
    {
      id: "dawaii",
      title: "DAWAII — Pharmacy Management & POS Platform",
      category: "Healthcare & Retail POS",
      description:
        "DAWAII is a smart pharmacy management and POS platform built to digitize pharmacy operations from procurement to prescription billing. It brings Pharmacy ERP, Inventory Management, Warehouse Operations, Membership Management, and Point of Sale into a single ecosystem, so pharmacies can bill faster, track every batch, catch expiries before they become losses, and manage multiple outlets from one centralized dashboard — all while staying audit-ready.",
      image: "/software_transparent/Dawai pos.png",
      bgImage: "/software_with_bg/Dawai-pos.png",
      price: "Enterprise POS",
      tag: "Pharmacy ERP",
      keyHighlights: [
        "Product Type: Pharmacy Management & POS System (software)",
        "Category: Retail Pharmacy Management Solution | Pharmacy ERP | Point of Sale",
        "Deployment: Multi-branch, centralized dashboard",
        "Access Control: Role-based user permissions with audit trail",
        "Inventory Tracking: Batch-wise, with expiry monitoring & alerts",
        "Ideal For: Retail pharmacy chains, independent pharmacies, hospital pharmacies, medical stores, pharmacy distributors",
      ],
      specs: [
        { label: "Product Type", value: "Pharmacy Management & POS System (software)" },
        { label: "Category", value: "Retail Pharmacy Management Solution | Pharmacy ERP | Point of Sale" },
        { label: "Deployment", value: "Multi-branch, centralized dashboard" },
        { label: "Access Control", value: "Role-based user permissions with audit trail" },
        { label: "Inventory Tracking", value: "Batch-wise, with expiry monitoring & alerts" },
        { label: "Ideal For", value: "Retail pharmacy chains, independent pharmacies, hospital pharmacies, medical stores, pharmacy distributors" },
      ],
      featureGroups: [
        {
          title: "Pharmacy POS",
          items: [
            { name: "Fast Billing & Invoicing", description: "Quick billing & invoicing with barcode-based product scanning." },
            { name: "Customer Management", description: "Customer profiles, credit sales, employee sales, returns & exchanges." },
            { name: "Promotions & Vouchers", description: "Promotional offers, discounts, and vouchers." },
          ],
        },
        {
          title: "Inventory Management",
          items: [
            { name: "Batch-wise Stock Tracking", description: "Track inventory per batch with real-time stock levels." },
            { name: "Expiry Monitoring & Alerts", description: "Catch expiries early to prevent stock losses." },
            { name: "Damage & Transfers", description: "Manage damaged stock, stock transfers, warehouse & outlet controls." },
          ],
        },
        {
          title: "Procurement Management",
          items: [
            { name: "Indent & PO Management", description: "Indent management, purchase orders (PO), material receiving (MRR), and supplier management." },
          ],
        },
        {
          title: "Membership & Loyalty",
          items: [
            { name: "Customer Programs", description: "Membership enrollment, discount management, and customer retention programs." },
          ],
        },
        {
          title: "Reporting & Analytics",
          items: [
            { name: "Performance Dashboards", description: "Sales reports, inventory reports, outlet-wise performance, category analytics, and growth dashboards." },
          ],
        },
        {
          title: "Security & Governance",
          items: [
            { name: "RBAC & Audit Trail", description: "Role-based access control, user permissions, audit trail, and activity logs." },
          ],
        },
      ],
    },
    {
      id: "grab-n-go",
      title: "Grab & Go — Café & Snacks Corner Software",
      category: "Food & Beverage POS",
      description:
        "Grab & Go is NeosCoder's café, coffee, and snacks corner software, integrated with Store Sales POS. It runs the counter end to end — recipe, billing, order queue, and wastage — while product enlistment, receiving, and stock stay in Store Sales. One stock, two front ends, no reconciliation. Every drink is built from raw materials on hand, payment is taken before the order reaches the counter, and a live order queue makes sure nothing gets missed.",
      image: "/software_transparent/grab n go.png",
      bgImage: "/software_with_bg/grab-n-go.jpg",
      price: "POS & Stock Solution",
      tag: "Café & QSR POS",
      keyHighlights: [
        "Product Type: Café & Snacks Corner Software (integrated with Store Sales POS)",
        "Built-in POS: Yes — no external POS device required",
        "Stock Model: Shared with Store Sales (single stock, no reconciliation)",
        "Order Workflow: Pay-first, live order queue",
        "Wastage Tracking: Declared by raw material or recipe",
        "Vendor Stack: Software, hardware, and support from NeosCoder Limited (Akij Venture Group)",
        "Ideal For: Supermarket café/snacks corners, standalone cafés & bakeries, juice bars, kiosks, food court & QSR counters",
      ],
      specs: [
        { label: "Product Type", value: "Café & Snacks Corner Software (integrated with Store Sales POS)" },
        { label: "Built-in POS", value: "Yes — no external POS device required" },
        { label: "Stock Model", value: "Shared with Store Sales (single stock, no reconciliation)" },
        { label: "Order Workflow", value: "Pay-first, live order queue" },
        { label: "Wastage Tracking", value: "Declared by raw material or recipe" },
        { label: "Vendor Stack", value: "Software, hardware, and support from NeosCoder Limited" },
        { label: "Ideal For", value: "Supermarket café/snacks corners, standalone cafés, juice bars, kiosks, QSR counters" },
      ],
      featureGroups: [
        {
          title: "Key Features",
          items: [
            { name: "Recipe Builder", description: "Recipe builder for coffee, drinks, and snacks with automatic raw-material deduction on every sale." },
            { name: "Built-in POS", description: "Built-in POS — no external POS device required." },
            { name: "Live Order Queue", description: "Live order queue with pay-first workflow ensuring zero missed orders." },
            { name: "Wastage Declaration", description: "Wastage declaration by raw material or recipe." },
            { name: "Store Sales Integration", description: "Requisition, product receiving, and Direct Store Delivery — same as any Store Sales outlet." },
          ],
        },
      ],
    },
    {
      id: "infohub",
      title: "Info Hub — Digital Signage Platform",
      category: "Digital Signage & Display",
      description:
        "Info Hub is a cloud-based digital signage platform designed to create, schedule, and manage dynamic visual content across multiple displays from a single, centralized dashboard. It supports high-definition media playback, real-time widgets, and remote device monitoring for seamless communication in retail, corporate, and public spaces.",
      image: "/software_transparent/Infohub.png",
      bgImage: "/software_with_bg/Infohub.png",
      price: "Cloud Platform",
      tag: "Digital Signage",
      keyHighlights: [
        "Product Type: Digital Signage Platform",
        "Management: Centralized, cloud-based control across unlimited screens",
        "Content Support: Media files, playlists, and real-time app updates",
        "Security & Compliance: ISO-certified, GDPR/CCPA compliant",
        "Support: Premium Support with dedicated onboarding and priority assistance",
        "Services: Professional Services for custom integrations and enterprise-scale deployment",
        "Ideal For: Hospitals, Retail chains, corporate offices, restaurants & QSR, malls, and multi-screen environments",
      ],
      specs: [
        { label: "Product Type", value: "Digital Signage Platform" },
        { label: "Management", value: "Centralized, cloud-based control across unlimited screens" },
        { label: "Content Support", value: "Media files, playlists, and real-time app updates" },
        { label: "Security & Compliance", value: "ISO-certified, GDPR/CCPA compliant" },
        { label: "Support", value: "Premium Support with dedicated onboarding and priority assistance" },
        { label: "Services", value: "Professional Services for custom integrations and enterprise-scale deployment" },
      ],
      featureGroups: [
        {
          title: "Key Features",
          items: [
            { name: "Playlist Management", description: "Create and manage playlists with no fuss, showing the right content to the right audience." },
            { name: "Smart Scheduling", description: "Schedule content to display exactly when it will have the most impact." },
            { name: "Real-Time Content", description: "Combine media files with live app updates to keep every screen fresh and relevant." },
            { name: "Enterprise-Grade Security", description: "ISO-certified protection with full GDPR/CCPA compliance." },
            { name: "Premium Support", description: "Dedicated support, onboarding, and priority assistance for smooth enterprise operations." },
            { name: "Professional Services", description: "Custom integrations and expert guidance to help you deploy at scale, faster." },
          ],
        },
      ],
    },
    {
      id: "ride-share",
      title: "Ride Share — Fixed-Fare Ride-Hailing Platform",
      category: "Ride Hailing & Mobility",
      description:
        "Ride Share is a fixed-fare ride-hailing platform built on a fleet of directly employed, company-trained drivers. It replaces surge pricing and cancellation risk with a locked-in fare and a zero-cancellation guarantee, backed by in-cabin surveillance and biometric-grade pickup verification, so every ride is predictable, safe, and fully accounted for.",
      image: "/software_transparent/Ride sharing.png",
      bgImage: "/software_with_bg/ride_sharing.jpg",
      price: "Fleet Platform",
      tag: "Fixed-Fare Mobility",
      keyHighlights: [
        "Predictable Fares: The price shown before booking is fixed and never changes for traffic, weather, or demand.",
        "Zero Cancellations: Once a driver is assigned, the platform does not permit the driver to cancel; a confirmed ride is a delivered ride.",
        "Verified Safety: Continuous cabin surveillance, masked calling, and dedicated protocols protect female and child passengers.",
        "Biometric-Grade Verification: 4-digit passenger PIN required before trip start.",
        "Safety Hardware: Continuous in-cabin security cameras with SOS-triggered cloud upload.",
        "Fleet Intelligence: Battery Management System monitors vehicle energy in real time and flags predictive maintenance.",
      ],
      specs: [
        { label: "Product Type", value: "Fixed-Fare Ride-Hailing & Fleet Management Platform" },
        { label: "Model", value: "Ride Share Core" },
        { label: "Pricing Engine", value: "Zone-based fixed fare, no surge or traffic-based fluctuation" },
        { label: "Pickup Verification", value: "4-digit passenger PIN required before trip start" },
        { label: "Safety Hardware", value: "Continuous in-cabin security cameras with SOS-triggered cloud upload" },
        { label: "Deployment", value: "Rider app (iOS/Android) + Driver app (MDM-locked Android) + Admin web dashboard" },
      ],
      featureGroups: [
        {
          title: "Key Features",
          items: [
            { name: "Predictable Fares", description: "The price shown before booking is fixed and never changes for traffic, weather, or demand." },
            { name: "Zero Cancellations", description: "Once a driver is assigned, the platform does not permit the driver to cancel; a confirmed ride is a delivered ride." },
            { name: "Verified Safety", description: "Continuous cabin surveillance, masked calling, and dedicated protocols protect female and child passengers." },
          ],
        },
        {
          title: "How It Works",
          items: [
            { name: "Rider Request", description: "Passenger opens the app, views the live map, enters a destination, and sees the fixed fare before booking." },
            { name: "Driver Match", description: "The nearest available driver is assigned; once confirmed, the driver cannot cancel." },
            { name: "Pickup Verification", description: "The passenger shares a 4-digit PIN with the driver to officially start the trip." },
            { name: "Live Trip", description: "Real-time location tracking, masked phone calling, and continuous in-cabin surveillance run throughout the ride." },
            { name: "Payment & Invoice", description: "On completion, payment is collected via wallet or cash, a digital invoice is generated instantly." },
            { name: "Fleet Intelligence", description: "The Battery Management System monitors vehicle energy in real time and flags vehicles for predictive maintenance before any issue reaches the passenger." },
          ],
        },
      ],
    },
  ] as SoftwareProductItem[],
};

function normalizeId(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function findSoftwareProduct(rawId: string): SoftwareProductItem | null {
  const targetId = normalizeId(rawId || "");

  return (
    softwareData.products.find(
      (p) =>
        normalizeId(p.id) === targetId ||
        (targetId.includes("mabi") && p.id === "mabi") ||
        ((targetId.includes("hris") || targetId.includes("hr")) && p.id === "hris") ||
        ((targetId.includes("vcard") || targetId.includes("card")) && p.id === "v-card") ||
        ((targetId.includes("hajj") || targetId.includes("easy")) && p.id === "hajjeasy") ||
        (targetId.includes("rtm") && p.id === "rtm") ||
        ((targetId.includes("metro") || targetId.includes("mart") || targetId.includes("store")) &&
          p.id === "metro-mart-online") ||
        (targetId.includes("payflow") && p.id === "payflow") ||
        ((targetId.includes("dawaii") || targetId.includes("dawai")) && p.id === "dawaii") ||
        ((targetId.includes("grab") || targetId.includes("cafe")) && p.id === "grab-n-go") ||
        ((targetId.includes("infohub") || targetId.includes("signage")) && p.id === "infohub") ||
        ((targetId.includes("ride") || targetId.includes("share")) && p.id === "ride-share")
    ) || null
  );
}
