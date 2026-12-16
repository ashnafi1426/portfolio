/**
 * @fileoverview Centralized portfolio data for Ashenafi Sileshi's multi-role
 * personal brand: (1) Social Media Manager (Primary), (2) Full-Stack Developer,
 * and (3) Mobile App Developer.
 *
 * Replace any `TODO_*` placeholders with verified facts before publishing.
 */

/**
 * Brand header, wordmark, and navigation configuration.
 * @type {{
 *   initials: string,
 *   wordmarkLeft: string,
 *   wordmarkRight: string,
 *   headerCta: { label: string, target: string },
 *   navLinks: Array<{ id: string, label: string }>
 * }}
 */
export const brandConfig = {
  initials: "AS",
  wordmarkLeft: "ashenafi",
  wordmarkRight: "sileshi",
  headerCta: {
    label: "Book a Strategy Call",
    target: "contact",
  },
  navLinks: [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Work" },
    { id: "skills", label: "Toolkit" },
    { id: "process", label: "Process" },
    { id: "contact", label: "Contact" },
  ],
};

/**
 * Core identity, multi-role hierarchy, copy variants, and marketing/dev stats.
 * SMM-first copy is used as the default `headline` and `bio`.
 */
export const personalData = {
  name: "Ashenafi Sileshi",
  title: "Social Media Manager & Full-Stack / Mobile Developer",
  primaryRole: "Social Media Manager & Digital Marketing Strategist",
  secondaryRoles: ["Full-Stack Developer", "Mobile App Developer"],
  roles: [
    { id: "smm", label: "Social Media Manager", primary: true },
    { id: "fullstack", label: "Full-Stack Developer" },
    { id: "mobile", label: "Mobile App Developer" },
  ],
  availabilityBadge: "Available for brand growth, campaigns & dev projects",
  headlineParts: {
    prefix: "Growing brands through ",
    highlight: "social strategy",
    suffix: " — backed by full-stack & mobile engineering.",
  },
  headline:
    "Growing brands through social strategy — backed by full-stack & mobile engineering.",
  headlineVariants: {
    smmFirst:
      "Growing brands through social strategy — backed by full-stack & mobile engineering.",
    developerFirst:
      "Engineering scalable web & mobile systems — paired with growth-driven social media strategy.",
    short:
      "Social Media Manager & Full-Stack / Mobile Developer helping brands grow audiences and ship reliable products.",
  },
  bio: "I'm Ashenafi Sileshi, a Social Media Manager who helps brands grow engaged audiences, build repeatable content systems, and turn attention into measurable demand—supported by full-stack web and mobile app development.",
  bioVariants: {
    smmFirst:
      "I'm Ashenafi Sileshi, a Social Media Manager who helps brands grow engaged audiences, build repeatable content systems, and turn attention into measurable demand—supported by full-stack web and mobile app development.",
    developerFirst:
      "I'm Ashenafi Sileshi, a Full-Stack & Mobile Developer and 3rd-year Software Engineering student at KIOT building production web platforms in React, Node.js, and Laravel—alongside managing social media growth for brands.",
    short:
      "Social Media Manager helping brands grow reach and engagement, backed by full-stack web (React, Node.js, Laravel) and mobile app development.",
  },
  location: "Addis Ababa / Kombolcha, Ethiopia",
  shortLocation: "Addis Ababa, Ethiopia",
  timezone: "UTC+3",
  availability: "Open for retainers, campaigns & dev roles",
  email: "ashenafisileshi7@gmail.com",
  phone: "+251968277909",
  whatsapp: "https://wa.me/251968277909",
  telegram: "https://t.me/ashe1426",
  github: "https://github.com/ashnafi1426",
  linkedin: "https://www.linkedin.com/in/ashenafi-sileshi-3736aa362/",
  instagram: "TODO_INSTAGRAM_URL",
  tiktok: "TODO_TIKTOK_URL",
  photo: "/images/Ashu.jpg",
  photoAlt:
    "Ashenafi Sileshi, Social Media Manager, Full-Stack Developer, and Mobile App Developer",
  resumeFileName: "Ashenafi_Sileshi_Resume.pdf",
  primaryCta: {
    label: "Book a Strategy Call",
    target: "contact",
  },
  secondaryCta: {
    label: "Explore Work",
    target: "projects",
  },
  /** Primary marketing stats (populate from verified campaign screenshots). */
  stats: [
    { label: "Followers Grown", value: "TODO_FOLLOWERS_GROWN", icon: "bi-people", isMarketing: true },
    { label: "Accounts Managed", value: "TODO_ACCOUNTS_MANAGED", icon: "bi-bar-chart-fill", isMarketing: true },
    { label: "Campaigns Run", value: "TODO_CAMPAIGNS_RUN", icon: "bi-megaphone", isMarketing: true },
    { label: "Avg. Engagement Lift", value: "TODO_AVG_ENGAGEMENT_LIFT", icon: "bi-graph-up-arrow", isMarketing: true },
  ],
  /** Separate verified engineering stats. */
  devStats: [
    { label: "YEARS EXPERIENCE", value: "3+" },
    { label: "SYSTEMS & APPS BUILT", value: "10+" },
    { label: "CLIENT SATISFACTION", value: "100%" },
  ],
};

/**
 * Social media platforms managed and focus per channel.
 * @type {Array<{ name: string, icon: string, handle: string, whatIDo: string }>}
 */
export const socialPlatforms = [
  {
    name: "Instagram",
    icon: "bi-instagram",
    handle: "TODO_INSTAGRAM_HANDLE",
    whatIDo: "TODO_PLATFORM_INSTAGRAM_FOCUS",
  },
  {
    name: "TikTok",
    icon: "bi-tiktok",
    handle: "TODO_TIKTOK_HANDLE",
    whatIDo: "TODO_PLATFORM_TIKTOK_FOCUS",
  },
  {
    name: "LinkedIn",
    icon: "bi-linkedin",
    handle: "ashenafi-sileshi-3736aa362",
    whatIDo: "TODO_PLATFORM_LINKEDIN_FOCUS",
  },
  {
    name: "Telegram",
    icon: "bi-telegram",
    handle: "@ashe1426",
    whatIDo: "TODO_PLATFORM_TELEGRAM_FOCUS",
  },
];

