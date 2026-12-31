export type ServiceDetailContent = {
  tagline: string;
  whoItsFor: string[];
  keyBenefits: Array<{ title: string; description: string }>;
  workflow: Array<{ step: string; title: string; description: string }>;
  faqs: Array<{ q: string; a: string }>;
};

const SERVICE_DETAILS_BY_SLUG: Record<string, ServiceDetailContent> = {
  'web-applications': {
    tagline: 'Custom, scalable web platforms built with Next.js, TypeScript, and PostgreSQL.',
    whoItsFor: [
      'Businesses replacing manual spreadsheets with an internal ERP or operations portal',
      'Startups launching a multi-tenant SaaS product with role-based access',
      'Companies needing a fast, SEO-ready website with a custom admin dashboard',
    ],
    keyBenefits: [
      {
        title: 'Clean Relational Data',
        description:
          'Normalized PostgreSQL schemas and Prisma migrations keep your business records accurate and fast.',
      },
      {
        title: 'Responsive & Accessible UI',
        description:
          'Mobile-first interfaces built with React, Next.js App Router, and Tailwind CSS.',
      },
      {
        title: 'Production Security',
        description:
          'Server-side validation, HTTP-only authentication, and strict permission checks on every action.',
      },
    ],
    workflow: [
      { step: '01', title: 'Discovery & Scope', description: 'Map user roles, pages, and core workflows.' },
      { step: '02', title: 'Schema & Architecture', description: 'Design PostgreSQL models and API routes.' },
      { step: '03', title: 'Full-Stack Build', description: 'Implement UI, admin dashboard, and integrations.' },
      { step: '04', title: 'Test & Deploy', description: 'Verify mobile/desktop layouts and launch on Vercel.' },
    ],
    faqs: [
      {
        q: 'Can I edit content myself after launch?',
        a: 'Yes. Every web platform can include a protected /admin dashboard so you can manage projects, services, media, and messages without touching code.',
      },
      {
        q: 'Do you handle domain setup and deployment?',
        a: 'Yes—deployment to Vercel, database hosting on Neon/PostgreSQL, and SSL setup are included.',
      },
    ],
  },
  'mobile-applications': {
    tagline: 'Offline-first Android & iOS applications built with Flutter and React Native.',
    whoItsFor: [
      'Retail & spare-parts businesses needing offline POS and inventory tracking',
      'Service companies managing field staff, orders, or customer bookings on mobile',
      'Founders turning a web SaaS into a fast, native-feel mobile app',
    ],
    keyBenefits: [
      {
        title: 'Offline-First Reliability',
        description:
          'Local SQLite persistence with automatic background sync when internet connectivity returns.',
      },
      {
        title: 'Amharic & English Support',
        description:
          'Built-in localization so your team and customers can use the app in Amharic or English.',
      },
      {
        title: 'Low-End Device Performance',
        description:
          'High-contrast Material 3 layouts with 48+ dp touch targets optimized for everyday Android phones.',
      },
    ],
    workflow: [
      { step: '01', title: 'User Flow & Wireframes', description: 'Plan screens, offline states, and navigation.' },
      { step: '02', title: 'Local & Cloud Sync', description: 'Set up Drift/SQLite and Supabase/PostgreSQL RLS.' },
      { step: '03', title: 'App Development', description: 'Build Flutter UI, POS/ledger logic, and localization.' },
      { step: '04', title: 'Testing & Release', description: 'Test on physical Android devices and prepare release builds.' },
    ],
    faqs: [
      {
        q: 'Will the app still work if the internet goes down?',
        a: 'Yes. Offline-first architecture stores transactions locally and syncs automatically once connectivity is restored.',
      },
      {
        q: 'Can it connect to my existing web backend?',
        a: 'Yes, the app can integrate with your REST API, PostgreSQL, or Supabase backend.',
      },
    ],
  },
  'backend-and-apis': {
    tagline: 'Secure, high-throughput APIs and database systems in Node.js, Laravel, and PostgreSQL.',
    whoItsFor: [
      'Teams needing a reliable REST API for web and mobile clients',
      'Businesses integrating payments, authentication, or real-time WebSocket updates',
      'Legacy systems that need database optimization, security hardening, or refactoring',
    ],
    keyBenefits: [
      {
        title: 'Strict Input Validation',
        description:
          'Every endpoint validates payloads with Zod or Laravel Form Requests and returns clean errors.',
      },
      {
        title: 'Role-Based Access & Auth',
        description:
          'Secure JWT/session auth, password hashing, rate limiting, and audit logging.',
      },
      {
        title: 'Query Performance',
        description:
          'Indexed PostgreSQL/MySQL tables and Redis caching for fast response times under load.',
      },
    ],
    workflow: [
      { step: '01', title: 'API Contract Design', description: 'Define endpoints, payloads, and auth rules.' },
      { step: '02', title: 'Database Modeling', description: 'Create normalized migrations and indexes.' },
      { step: '03', title: 'Implementation & Tests', description: 'Build endpoints with automated validation tests.' },
      { step: '04', title: 'Deploy & Monitor', description: 'Configure production secrets, headers, and logging.' },
    ],
    faqs: [
      {
        q: 'Which backend stacks do you work with?',
        a: 'Next.js Route Handlers/Server Actions, Node.js + Express, Laravel (PHP), Prisma, PostgreSQL, MySQL, and Supabase.',
      },
      {
        q: 'Do you provide API documentation?',
        a: 'Yes, endpoints are documented with clear request/response schemas and Postman collections.',
      },
    ],
  },
  'social-media-management': {
    tagline: 'Consistent brand growth across TikTok, Instagram, Facebook, and LinkedIn.',
    whoItsFor: [
      'Ethiopian and international businesses wanting consistent weekly content without hiring a full in-house team',
      'Brands that need structured content calendars and active community inbox replies',
      'Founders who want clear monthly growth metrics instead of guesswork',
    ],
    keyBenefits: [
      {
        title: 'Planned Content Calendar',
        description:
          'Every post, Reel, and story is scheduled ahead of time around your promotions and goals.',
      },
      {
        title: 'Active Community Management',
        description:
          'Timely replies to DMs and comments so inquiries turn into real customers.',
      },
      {
        title: 'Monthly Growth Reports',
        description:
          'Clear reporting on reach, engagement, follower growth, and top-performing content.',
      },
    ],
    workflow: [
      { step: '01', title: 'Free Discovery Call', description: 'Audit your current pages, audience, and goals.' },
      { step: '02', title: 'Content Calendar', description: 'Build a monthly posting plan and creative themes.' },
      { step: '03', title: 'Publish & Engage', description: 'Post consistently and manage comments/messages.' },
      { step: '04', title: 'Monthly Report', description: 'Review growth numbers and refine next month.' },
    ],
    faqs: [
      {
        q: 'Which platforms do you manage?',
        a: 'TikTok, Instagram, Facebook, Telegram channels, and LinkedIn.',
      },
      {
        q: 'Do I approve posts before they go live?',
        a: 'Yes—you review and approve the content calendar before publishing.',
      },
    ],
  },
  'content-creation-vertical-video': {
    tagline: 'Scroll-stopping 9:16 vertical videos framed for TikTok, Reels, and Shorts.',
    whoItsFor: [
      'Businesses launching products or services that need high-retention short-form video',
      'Brands wanting Amharic and English scripted hooks that stop people from scrolling',
      'Teams looking for one streamlined workflow from script to filming and 9:16 editing',
    ],
    keyBenefits: [
      {
        title: 'Hook-First Scripts',
        description:
          'Every video is scripted before filming with a clear hook, value point, and call-to-action.',
      },
      {
        title: '9:16 Mobile Framing',
        description:
          'Clean vertical framing, crisp captions, and pacing designed specifically for phone screens.',
      },
      {
        title: 'Consistent Brand Visuals',
        description:
          'Matching thumbnails, typography, and brand colors across every video and graphic.',
      },
    ],
    workflow: [
      { step: '01', title: 'Script & Hook Planning', description: 'Write attention-grabbing concepts and talking points.' },
      { step: '02', title: 'Filming Session', description: 'Capture crisp vertical footage and product shots.' },
      { step: '03', title: '9:16 Editing & Captions', description: 'Edit pacing, sound, and on-screen text.' },
      { step: '04', title: 'Review & Post', description: 'Deliver final exports ready for TikTok, Reels, and Ads.' },
    ],
    faqs: [
      {
        q: 'Can videos be produced in Amharic and English?',
        a: 'Yes—scripts, voiceovers, and on-screen captions can be produced in Amharic, English, or both.',
      },
      {
        q: 'Do I keep the raw and edited video files?',
        a: 'Yes, 100% of produced videos and graphics belong to you.',
      },
    ],
  },
  'paid-advertising-meta-tiktok-google': {
    tagline: 'Targeted Meta, TikTok, and Google ad campaigns built to generate leads and sales.',
    whoItsFor: [
      'Businesses ready to scale beyond organic reach with targeted local or global ads',
      'E-commerce and service brands driving traffic to WhatsApp, Telegram, or landing pages',
      'Teams wanting transparent cost-per-lead tracking and creative testing',
    ],
    keyBenefits: [
      {
        title: 'Precision Audience Targeting',
        description:
          'Reach the right buyers by location, interests, lookalikes, and retargeting funnels.',
      },
      {
        title: 'Creative A/B Testing',
        description:
          'Test multiple video hooks and headlines to lower cost per click and cost per lead.',
      },
      {
        title: 'Conversion & Pixel Tracking',
        description:
          'Track real inquiries, calls, and website conversions instead of vanity impressions.',
      },
    ],
    workflow: [
      { step: '01', title: 'Strategy & Audience', description: 'Define campaign objective, offer, and target audience.' },
      { step: '02', title: 'Creative & Pixel Setup', description: 'Prepare ad creatives, copy, and conversion tracking.' },
      { step: '03', title: 'Launch & Optimize', description: 'Monitor daily performance and pause underperforming ads.' },
      { step: '04', title: 'Performance Report', description: 'Deliver clear spend, leads, and ROI breakdown.' },
    ],
    faqs: [
      {
        q: 'Is the ad budget included in your management fee?',
        a: 'Ad spend is paid directly from your own Meta/TikTok/Google ad account so you always control your budget.',
      },
      {
        q: 'Can ads send customers straight to WhatsApp or Telegram?',
        a: 'Yes—campaigns can optimize for website leads, WhatsApp/Messenger chats, or direct calls.',
      },
    ],
  },
};

