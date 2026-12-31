import { PrismaClient, ProjectType, SkillCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || 'ashenafisileshi7@gmail.com').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!@#';
  const adminName = process.env.ADMIN_NAME || 'Ashenafi Sileshi';

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: 'ADMIN',
    },
  });

  await prisma.profile.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      name: 'Ashenafi Sileshi',
      role: 'Full-Stack Web and Mobile App Developer',
      headline: 'Building the systems businesses run on.',
      heroSentence:
        "I'm Ashenafi Sileshi, a full-stack engineer building ERP platforms, multi-tenant SaaS, and workflow automation that hold up when the edge cases show up.",
      aboutText:
        "I help businesses build and scale the digital systems they run on: ERP platforms, multi-tenant SaaS applications, and the backend automation that ties their tools together.\n\nClients and teams usually come to me with one of three challenges: their operational data lives across multiple fragmented tools that don't synchronize, critical workflows that should be automated are still managed manually, or an application built for early testing starts falling over under real user traffic.\n\nI build the engineering that resolves this: relational database schemas that make sense in PostgreSQL and MySQL, performant backend services in Node.js, Express, and Laravel, and responsive user interfaces in React, Next.js, and Tailwind CSS.\n\nCurrently completing my third year of Software Engineering at Kombolcha Institute of Technology (KIOT), I bridge core computer science principles with practical production execution.",
      photoUrl: '/images/Ashu.jpg',
      location: 'Addis Ababa / Kombolcha, Ethiopia',
      timezone: 'UTC+3',
      availability: 'Available for new projects & roles',
      publicEmail: 'ashenafisileshi7@gmail.com',
      phone: '+251968277909',
      githubUrl: 'https://github.com/ashnafi1426',
      linkedinUrl: 'https://www.linkedin.com/in/ashenafi-sileshi-3736aa362/',
      telegramUrl: 'https://t.me/ashe1426',
      cvUrl: '/cv/Ashenafi_Sileshi_CV.jpg',
      yearsExperience: '3+',
      systemsShipped: '10+',
      clientSatisfaction: '100%',
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
      id: 'singleton',
      siteTitle: 'Ashenafi Sileshi | Full-Stack Web and Mobile App Developer',
      metaDescription:
        'Full-stack web and mobile app developer building scalable web applications, APIs, and modern digital systems. Based in Ethiopia.',
      keywords:
        'Ashenafi Sileshi, Full-Stack Web and Mobile App Developer, Software Engineer, Next.js, React, Node.js, Laravel, PostgreSQL, Ethiopia',
      shareImage: '/images/Ashu.jpg',
      footerText:
        'Engineering full-stack web platforms, scalable APIs, and clean digital experiences.',
      showHero: true,
      showTechStrip: true,
      showAbout: true,
      showProjects: true,
      showSkills: true,
      showProcess: true,
      showResume: true,
      showServices: true,
      showContact: true,
    },
  });

  const projects = [
    {
      title: 'Executive Hotel & Multi-Tenant Hospitality SaaS',
      slug: 'executive-hotel-multi-tenant-saas',
      subtitle: 'Enterprise Hotel Operations, QR Guest Dining & Reservation Platform',
      type: ProjectType.WEB,
      category: 'Fullstack · SaaS',
      statusLabel: 'Enterprise Platform',
      coverImage: '/images/executive-hotel.png',
      summary:
        'A comprehensive multi-tenant hotel and hospitality platform featuring tenant data isolation, QR-driven guest dining, customizable digital menus, automated VAT & service charge calculations, and real-time room reservations.',
      problem:
        'Hospitality venues struggle with disjointed systems for room bookings, dining orders, and guest tracking, often lacking strict tenant data boundaries, dynamic taxation configurations, and seamless QR-based guest routing.',
      myRole: 'Lead Full-Stack Engineer',
      solution:
        'Engineered an end-to-end multi-tenant architecture with hotel-specific data boundaries, contextual QR resolution for rooms and tables, automated cart pricing engines with VAT and service charges, and reservation state tracking with conflict prevention.',
      features: [
        {
          title: '1. Multi-Tenant Management',
          description:
            'Hotel-specific data boundaries, tenant-specific branding, currency, VAT, and service-charge configuration, and tenant-scoped reporting and staff access.',
        },
        {
          title: '2. QR Code and Guest Context',
          description:
            'QR resolution for room, table, and walk-in contexts, room QR association with active reservations where applicable, and guest-facing routing based on resolved QR context.',
        },
        {
          title: '3. Digital Menu',
          description:
            'Menu categories and items, descriptions, images, prices, preparation times, availability toggles, and dietary tags and allergen information where configured.',
        },
        {
          title: '4. Cart and Ordering',
          description:
            'Add/remove items and adjust quantities, support for special instructions, unique order reference tracking, and automated calculation of item subtotal, service charge, VAT, discounts, and final total.',
        },
        {
          title: '5. Room Booking and Reservations',
          description:
            'Browse room options and live availability, capture guest check-in/out details, prevent overlapping reservations, and track reservation lifecycle states.',
        },
      ],
      techStack: ['Laravel', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
      demoUrl: 'https://one-hotel-lemon.vercel.app/',
      sourceUrl: 'https://github.com/ashnafi1426/executive-hotel',
      result: 'Multi-tenant data boundaries, QR guest routing & automated hotel billing',
      featured: true,
      published: true,
      sortOrder: 1,
    },
    {
      title: 'Kera Spare Tracker',
      slug: 'kera-spare-tracker',
      subtitle: 'Offline-First Multi-Tenant SaaS Mobile Application',
      type: ProjectType.MOBILE,
      category: 'Mobile · SaaS',
      statusLabel: 'Mobile Application',
      coverImage: '/images/kera-spare-tracker.jpg',
      summary:
        'Offline-first, multi-tenant (SaaS) mobile application designed specifically for spare parts business owners in Kera, Addis Ababa, Ethiopia.',
      problem:
        'Spare parts business owners in Kera need reliable inventory, stock movement tracking, and POS sales even when internet connectivity is unavailable or on low-end Android smartphones.',
      myRole: 'Lead Mobile & Backend Engineer',
      solution:
        'Built an offline-first Flutter mobile app with Drift (SQLite) local persistence, append-only stock_movements ledger, automatic background sync, Amharic-first localization, and Supabase PostgreSQL with Row Level Security (RLS).',
      features: [
        {
          title: '1. Offline-First Resilience',
          description:
            'All inventory, movements, and sales operate completely offline with automatic background sync when connectivity is restored.',
        },
        {
          title: '2. Amharic-First Localization',
          description:
            'Localized in Amharic by default with optional English switching in settings.',
        },
        {
          title: '3. Multi-Tenant Isolation',
          description:
            "Private inventory management where each owner's data is isolated and protected with Supabase Row Level Security (RLS).",
        },
        {
          title: '4. Ledger-Based Inventory',
          description:
            'Stock quantity is tracked via append-only stock_movements to eliminate race conditions across offline edits.',
        },
        {
          title: '5. Point-of-Sale (POS) & Mobile-First UX',
          description:
            'Instant pricing, automatic profit computation, sale-time pricing snapshots, and high-contrast Material 3 design with 48+ dp touch targets.',
        },
      ],
      techStack: ['Flutter', 'Dart', 'Riverpod', 'Drift (SQLite)', 'Supabase', 'PostgreSQL'],
      demoUrl: null,
      sourceUrl: 'https://github.com/ashnafi1426/Kera-Spare-Tracker-App',
      result: 'Offline-first POS, append-only stock ledger & Amharic-first Material 3 UX',
      featured: true,
      published: true,
      sortOrder: 2,
    },
    {
      title: 'Garage Management SaaS',
      slug: 'garage-management-saas',
      subtitle: 'Enterprise Auto Services & Workflow Platform',
      type: ProjectType.WEB,
      category: 'Fullstack · SaaS',
      statusLabel: 'Live Application',
      coverImage: '/images/graeteee.png',
      summary:
        'A comprehensive garage operations platform automating vehicle repair intake, staff dispatching, service order tracking, and invoice calculation.',
      problem:
        'Auto repair centers often struggle with paper-based job cards, uncoordinated mechanic scheduling, lost parts inventory, and delayed client invoicing.',
      myRole: 'Full-Stack Developer',
      solution:
        'Engineered a centralized system with real-time repair status tracking, role-based staff management, automated parts tracking, and instant PDF receipt generation.',
      features: [],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      demoUrl: 'https://garagefrontend-lime.vercel.app/',
      sourceUrl: 'https://github.com/ashnafi1426/garagefrontend',
      result: 'Automates multi-technician service queues & client billing',
      featured: true,
      published: true,
      sortOrder: 2,
    },
    {
      title: 'Evangadi Community Forum',
      slug: 'evangadi-community-forum',
      subtitle: 'Collaborative Technical Q&A Knowledge Base',
      type: ProjectType.WEB,
      category: 'Fullstack · Community',
      statusLabel: 'In Production',
      coverImage: '/images/evangadi.jpg',
      summary:
        'An interactive community platform enabling developers and students to ask questions, post structured answers, vote, and exchange technical insights.',
      problem:
        'Students and junior engineers needed a focused, community-driven platform without spam to ask questions and get authenticated answers from mentors.',
      myRole: 'Full-Stack Developer',
      solution:
        'Built a fast, authenticated forum with JWT security, PostgreSQL schema with indexed search, categorized threads, and rich markdown answer formatting.',
      features: [],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
      demoUrl: 'https://evangadi-forum-nu-tawny.vercel.app/',
      sourceUrl: 'https://github.com/ashnafi1426/evangadi-forum',
      result: 'Serves hundreds of tech student Q&As with responsive real-time data',
      featured: true,
      published: true,
      sortOrder: 3,
    },
    {
      title: 'Cryptocurrency Market Platform',
      slug: 'cryptocurrency-market-platform',
      subtitle: 'Real-Time Digital Asset Tracker & Analytics',
      type: ProjectType.WEB,
      category: 'FinTech · Real-Time',
      statusLabel: 'Client Project',
      coverImage:
        'https://t3.ftcdn.net/jpg/04/24/53/50/360_F_424535039_f0HgjloFjZodjP0qDErF6HZrVm7qJ7mo.jpg',
      summary:
        'A real-time cryptocurrency platform providing live market price feeds, trend analysis charts, and personal portfolio value tracking.',
      problem:
        'Investors require sub-second live price sync and low-latency charting across multiple exchanges without lagging browser tabs.',
      myRole: 'Full-Stack Engineer',
      solution:
        'Implemented Laravel broadcasting with WebSockets and Redis caching, feeding live price ticks directly into a dynamic React frontend.',
      features: [],
      techStack: ['Laravel', 'React', 'WebSocket', 'Redis', 'MySQL'],
      demoUrl: 'https://onchaintradepro.com',
      sourceUrl: 'https://github.com/ashnafi1426/crypto_websites',
      result: 'Low-latency WebSocket streaming with automated price feeds',
      featured: false,
      published: true,
      sortOrder: 4,
    },
    {
      title: 'Full-Stack E-Commerce Engine',
      slug: 'full-stack-ecommerce-engine',
      subtitle: 'Multi-Category Store with Integrated Checkout',
      type: ProjectType.WEB,
      category: 'Fullstack · E-Commerce',
      statusLabel: 'Completed Platform',
      coverImage: '/images/ecomerce.png',
      summary:
        'A modern full-stack e-commerce experience featuring dynamic product search, persistent shopping cart, user order history, and payment processing.',
      problem:
        'Developing an e-commerce platform that stays responsive under heavy product catalog filters and maintains reliable cart persistence across browser sessions.',
      myRole: 'Full-Stack Developer',
      solution:
        'Built modular REST endpoints with Node.js and PostgreSQL, coupled with an optimized React state architecture and secure payment flow.',
      features: [],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Stripe'],
      demoUrl: 'https://github.com/ashnafi1426/amazone-frontend',
      sourceUrl: 'https://github.com/ashnafi1426/amazone-frontend',
      result: 'End-to-end shopping pipeline with cart and order tracking',
      featured: false,
      published: true,
      sortOrder: 5,
    },
    {
      title: 'Editorial Blog & CMS',
      slug: 'editorial-blog-cms',
      subtitle: 'Content Publishing Platform with Markdown',
      type: ProjectType.WEB,
      category: 'Fullstack · CMS',
      statusLabel: 'Live Application',
      coverImage: '/images/blog.png',
      summary:
        'A modern blogging system featuring rich article drafting, taxonomy categorization, comment threads, and administrative publishing permissions.',
      problem:
        'Writers needed a lightweight publishing platform that does not require bloated third-party CMS engines or slow page rendering.',
      myRole: 'Full-Stack Developer',
      solution:
        'Designed a clean React frontend with fast server-side pagination, user engagement metrics, and an intuitive author dashboard.',
      features: [],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      demoUrl: 'https://blogwebsite55.netlify.app/',
      sourceUrl: 'https://github.com/ashnafi1426/blog-website',
      result: 'Clean typography, fast reader engagement, and author portal',
      featured: false,
      published: true,
      sortOrder: 6,
    },
    {
      title: 'Netflix Streaming Experience',
      slug: 'netflix-streaming-experience',
      subtitle: 'Dynamic Media Catalog & Trailer Explorer',
      type: ProjectType.WEB,
      category: 'Frontend · Media',
      statusLabel: 'Completed Project',
      coverImage: '/images/netflix-project.png',
      summary:
        'A streaming interface featuring real-time movie & series catalog integration, category carousels, and responsive trailer playback.',
      problem:
        'Replicating seamless horizontal scrolling carousels and dynamic modal trailer embedding without causing layout shifts.',
      myRole: 'Frontend Developer',
      solution:
        'Integrated TMDB REST APIs with caching and responsive image handling, paired with smooth video modal playback.',
      features: [],
      techStack: ['React', 'TMDB API', 'Axios', 'Tailwind CSS'],
      demoUrl: 'https://github.com/ashnafi1426/Netflixclonee',
      sourceUrl: 'https://github.com/ashnafi1426/Netflixclonee',
      result: 'Dynamic movie ingestion with high visual fidelity',
      featured: false,
      published: true,
      sortOrder: 7,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: {
        ...project,
        screenshots: {
          create: [
            {
              url: project.coverImage,
              altText: `${project.title} screenshot`,
              sortOrder: 0,
            },
          ],
        },
      },
    });
  }

  const existingServices = await prisma.service.count();
  if (existingServices === 0) {
    await prisma.service.createMany({
      data: [
        {
          title: 'Web Applications',
          shortDescription:
            'End-to-end web applications built from scratch with clean component architecture, scalable APIs, and secure database schemas.',
          clientGets: [
            'Responsive Next.js / React frontend',
            'Role-based authentication & security',
            'Relational database & migrations',
            'Production deployment & monitoring',
          ],
          tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
          icon: 'globe',
          sortOrder: 1,
          visible: true,
        },
        {
          title: 'Mobile Applications',
          shortDescription:
            'Cross-platform mobile apps with smooth native-feel navigation, offline-ready state, and seamless backend synchronization.',
          clientGets: [
            'iOS & Android builds',
            'Clean responsive mobile UI',
            'Push notifications & auth flows',
            'API integration & state sync',
          ],
          tools: ['React Native', 'TypeScript', 'REST APIs', 'PostgreSQL'],
          icon: 'smartphone',
          sortOrder: 2,
          visible: true,
        },
        {
          title: 'Backend and APIs',
          shortDescription:
            'Reliable, performant backend engines using Node.js, Express, and Laravel. Designed for data integrity and high throughput.',
          clientGets: [
            'RESTful & typed API endpoints',
            'PostgreSQL / MySQL schema design',
            'Validation, rate limiting & auth',
            'Automated testing & documentation',
          ],
          tools: ['Node.js', 'Express', 'Laravel', 'PostgreSQL', 'Prisma'],
          icon: 'server',
          sortOrder: 3,
          visible: true,
        },
      ],
    });
  }

  const extraServices = [
    {
      title: 'Social Media Management',
      shortDescription:
        'Consistent brand presence across Instagram, TikTok, Facebook, and LinkedIn with planned calendars, community replies, and monthly growth reports.',
      clientGets: [
        'Monthly content calendar',
        'Page management & scheduling',
        'Community inbox & comment replies',
        'Monthly growth & reach report',
      ],
      tools: ['Meta Business Suite', 'TikTok Studio', 'Analytics'],
      icon: 'layers',
      sortOrder: 4,
      visible: true,
    },
    {
      title: 'Content Creation (Vertical Video)',
      shortDescription:
        'Scroll-stopping 9:16 vertical videos framed for TikTok and Reels—from script & hook planning to filming, editing, and design.',
      clientGets: [
        'Scripts & attention hooks',
        '9:16 filming & video editing',
        'Motion captions & sound sync',
        'Branded visual graphics',
      ],
      tools: ['CapCut', 'Premiere / DaVinci', 'Canva / Figma'],
      icon: 'smartphone',
      sortOrder: 5,
      visible: true,
    },
    {
      title: 'Paid Advertising (Meta, TikTok, Google)',
      shortDescription:
        'ROI-focused ad campaigns on Meta, TikTok, and Google with audience targeting, creative testing, and conversion tracking.',
      clientGets: [
        'Campaign setup & pixel tracking',
        'Audience targeting & retargeting',
        'Ad creative A/B testing',
        'Cost-per-lead optimization',
      ],
      tools: ['Meta Ads Manager', 'TikTok Ads', 'Google Ads'],
      icon: 'globe',
      sortOrder: 6,
      visible: true,
    },
  ];

  for (const svc of extraServices) {
    const existingSvc = await prisma.service.findFirst({
      where: { title: svc.title },
      select: { id: true },
    });
    if (!existingSvc) {
      await prisma.service.create({ data: svc });
    }
  }

  const skills: Array<{
    name: string;
    category: SkillCategory;
    badge: string;
    sortOrder: number;
  }> = [
    { name: 'Page Management', category: SkillCategory.SOCIAL_MEDIA, badge: 'Social Media', sortOrder: 1 },
    { name: 'Content Calendar', category: SkillCategory.SOCIAL_MEDIA, badge: 'Planning', sortOrder: 2 },
    { name: 'Community Replies', category: SkillCategory.SOCIAL_MEDIA, badge: 'Engagement', sortOrder: 3 },
    { name: 'Monthly Growth Reports', category: SkillCategory.SOCIAL_MEDIA, badge: 'Analytics', sortOrder: 4 },
    { name: 'Scripts & Hooks', category: SkillCategory.CONTENT, badge: 'Copywriting', sortOrder: 1 },
    { name: 'Filming & Production', category: SkillCategory.CONTENT, badge: 'Video', sortOrder: 2 },
    { name: '9:16 Video Editing', category: SkillCategory.CONTENT, badge: 'Reels / TikTok', sortOrder: 3 },
    { name: 'Visual Design', category: SkillCategory.CONTENT, badge: 'Creative', sortOrder: 4 },
    { name: 'Meta Ads (FB / IG)', category: SkillCategory.ADVERTISING, badge: 'Paid Social', sortOrder: 1 },
    { name: 'TikTok Ads', category: SkillCategory.ADVERTISING, badge: 'Paid Video', sortOrder: 2 },
    { name: 'Google Ads', category: SkillCategory.ADVERTISING, badge: 'Search & Display', sortOrder: 3 },
    { name: 'Audience Targeting', category: SkillCategory.ADVERTISING, badge: 'Optimization', sortOrder: 4 },
    { name: 'React.js', category: SkillCategory.FRONTEND, badge: 'Core Stack', sortOrder: 1 },
    { name: 'Next.js', category: SkillCategory.FRONTEND, badge: 'App Router', sortOrder: 2 },
    { name: 'TypeScript', category: SkillCategory.FRONTEND, badge: 'Type Safety', sortOrder: 3 },
    { name: 'JavaScript (ES6+)', category: SkillCategory.FRONTEND, badge: 'Core Language', sortOrder: 4 },
    { name: 'Tailwind CSS', category: SkillCategory.FRONTEND, badge: 'Utility Styling', sortOrder: 5 },
    { name: 'HTML5 & Semantic Web', category: SkillCategory.FRONTEND, badge: 'Accessibility', sortOrder: 6 },
    { name: 'Flutter', category: SkillCategory.MOBILE, badge: 'Cross-Platform', sortOrder: 1 },
    { name: 'Dart', category: SkillCategory.MOBILE, badge: 'Mobile Language', sortOrder: 2 },
    { name: 'Android Application Development', category: SkillCategory.MOBILE, badge: 'Mobile', sortOrder: 3 },
    { name: 'React Native', category: SkillCategory.MOBILE, badge: 'Cross-Platform', sortOrder: 4 },
    { name: 'Node.js', category: SkillCategory.BACKEND, badge: 'Runtime', sortOrder: 1 },
    { name: 'Express.js', category: SkillCategory.BACKEND, badge: 'API Framework', sortOrder: 2 },
    { name: 'Laravel (PHP)', category: SkillCategory.BACKEND, badge: 'Full-Stack Framework', sortOrder: 3 },
    { name: 'RESTful API Design', category: SkillCategory.BACKEND, badge: 'Architecture', sortOrder: 4 },
    { name: 'Auth.js & JWT Security', category: SkillCategory.BACKEND, badge: 'Security', sortOrder: 5 },
    { name: 'WebSocket (Real-Time)', category: SkillCategory.BACKEND, badge: 'Event Streaming', sortOrder: 6 },
    { name: 'PostgreSQL', category: SkillCategory.DATABASE, badge: 'Relational', sortOrder: 1 },
    { name: 'Prisma ORM', category: SkillCategory.DATABASE, badge: 'Type-Safe ORM', sortOrder: 2 },
    { name: 'MySQL', category: SkillCategory.DATABASE, badge: 'Relational', sortOrder: 3 },
    { name: 'Supabase', category: SkillCategory.DATABASE, badge: 'BaaS & RLS', sortOrder: 4 },
    { name: 'MongoDB', category: SkillCategory.DATABASE, badge: 'NoSQL', sortOrder: 5 },
    { name: 'Redis', category: SkillCategory.DATABASE, badge: 'Caching', sortOrder: 6 },
    { name: 'Git & GitHub', category: SkillCategory.TOOLS, badge: 'Version Control', sortOrder: 1 },
    { name: 'Postman', category: SkillCategory.TOOLS, badge: 'API Testing', sortOrder: 2 },
    { name: 'Vercel', category: SkillCategory.TOOLS, badge: 'Cloud Deployment', sortOrder: 3 },
    { name: 'Playwright & Vitest', category: SkillCategory.TOOLS, badge: 'Testing', sortOrder: 4 },
  ];

  for (const skill of skills) {
    await prisma.skill.upsert({
      where: { name: skill.name },
      update: {},
      create: { ...skill, visible: true },
    });
  }

  const mediaItems = [
    { filename: 'Ashu.jpg', url: '/images/Ashu.jpg', mimeType: 'image/jpeg', sizeBytes: 120000, altText: 'Ashenafi Sileshi portrait' },
    { filename: 'executive-hotel.png', url: '/images/executive-hotel.png', mimeType: 'image/png', sizeBytes: 240000, altText: 'Executive Hotel SaaS screenshot' },
    { filename: 'kera-spare-tracker.jpg', url: '/images/kera-spare-tracker.jpg', mimeType: 'image/jpeg', sizeBytes: 185000, altText: 'Kera Spare Tracker mobile app screenshot' },
    { filename: 'graeteee.png', url: '/images/graeteee.png', mimeType: 'image/png', sizeBytes: 210000, altText: 'Garage Management SaaS screenshot' },
    { filename: 'evangadi.jpg', url: '/images/evangadi.jpg', mimeType: 'image/jpeg', sizeBytes: 180000, altText: 'Evangadi Community Forum screenshot' },
    { filename: 'ecomerce.png', url: '/images/ecomerce.png', mimeType: 'image/png', sizeBytes: 195000, altText: 'E-Commerce Engine screenshot' },
    { filename: 'blog.png', url: '/images/blog.png', mimeType: 'image/png', sizeBytes: 165000, altText: 'Editorial Blog & CMS screenshot' },
    { filename: 'netflix-project.png', url: '/images/netflix-project.png', mimeType: 'image/png', sizeBytes: 220000, altText: 'Netflix Streaming Experience screenshot' },
    { filename: 'pro.pdf', url: '/cv/pro.pdf', mimeType: 'application/pdf', sizeBytes: 150000, altText: 'Ashenafi Sileshi CV PDF' },
  ];

  for (const item of mediaItems) {
    const existing = await prisma.media.findFirst({
      where: { url: item.url },
      select: { id: true },
    });
    if (!existing) {
      await prisma.media.create({ data: item });
    }
  }

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