/**
 * Marquee strip label.
 * @type {{ label: string }}
 */
export const techStripMeta = {
  label: "Social Platforms, Marketing Stack & Engineering Core",
};

/**
 * Scrolling strip of social platforms, marketing capabilities, and engineering stack.
 * @type {Array<{ name: string, icon: string, isMarketing: boolean }>}
 */
export const technologiesStrip = [
  { name: "Social Media Strategy", icon: "bi-megaphone-fill", isMarketing: true },
  { name: "Instagram & Reels", icon: "bi-instagram", isMarketing: true },
  { name: "TikTok Growth", icon: "bi-tiktok", isMarketing: true },
  { name: "LinkedIn Branding", icon: "bi-linkedin", isMarketing: true },
  { name: "Content Calendars", icon: "bi-calendar2-week", isMarketing: true },
  { name: "Campaign Analytics", icon: "bi-graph-up-arrow", isMarketing: true },
  { name: "Audience Targeting", icon: "bi-bullseye", isMarketing: true },
  { name: "React", icon: "bi-filetype-jsx", isMarketing: false },
  { name: "Node.js", icon: "bi-hdd-network", isMarketing: false },
  { name: "Laravel", icon: "bi-layers-fill", isMarketing: false },
  { name: "Mobile Apps", icon: "bi-phone", isMarketing: false },
  { name: "PostgreSQL", icon: "bi-database-fill", isMarketing: false },
  { name: "TypeScript", icon: "bi-filetype-tsx", isMarketing: false },
  { name: "Tailwind CSS", icon: "bi-palette", isMarketing: false },
];

/**
 * About section copy and metadata list.
 */
export const aboutSection = {
  number: "01",
  label: "About",
  heading: "Social media growth backed by technical execution.",
  paragraphs: [
    "Why I do this: too many great businesses have strong products but stay invisible online because their social channels lack consistency, clear positioning, and a repeatable system.",
    "How I work & what results I care about: I start with audience research and content pillars, build structured monthly calendars, produce platform-native short-form content, and track the metrics that actually move the needle—reach, engagement rate, qualified leads, and conversions.",
  ],
  platformBridgeTitle: "I also build the platform",
  platformBridgeParagraph:
    "Because I'm also a Full-Stack and Mobile App Developer, marketing and code reinforce each other: I can build the landing pages, analytics tracking, workflow automation, custom dashboards, and mobile apps that capture and convert the demand my campaigns create.",
  valueCards: [
    {
      title: "Strategy",
      icon: "bi-compass",
      description: "Clear positioning, audience research, and content pillars aligned with business goals.",
    },
    {
      title: "Creative",
      icon: "bi-camera-reels",
      description: "Scroll-stopping reels, carousels, and conversion copy tailored to each platform.",
    },
    {
      title: "Data",
      icon: "bi-graph-up-arrow",
      description: "Tracking reach, engagement, CTR, and ROI every cycle to double down on winners.",
    },
  ],
  primaryCtaLabel: "Work With Me",
  primaryCtaTarget: "contact",
  secondaryCtaLabel: "Download Resume",
  detailsList: [
    { label: "Primary Role", value: "Social Media & Digital Strategy", isMarketing: true },
    { label: "Engineering Roles", value: "Full-Stack Web · Mobile Apps" },
    { label: "Location", value: "Addis Ababa, Ethiopia" },
    { label: "Availability", value: "Open for retainers & projects", isLive: true },
    { label: "Education", value: "Software Engineering, KIOT" },
  ],
};

/**
 * Portfolio section metadata and role-based filter tabs.
 */
export const portfolioSection = {
  number: "02",
  label: "Selected work",
  heading: "Campaigns, web platforms & mobile builds.",
  intro: "Leading with social media & digital marketing case studies, alongside production full-stack web systems and mobile app initiatives.",
  categories: [
    { id: "all", label: "All Work" },
    { id: "smm", label: "Social Media" },
    { id: "fullstack", label: "Full-Stack Web" },
    { id: "mobile", label: "Mobile Apps" },
  ],
  emptyState: "No items match this filter yet.",
};

/**
 * Social Media Management case studies (one object per real account).
 * Replace `TODO_*` placeholders with verified account data and metrics.
 * @type {Array<{
 *   id: string,
 *   roleGroup: "smm",
 *   brand: string,
 *   industry: string,
 *   platforms: string[],
 *   period: string,
 *   role: string,
 *   challenge: string,
 *   strategy: string[],
 *   execution: string[],
 *   results: Array<{ label: string, value: string, note: string }>,
 *   visuals: string[],
 *   link: string
 * }>}
 */
export const smmCaseStudies = [
  {
    id: "smm-1",
    roleGroup: "smm",
    brand: "TODO_SMM_BRAND_1",
    industry: "TODO_SMM_INDUSTRY_1",
    platforms: ["TODO_SMM_PLATFORM_1"],
    period: "TODO_SMM_PERIOD_1",
    role: "Social Media Manager",
    challenge: "TODO_SMM_CHALLENGE_1",
    strategy: ["TODO_SMM_STRATEGY_1_A", "TODO_SMM_STRATEGY_1_B"],
    execution: ["TODO_SMM_EXECUTION_1_A", "TODO_SMM_EXECUTION_1_B"],
    results: [
      { label: "Followers", value: "TODO_SMM_FOLLOWERS_1", note: "TODO_SMM_FOLLOWERS_NOTE_1" },
      { label: "Reach / Impressions", value: "TODO_SMM_REACH_1", note: "TODO_SMM_REACH_NOTE_1" },
      { label: "Engagement Rate", value: "TODO_SMM_ENGAGEMENT_1", note: "TODO_SMM_ENGAGEMENT_NOTE_1" },
    ],
    heroImage: "",
    beforeAfter: {
      beforeLabel: "Before",
      beforeValue: null,
      afterLabel: "After",
      afterValue: null,
      unit: "TODO_METRIC_UNIT",
    },
    insights: "TODO_SMM_INSIGHTS_1",
    visuals: [],
    link: "TODO_SMM_LINK_1",
  },
];