export function getServiceDetailContent(slug: string, title: string): ServiceDetailContent {
  return (
    SERVICE_DETAILS_BY_SLUG[slug] ?? {
      tagline: `Tailored ${title} solutions engineered for reliability and measurable growth.`,
      whoItsFor: [
        `Businesses looking for dependable ${title} execution`,
        'Teams wanting clear timelines, transparent communication, and measurable outcomes',
        'Founders scaling their digital presence and operations',
      ],
      keyBenefits: [
        {
          title: 'Structured Execution',
          description: 'Clear milestones from initial discovery call through launch and reporting.',
        },
        {
          title: 'Quality & Consistency',
          description: 'Built to match your brand identity, performance standards, and business goals.',
        },
        {
          title: 'Full Ownership',
          description: 'All deliverables, accounts, and assets remain 100% yours.',
        },
      ],
      workflow: [
        { step: '01', title: 'Free Discovery Call', description: 'Clarify your goals and scope.' },
        { step: '02', title: 'Strategy & Plan', description: 'Outline deliverables and timeline.' },
        { step: '03', title: 'Build & Execute', description: 'Deliver high-quality work with updates.' },
        { step: '04', title: 'Review & Optimize', description: 'Measure results and refine.' },
      ],
      faqs: [
        {
          q: `How do we get started with ${title}?`,
          a: 'Send your requirements via the contact form or message on Telegram/WhatsApp for a free discovery call.',
        },
      ],
    }
  );
}