/**
 * Content Showcase strip items loaded from `public/images/social/`.
 * Set `image` to e.g. `"/images/social/ig-post-01.jpg"` once assets are added.
 * @type {Array<{
 *   id: string,
 *   platform: string,
 *   format: string,
 *   title: string,
 *   image: string,
 *   aspect: "square"|"portrait"|"reel",
 *   metric: string
 * }>}
 */
export const contentShowcase = [
  {
    id: "post-1",
    platform: "Instagram",
    format: "Carousel · 1080x1080",
    title: "TODO_SHOWCASE_POST_1",
    image: "",
    aspect: "square",
    metric: "TODO_SHOWCASE_METRIC_1",
  },
  {
    id: "post-2",
    platform: "TikTok",
    format: "Reel · 1080x1920",
    title: "TODO_SHOWCASE_POST_2",
    image: "",
    aspect: "reel",
    metric: "TODO_SHOWCASE_METRIC_2",
  },
  {
    id: "post-3",
    platform: "LinkedIn",
    format: "Post · 1080x1080",
    title: "TODO_SHOWCASE_POST_3",
    image: "",
    aspect: "square",
    metric: "TODO_SHOWCASE_METRIC_3",
  },
  {
    id: "post-4",
    platform: "Instagram",
    format: "Story · 1080x1920",
    title: "TODO_SHOWCASE_POST_4",
    image: "",
    aspect: "reel",
    metric: "TODO_SHOWCASE_METRIC_4",
  },
];

/**
 * Featured engineering projects with `role` tags for filtering.
 * @type {Array<{
 *   id: number|string,
 *   role: "smm"|"fullstack"|"mobile",
 *   roleGroup: "smm"|"fullstack"|"mobile",
 *   title: string,
 *   subtitle: string,
 *   category: string,
 *   status: string,
 *   image: string,
 *   overview: string,
 *   problem: string,
 *   solution: string,
 *   features?: Array<{ title: string, description: string }>,
 *   technologies: string[],
 *   liveUrl: string,
 *   githubUrl: string,
 *   metrics: string
 * }>}
 */
export const featuredProjects = [
  {
    id: 1,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Executive Hotel & Multi-Tenant Hospitality SaaS",
    subtitle: "Enterprise Hotel Operations, QR Guest Dining & Reservation Platform",
    category: "Fullstack · SaaS",
    status: "Enterprise Platform",
    image: "/images/executive-hotel.png",
    overview: "A comprehensive multi-tenant hotel and hospitality platform featuring tenant data isolation, QR-driven guest dining, customizable digital menus, automated VAT & service charge calculations, and real-time room reservations.",
    problem: "Hospitality venues struggle with disjointed systems for room bookings, dining orders, and guest tracking, often lacking strict tenant data boundaries, dynamic taxation configurations, and seamless QR-based guest routing.",
    solution: "Engineered an end-to-end multi-tenant architecture with hotel-specific data boundaries, contextual QR resolution for rooms and tables, automated cart pricing engines with VAT and service charges, and reservation state tracking with conflict prevention.",
    features: [
      {
        title: "1. Multi-Tenant Management",
        description: "Hotel-specific data boundaries, tenant-specific branding, currency, VAT, and service-charge configuration, and tenant-scoped reporting and staff access.",
      },
      {
        title: "2. QR Code and Guest Context",
        description: "QR resolution for room, table, and walk-in contexts, room QR association with active reservations where applicable, and guest-facing routing based on resolved QR context.",
      },
      {
        title: "3. Digital Menu",
        description: "Menu categories and items, descriptions, images, prices, preparation times, availability toggles, and dietary tags and allergen information where configured.",
      },
      {
        title: "4. Cart and Ordering",
        description: "Add/remove items and adjust quantities, support for special instructions, unique order reference tracking, and automated calculation of item subtotal, service charge, VAT, discounts, and final total using tenant configuration.",
      },
      {
        title: "5. Room Booking and Reservations",
        description: "Browse room options and live availability, capture guest check-in/out details, prevent overlapping reservations, and track reservation lifecycle states.",
      },
    ],
    technologies: ["Laravel", "Vue.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://one-hotel-lemon.vercel.app/",
    githubUrl: "https://github.com/ashnafi1426/executive-hotel",
    metrics: "Multi-tenant data boundaries, QR guest routing & automated hotel billing",
  },
  {
    id: 2,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Garage Management SaaS",
    subtitle: "Enterprise Auto Services & Workflow Platform",
    category: "Fullstack · SaaS",
    status: "Live Application",
    image: "/images/graeteee.png",
    overview: "A comprehensive garage operations platform automating vehicle repair intake, staff dispatching, service order tracking, and invoice calculation.",
    problem: "Auto repair centers often struggle with paper-based job cards, uncoordinated mechanic scheduling, lost parts inventory, and delayed client invoicing.",
    solution: "Engineered a centralized system with real-time repair status tracking, role-based staff management, automated parts tracking, and instant PDF receipt generation.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://garagefrontend-lime.vercel.app/",
    githubUrl: "https://github.com/ashnafi1426/garagefrontend",
    metrics: "Automates multi-technician service queues & client billing",
  },
  {
    id: 3,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Evangadi Community Forum",
    subtitle: "Collaborative Technical Q&A Knowledge Base",
    category: "Fullstack · Community",
    status: "In Production",
    image: "/images/evangadi.jpg",
    overview: "An interactive community platform enabling developers and students to ask questions, post structured answers, vote, and exchange technical insights.",
    problem: "Students and junior engineers needed a focused, community-driven platform without spam to ask questions and get authenticated answers from mentors.",
    solution: "Built a fast, authenticated forum with JWT security, PostgreSQL schema with indexed search, categorized threads, and rich markdown answer formatting.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    liveUrl: "https://evangadi-forum-nu-tawny.vercel.app/",
    githubUrl: "https://github.com/ashnafi1426/evangadi-forum",
    metrics: "Serves hundreds of tech student Q&As with responsive real-time data",
  },
  {
    id: 4,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Cryptocurrency Market Platform",
    subtitle: "Real-Time Digital Asset Tracker & Analytics",
    category: "FinTech · Real-Time",
    status: "Client Project",
    image: "https://t3.ftcdn.net/jpg/04/24/53/50/360_F_424535039_f0HgjloFjZodjP0qDErF6HZrVm7qJ7mo.jpg",
    overview: "A real-time cryptocurrency platform providing live market price feeds, trend analysis charts, and personal portfolio value tracking.",
    problem: "Investors require sub-second live price sync and low-latency charting across multiple exchanges without lagging browser tabs.",
    solution: "Implemented Laravel broadcasting with WebSockets and Redis caching, feeding live price ticks directly into a dynamic React frontend.",
    technologies: ["Laravel", "React", "WebSocket", "Redis", "MySQL"],
    liveUrl: "https://github.com/ashnafi1426/crypto_websites",
    githubUrl: "https://github.com/ashnafi1426/crypto_websites",
    metrics: "Low-latency WebSocket streaming with automated price feeds",
  },
  {
    id: 5,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Full-Stack E-Commerce Engine",
    subtitle: "Multi-Category Store with Integrated Checkout",
    category: "Fullstack · E-Commerce",
    status: "Completed Platform",
    image: "/images/ecomerce.png",
    overview: "A modern full-stack e-commerce experience featuring dynamic product search, persistent shopping cart, user order history, and payment processing.",
    problem: "Developing an e-commerce platform that stays responsive under heavy product catalog filters and maintains reliable cart persistence across browser sessions.",
    solution: "Built modular REST endpoints with Node.js and PostgreSQL, coupled with an optimized React state architecture and secure payment flow.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Stripe"],
    liveUrl: "https://github.com/ashnafi1426/amazone-frontend",
    githubUrl: "https://github.com/ashnafi1426/amazone-frontend",
    metrics: "End-to-end shopping pipeline with cart and order tracking",
  },
  {
    id: 6,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Editorial Blog & CMS",
    subtitle: "Content Publishing Platform with Markdown",
    category: "Fullstack · CMS",
    status: "Live Application",
    image: "/images/blog.png",
    overview: "A modern blogging system featuring rich article drafting, taxonomy categorization, comment threads, and administrative publishing permissions.",
    problem: "Writers needed a lightweight publishing platform that does not require bloated third-party CMS engines or slow page rendering.",
    solution: "Designed a clean React frontend with fast server-side pagination, user engagement metrics, and an intuitive author dashboard.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://blogwebsite55.netlify.app/",
    githubUrl: "https://github.com/ashnafi1426/blog-website",
    metrics: "Clean typography, fast reader engagement, and author portal",
  },
  {
    id: 7,
    role: "fullstack",
    roleGroup: "fullstack",
    title: "Netflix Streaming Experience",
    subtitle: "Dynamic Media Catalog & Trailer Explorer",
    category: "Frontend · Media",
    status: "Completed Project",
    image: "/images/netflix-project.png",
    overview: "A streaming interface featuring real-time movie & series catalog integration, category carousels, and responsive trailer playback.",
    problem: "Replicating seamless horizontal scrolling carousels and dynamic modal trailer embedding without causing layout shifts.",
    solution: "Integrated TMDB REST APIs with caching and responsive image handling, paired with smooth video modal playback.",
    technologies: ["React", "TMDB API", "Axios", "Tailwind CSS"],
    liveUrl: "https://github.com/ashnafi1426/Netflixclonee",
    githubUrl: "https://github.com/ashnafi1426/Netflixclonee",
    metrics: "Dynamic movie ingestion with high visual fidelity",
  },
];

/**
 * Mobile app projects (populate from sheet when available).
 * @type {Array<{
 *   id: string,
 *   role: "mobile",
 *   title: string,
 *   tech: string[],
 *   status: string,
 *   description: string,
 *   link: string
 * }>}
 */
export const mobileProjects = [];

/**
 * Skills section metadata.
 */
export const skillsSection = {
  number: "03",
  label: "Toolkit",
  heading: "Marketing strategy meets full-stack & mobile execution.",
  intro: "Led by social media management and digital growth capabilities, supported by modern web and mobile engineering.",
};

/**
 * Mobile development skills category.
 */
export const mobileSkills = {
  role: "mobile",
  title: "Mobile Development",
  icon: "bi-phone",
  isMarketing: false,
  badgeLabel: "Mobile",
  description: "Building responsive, cross-platform mobile experiences connected to reliable REST APIs and modern state management.",
  skills: [
    { name: "TODO_MOBILE_FRAMEWORK", badge: "Core Stack", level: "Learning" },
    { name: "Mobile UI & Navigation", badge: "UX", level: "Intermediate" },
    { name: "REST API & JWT Auth", badge: "Integration", level: "Advanced" },
    { name: "Offline & State Handling", badge: "Architecture", level: "Intermediate" },
    { name: "Store Release Prep", badge: "Deployment", level: "Learning" },
  ],
  roadmap: [
    { step: "01", title: "Core Cross-Platform UI", detail: "Navigation, responsive layouts, and native device patterns." },
    { step: "02", title: "API, Auth & Offline Sync", detail: "Connecting mobile clients to Node.js / Laravel backends with local caching." },
    { step: "03", title: "Store Release & Growth", detail: "Beta testing, Play Store / App Store packaging, and launch analytics." },
  ],
  marketingEdge: [
    {
      title: "ASO (App Store Optimization)",
      detail: "Keyword-driven titles, screenshots, and descriptions built to convert store impressions into installs.",
    },
    {
      title: "Onboarding Flows",
      detail: "Clear first-run UX that gets users to their first win fast and reduces Day-1 drop-off.",
    },
    {
      title: "Retention Loops",
      detail: "Habit-forming feature triggers and lifecycle messaging informed by user behavior.",
    },
    {
      title: "Push-Notification Strategy",
      detail: "Relevant, well-timed notifications that re-engage users without causing opt-outs.",
    },
  ],
};

/**
 * Skills grouped by category across SMM, Full-Stack, and Mobile roles.
 * @type {Array<{
 *   role: "smm"|"fullstack"|"mobile",
 *   title: string,
 *   icon: string,
 *   isMarketing?: boolean,
 *   badgeLabel?: string,
 *   description: string,
 *   skills: Array<{ name: string, badge: string, level: string }>
 * }>}
 */
export const skillsByCategory = [
  {
    role: "smm",
    title: "Social Media Strategy",
    icon: "bi-megaphone-fill",
    isMarketing: true,
    badgeLabel: "Primary Focus",
    description: "Aligning brand positioning, content pillars, and platform roadmaps with measurable business goals.",
    skills: [
      { name: "Channel Audits & Positioning", badge: "Strategy", level: "Primary" },
      { name: "Content Pillars & Calendars", badge: "Planning", level: "Primary" },
      { name: "Competitor Benchmarking", badge: "Research", level: "Primary" },
      { name: "Launch & Campaign Planning", badge: "Growth", level: "Primary" },
    ],
  },
  {
    role: "smm",
    title: "Content Creation & Video",
    icon: "bi-camera-reels-fill",
    isMarketing: true,
    badgeLabel: "Primary Focus",
    description: "Producing platform-native short-form video, carousels, and persuasive copy built for retention.",
    skills: [
      { name: "Short-Form Video & Reels", badge: "Video", level: "Primary" },
      { name: "Carousel & Visual Design", badge: "Creative", level: "Primary" },
      { name: "Hooks & Conversion Copywriting", badge: "Copy", level: "Primary" },
      { name: "Creative Tools", badge: "TODO_CREATIVE_TOOLS", level: "Primary" },
    ],
  },
  {
    role: "smm",
    title: "Paid Social & Analytics",
    icon: "bi-graph-up-arrow",
    isMarketing: true,
    badgeLabel: "Primary Focus",
    description: "Tracking reach, engagement, and conversion metrics to iterate creatives and scale winning campaigns.",
    skills: [
      { name: "KPI & Insights Reporting", badge: "Analytics", level: "Primary" },
      { name: "Paid Social & Boosted Campaigns", badge: "TODO_AD_PLATFORMS", level: "Primary" },
      { name: "Funnel & Landing Page CRO", badge: "Conversion", level: "Primary" },
      { name: "A/B Creative Testing", badge: "Optimization", level: "Primary" },
    ],
  },
  {
    role: "smm",
    title: "Community Management",
    icon: "bi-chat-dots-fill",
    isMarketing: true,
    badgeLabel: "Primary Focus",
    description: "Building loyal brand communities through consistent voice, timely engagement, and DM/comment workflows.",
    skills: [
      { name: "Comment & DM Engagement", badge: "Community", level: "Primary" },
      { name: "Brand Voice Consistency", badge: "Messaging", level: "Primary" },
      { name: "Audience Feedback Loops", badge: "Retention", level: "Primary" },
      { name: "Scheduling & Publishing", badge: "TODO_SCHEDULING_TOOLS", level: "Primary" },
    ],
  },
  {
    role: "fullstack",
    title: "Frontend Development",
    icon: "bi-palette-fill",
    isMarketing: false,
    badgeLabel: "Full-Stack",
    description: "Building responsive, accessible, and high-performance interfaces with modern component architectures.",
    skills: [
      { name: "React.js", badge: "Core Stack", level: "Advanced" },
      { name: "JavaScript (ES6+)", badge: "Core Language", level: "Advanced" },
      { name: "TypeScript", badge: "Type Safety", level: "Intermediate" },
      { name: "Tailwind CSS", badge: "Utility Styling", level: "Advanced" },
      { name: "HTML5 & Semantic Web", badge: "Accessibility", level: "Expert" },
      { name: "CSS3 / Modern Layouts", badge: "Flex/Grid", level: "Advanced" },
      { name: "Vite & Tooling", badge: "Build Pipeline", level: "Advanced" },
    ],
  },
  {
    role: "fullstack",
    title: "Backend & API Architecture",
    icon: "bi-server",
    isMarketing: false,
    badgeLabel: "Full-Stack",
    description: "Designing RESTful services, secure authentication workflows, and scalable server-side systems.",
    skills: [
      { name: "Node.js", badge: "Runtime", level: "Advanced" },
      { name: "Express.js", badge: "API Framework", level: "Advanced" },
      { name: "Laravel (PHP)", badge: "Full-Stack Framework", level: "Advanced" },
      { name: "RESTful API Design", badge: "Architecture", level: "Advanced" },
      { name: "JWT & Auth Security", badge: "Security", level: "Advanced" },
      { name: "WebSocket (Real-Time)", badge: "Event Streaming", level: "Intermediate" },
    ],
  },
  {
    role: "fullstack",
    title: "Databases & Storage",
    icon: "bi-database-fill",
    isMarketing: false,
    badgeLabel: "Full-Stack",
    description: "Designing relational schemas, optimizing query performance, and ensuring transactional integrity.",
    skills: [
      { name: "PostgreSQL", badge: "Relational", level: "Advanced" },
      { name: "MySQL", badge: "Relational", level: "Advanced" },
      { name: "Redis", badge: "Caching", level: "Intermediate" },
      { name: "Database Migrations", badge: "Schema Control", level: "Advanced" },
      { name: "Supabase", badge: "BaaS", level: "Intermediate" },
    ],
  },
  {
    role: "fullstack",
    title: "DevOps & Engineering Tools",
    icon: "bi-tools",
    isMarketing: false,
    badgeLabel: "Full-Stack",
    description: "Version control, automated deployments, testing tools, and developer productivity environments.",
    skills: [
      { name: "Git & GitHub", badge: "Version Control", level: "Advanced" },
      { name: "Postman", badge: "API Testing", level: "Advanced" },
      { name: "Vercel & Netlify", badge: "Cloud Deployment", level: "Advanced" },
      { name: "VS Code & Terminal", badge: "Environment", level: "Expert" },
      { name: "npm & Package Ecosystem", badge: "Dependency Mgmt", level: "Advanced" },
    ],
  },
  mobileSkills,
];

/**
 * Marketing tools stack (populate with confirmed tools).
 * @type {Array<{ name: string, category: string, icon: string }>}
 */
export const marketingTools = [
  { name: "TODO_MARKETING_TOOL_1", category: "Scheduling & Suite", icon: "bi-calendar2-check" },
  { name: "TODO_MARKETING_TOOL_2", category: "Design & Video", icon: "bi-palette" },
  { name: "TODO_MARKETING_TOOL_3", category: "Analytics", icon: "bi-graph-up" },
];

/**
 * Social Media Management 5-stage workflow.
 * @type {Array<{ step: string, title: string, isMarketing: boolean, description: string, points: string[] }>}
 */
export const smmProcess = [
  {
    step: "01",
    title: "Audit",
    isMarketing: true,
    description: "Review existing social channels, audience demographics, top-performing formats, and competitor positioning.",
    points: [
      "Profile & bio conversion check",
      "Content & engagement baseline",
      "Competitor & niche gap review",
    ],
  },
  {
    step: "02",
    title: "Strategy",
    isMarketing: true,
    description: "Define clear brand voice, content pillars, posting cadence, and measurable growth KPIs.",
    points: [
      "3–5 core content pillars",
      "Platform-specific growth goals",
      "Funnel & CTA alignment",
    ],
  },
  {
    step: "03",
    title: "Content Calendar",
    isMarketing: true,
    description: "Plan, script, and batch-produce reels, carousels, and captions on a structured monthly calendar.",
    points: [
      "Monthly topic & hook mapping",
      "Short-form video & graphic batches",
      "Client review & approval workflow",
    ],
  },
  {
    step: "04",
    title: "Publish & Community",
    isMarketing: true,
    description: "Schedule posts at peak times and actively manage comments, DMs, and audience conversations.",
    points: [
      "Consistent publishing cadence",
      "Active comment & DM replies",
      "Community relationship building",
    ],
  },
  {
    step: "05",
    title: "Analytics & Optimise",
    isMarketing: true,
    description: "Track reach, retention, engagement, and conversions each cycle to double down on what works.",
    points: [
      "Weekly/monthly KPI reporting",
      "Hook & format iteration",
      "Campaign & ad optimization",
    ],
  },
];

/**
 * 30-day sample content calendar pillars and schedule.
 */
export const contentCalendarSample = {
  heading: "Sample 30-Day Content Calendar",
  subheading: "Balanced weekly cadence across 5 core content pillars.",
  pillars: [
    { id: "educational", label: "Educational", colorClass: "bg-sky-500/15 text-sky-300 border-sky-500/30" },
    { id: "promotional", label: "Promotional", colorClass: "bg-[var(--accent-marketing)]/15 text-marketing border-[var(--accent-marketing)]/35" },
    { id: "social-proof", label: "Social Proof", colorClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
    { id: "bts", label: "Behind-the-Scenes", colorClass: "bg-amber-500/15 text-amber-300 border-amber-500/30" },
    { id: "ugc", label: "UGC", colorClass: "bg-violet-500/15 text-violet-300 border-violet-500/30" },
  ],
  days: [
    { day: 1, pillar: "educational" },
    { day: 2, pillar: "bts" },
    { day: 3, pillar: "social-proof" },
    { day: 4, pillar: "promotional" },
    { day: 5, pillar: "ugc" },
    { day: 6, pillar: "educational" },
    { day: 7, pillar: "bts" },
    { day: 8, pillar: "educational" },
    { day: 9, pillar: "promotional" },
    { day: 10, pillar: "social-proof" },
    { day: 11, pillar: "ugc" },
    { day: 12, pillar: "educational" },
    { day: 13, pillar: "bts" },
    { day: 14, pillar: "promotional" },
    { day: 15, pillar: "social-proof" },
    { day: 16, pillar: "educational" },
    { day: 17, pillar: "ugc" },
    { day: 18, pillar: "bts" },
    { day: 19, pillar: "promotional" },
    { day: 20, pillar: "educational" },
    { day: 21, pillar: "social-proof" },
    { day: 22, pillar: "bts" },
    { day: 23, pillar: "ugc" },
    { day: 24, pillar: "educational" },
    { day: 25, pillar: "promotional" },
    { day: 26, pillar: "social-proof" },
    { day: 27, pillar: "bts" },
    { day: 28, pillar: "educational" },
    { day: 29, pillar: "ugc" },
    { day: 30, pillar: "promotional" },
  ],
};

/**
 * Monthly KPI report mock card listing tracked marketing metrics.
 */
export const monthlyReportMock = {
  heading: "Monthly Performance Report",
  periodLabel: "Sample KPI Scorecard",
  kpis: [
    { label: "Reach", value: "TODO_KPI_REACH", note: "Unique accounts reached" },
    { label: "Engagement Rate", value: "TODO_KPI_ENGAGEMENT", note: "Interactions / reach" },
    { label: "Follower Growth", value: "TODO_KPI_FOLLOWERS", note: "Net monthly growth" },
    { label: "CTR", value: "TODO_KPI_CTR", note: "Link & bio click-through" },
    { label: "CPL", value: "TODO_KPI_CPL", note: "Cost per qualified lead" },
    { label: "ROAS", value: "TODO_KPI_ROAS", note: "Return on ad spend" },
  ],
};

/**
 * Process section header metadata.
 */
export const processSection = {
  number: "04",
  label: "Process",
  heading: "How I grow brands and ship products.",
  intro: "A structured workflow combining social media growth cycles with disciplined software engineering.",
};

/**
 * Engineering 4-step workflow.
 */
export const engineeringProcess = [
  {
    step: "01",
    title: "Understand & Discover",
    description: "Clarify user workflows, target edge cases, and core business requirements before writing a single line of code.",
    points: [
      "Deconstruct system requirements",
      "Map user journeys and edge cases",
      "Define measurable delivery milestones",
    ],
  },
  {
    step: "02",
    title: "Plan & Architect",
    description: "Structure clean database models, API contracts, and component hierarchies for resilience and maintainability.",
    points: [
      "Relational schema & migration design",
      "RESTful endpoint specification",
      "Component hierarchy & state boundaries",
    ],
  },
  {
    step: "03",
    title: "Build & Integrate",
    description: "Implement clean, modular code with responsive layouts, secure authentication, and optimized queries.",
    points: [
      "Accessible, mobile-first frontend",
      "Type-safe, validated API routes",
      "Third-party integrations & payment gateways",
    ],
  },
  {
    step: "04",
    title: "Validate & Deploy",
    description: "Audit performance, verify cross-browser responsiveness, and launch with continuous deployment workflows.",
    points: [
      "End-to-end workflow verification",
      "Lighthouse performance optimization",
      "Production CI/CD deployment",
    ],
  },
];

/**
 * Social Media Management service offerings.
 * @type {Array<{ name: string, description: string, deliverables: string[], idealFor: string }>}
 */
export const smmServices = [
  {
    name: "Social Media Management",
    description: "End-to-end channel management—from content calendars and creative production to publishing and community engagement.",
    deliverables: [
      "Monthly content calendar",
      "Reels, carousels & captions",
      "Community & DM management",
      "Monthly analytics report",
    ],
    idealFor: "Brands and founders needing consistent growth without managing daily posting.",
  },
  {
    name: "Digital Marketing & Content Strategy",
    description: "Audience-first positioning, campaign roadmaps, and conversion-focused messaging designed to turn reach into leads.",
    deliverables: [
      "Channel & competitor audit",
      "Content pillar & hook playbook",
      "Campaign & launch plan",
      "KPI tracking framework",
    ],
    idealFor: "Businesses preparing a product launch, rebrand, or structured growth push.",
  },
];

/**
 * Development service offerings (shown in collapsed group under Services).
 * @type {Array<{ icon: string, badge: string, title: string, description: string, deliverables: string[] }>}
 */
export const devServices = [
  {
    icon: "bi-layers-fill",
    badge: "Web Apps",
    title: "Full-Stack Web Development",
    description: "High-converting landing pages, SaaS platforms, and custom business systems built with React, Node.js, Laravel, and PostgreSQL.",
    deliverables: [
      "Responsive React frontends",
      "PostgreSQL / MySQL schemas",
      "Role-based dashboards",
      "Cloud deployment & CI/CD",
    ],
  },
  {
    icon: "bi-server",
    badge: "APIs",
    title: "Backend & RESTful APIs",
    description: "Reliable, performant backend services using Node.js, Express, and Laravel with secure authentication and real-time capabilities.",
    deliverables: [
      "REST endpoint architecture",
      "JWT & RBAC security",
      "WebSocket & Redis caching",
      "Payment & webhook pipelines",
    ],
  },
  {
    icon: "bi-phone",
    badge: "Mobile Apps",
    title: "Mobile App Development",
    description: "Clean, responsive mobile applications designed for everyday usability, seamless API integration, and reliable cross-device performance.",
    deliverables: [
      "Cross-platform mobile UI",
      "API & auth integration",
      "Offline & state handling",
      "Release & store readiness",
    ],
  },
];

/**
 * Social Media Management pricing packages (Starter / Growth / Full Management).
 * Set `showContactForQuote: true` or fill in `price` when ready.
 * @type {Array<{
 *   id: string,
 *   name: string,
 *   tagline: string,
 *   price: string,
 *   showContactForQuote: boolean,
 *   isPopular?: boolean,
 *   deliverables: string[],
 *   idealFor: string
 * }>}
 */
export const smmPackages = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Consistent presence & core content",
    price: "TODO_PRICE",
    showContactForQuote: false,
    deliverables: [
      "1–2 social platforms managed",
      "Monthly content calendar",
      "Short-form posts & captions",
      "Monthly KPI summary",
    ],
    idealFor: "Early-stage brands building consistency.",
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Audience expansion & active community",
    price: "TODO_PRICE",
    showContactForQuote: false,
    isPopular: true,
    deliverables: [
      "2–3 social platforms managed",
      "Reels, carousels & story cadence",
      "Active comment & DM management",
      "Bi-weekly analytics & iteration",
    ],
    idealFor: "Growing businesses ready to scale reach and leads.",
  },
  {
    id: "full-management",
    name: "Full Management",
    tagline: "End-to-end growth, campaigns & web support",
    price: "TODO_PRICE",
    showContactForQuote: false,
    deliverables: [
      "All core social platforms",
      "Full content production & scheduling",
      "Paid social & funnel optimization",
      "Monthly executive report + landing page support",
    ],
    idealFor: "Brands wanting a dedicated growth partner.",
  },
];

/**
 * Services section metadata.
 */
export const servicesSection = {
  number: "05",
  label: "Services",
  heading: "Growth-led services, engineered to convert.",
  intro: "Primary focus on Social Media Management & Digital Marketing Strategy, supported by Full-Stack Web and Mobile App Development.",
};

/**
 * Combined service cards rendered in the Services grid.
 */
export const serviceCards = [
  {
    icon: "bi-megaphone-fill",
    isMarketing: true,
    badge: "Primary Service",
    title: smmServices[0].name,
    description: smmServices[0].description,
    deliverables: smmServices[0].deliverables,
    idealFor: smmServices[0].idealFor,
  },
  {
    icon: "bi-graph-up-arrow",
    isMarketing: true,
    badge: "Primary Service",
    title: smmServices[1].name,
    description: smmServices[1].description,
    deliverables: smmServices[1].deliverables,
    idealFor: smmServices[1].idealFor,
  },
  {
    icon: "bi-layers-fill",
    isMarketing: false,
    badge: "Engineering",
    title: "Full-Stack Web Development",
    description: "High-converting landing pages, SaaS platforms, and custom business systems built with React, Node.js, Laravel, and PostgreSQL.",
    deliverables: [
      "Responsive React frontends",
      "RESTful APIs & auth",
      "PostgreSQL / MySQL schemas",
      "Cloud deployment & CI/CD",
    ],
  },
  {
    icon: "bi-phone",
    isMarketing: false,
    badge: "Mobile",
    title: "Mobile App Development",
    description: "Clean, responsive mobile applications designed for everyday usability, seamless API integration, and reliable cross-device performance.",
    deliverables: [
      "Cross-platform mobile UI",
      "API & auth integration",
      "Offline & state handling",
      "Release & store readiness",
    ],
  },
];

export const cvVariants = [
  {
    id: "smm",
    label: "Social Media Manager CV",
    fileName: "Ashenafi_Sileshi_Social_Media_Manager_CV.pdf",
    path: "/cv/pro.pdf",
  },
  {
    id: "dev",
    label: "Developer CV",
    fileName: "Ashenafi_Sileshi_Developer_CV.pdf",
    path: "/cv/pro.pdf",
  },
];

/**
 * Resume & journey section metadata.
 */
export const resumeSection = {
  number: "06",
  label: "Journey & Education",
  heading: "Experience, study & track record.",
  intro: "Combining hands-on social media & digital growth work with full-stack engineering and a Software Engineering degree at KIOT.",
  downloadButtonLabel: "Download Verified CV",
  certificationsHeading: "Certifications & Training",
  academicNoteTitle: "Multi-Disciplinary Edge",
  academicNoteBody: "Currently completing 3rd-year B.Sc. Software Engineering at KIOT—combining analytical systems thinking with creative digital marketing and brand growth.",
};

/**
 * Career & education timeline entries (SMM + Full-Stack/Mobile + Education).
 */
export const careerTimeline = [
  {
    type: "marketing",
    role: "Social Media Manager & Digital Marketing Strategist",
    company: "TODO_MARKETING_CLIENTS_OR_BRANDS",
    period: "TODO_MARKETING_PERIOD",
    location: "Remote / Addis Ababa, Ethiopia",
    description: "TODO_MARKETING_ROLE_SUMMARY: Leading social media strategy, content calendars, community growth, and digital marketing campaigns.",
    achievements: [
      "TODO_MARKETING_ACHIEVEMENT_1",
      "TODO_MARKETING_ACHIEVEMENT_2",
      "TODO_MARKETING_ACHIEVEMENT_3",
    ],
  },
  {
    type: "work",
    role: "Full-Stack & Mobile Developer",
    company: "Freelance & Client Projects",
    period: "2024 — Present",
    location: "Remote / Addis Ababa, Ethiopia",
    description: "Engineering end-to-end web applications, custom management dashboards, and mobile-ready client systems using React, Node.js, Laravel, and PostgreSQL.",
    achievements: [
      "Delivered 10+ web systems with responsive interfaces and optimized database architectures",
      "Engineered real-time data streaming features with WebSocket and Redis caching",
      "Implemented secure JWT authentication workflows and role-based access control systems",
    ],
  },
  {
    type: "education",
    role: "B.Sc. in Software Engineering",
    company: "Kombolcha Institute of Technology (KIOT)",
    period: "2023 — Present (3rd Year)",
    location: "Kombolcha, Ethiopia",
    description: "Rigorous study in software architecture, data structures, algorithms, database management systems, and systems engineering.",
    achievements: [
      "Maintaining strong academic performance with 3.6+ GPA",
      "Leading collaborative student engineering team projects",
      "Active participant in technical problem-solving and software engineering workshops",
    ],
  },
];

/**
 * Verified engineering certifications plus marketing certification placeholder.
 * @type {Array<{ title: string, issuer: string, year: string, icon: string }>}
 */
export const certifications = [
  { title: "TODO_MARKETING_CERT_1", issuer: "TODO_MARKETING_CERT_ISSUER_1", year: "TODO_YEAR", icon: "bi-megaphone" },
  { title: "Full-Stack Web Development", issuer: "Specialized Training", year: "2023", icon: "bi-award" },
  { title: "Modern Laravel & PHP Architecture", issuer: "Course Certification", year: "2023", icon: "bi-layers" },
  { title: "React & Component Engineering", issuer: "Modern Web Training", year: "2022", icon: "bi-code-square" },
  { title: "Relational Database Design with PostgreSQL", issuer: "Backend Systems", year: "2022", icon: "bi-database" },
];

/**
 * Client testimonials (empty array until verified testimonials are available).
 * @type {Array<{ quote: string, author: string, role: string }>}
 */
export const testimonials = [];

/**
 * Testimonials section wrapper for components.
 */
export const testimonialsSection = {
  heading: "Client Testimonials",
  items: testimonials,
};

/**
 * Contact section copy and subject quick-select options.
 */
export const contactSection = {
  number: "07",
  label: "Contact",
  heading: "Ready to grow your brand or ship your next product?",
  intro: "Whether you need a Social Media Manager to scale your audience, or a Full-Stack / Mobile Developer to build your platform, let's talk.",
  channelsHeading: "Direct Communication Channels",
  availabilityPrefix: "Current Availability:",
  availabilityText: "Accepting social media management retainers (2 spots), paid/content sprints, and full-stack or mobile builds.",
  auditCtaTitle: "Free 15-min audit",
  auditCtaDescription: "Get a quick review of your Instagram, TikTok, or LinkedIn profile with 3 actionable growth wins.",
  auditCtaButton: "Claim Free 15-min Audit",
  formHeading: "Send a Direct Message",
  formSubheading: "Select what you need below and I will reply within 24 hours.",
  needOptions: [
    "Social media management",
    "Content/Ads",
    "Website/Web app",
    "Mobile app",
    "Other",
  ],
  subjectOptions: [
    "Social media management",
    "Content/Ads",
    "Website/Web app",
    "Mobile app",
    "Other",
  ],
};

/**
 * Footer tagline and scroll-to-top label.
 */
export const footerData = {
  tagline: "Social Media Manager & Full-Stack / Mobile Developer.",
  backToTopLabel: "Back to top",
};
