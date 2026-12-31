import { z } from 'zod';

const safeUrl = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith('/')) return true;
      if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(val)) return true;
      try {
        const u = new URL(val);
        return u.protocol === 'http:' || u.protocol === 'https:';
      } catch {
        return false;
      }
    },
    { message: 'Must be a valid http(s) URL, relative path starting with /, or uploaded image' }
  );

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
  totpCode: z.string().trim().optional(),
});

export const passwordResetRequestSchema = z.object({
  email: z.string().trim().email('Enter a valid email address').toLowerCase(),
});

export const passwordResetConfirmSchema = z.object({
  token: z.string().min(10, 'Invalid reset token'),
  newPassword: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[a-z]/, 'Must contain a lowercase letter')
    .regex(/[0-9]/, 'Must contain a number')
    .regex(/[^A-Za-z0-9]/, 'Must contain a special character'),
});

export const projectFeatureSchema = z.object({
  title: z.string().trim().min(1, 'Feature title is required').max(120),
  description: z.string().trim().min(1, 'Feature description is required').max(500),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(140),
  slug: z
    .string()
    .trim()
    .min(2, 'Slug is required')
    .max(140)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers, and hyphens'),
  subtitle: z.string().trim().max(200).optional().default(''),
  type: z.enum(['WEB', 'MOBILE']),
  category: z.string().trim().min(2, 'Category is required').max(80),
  statusLabel: z.string().trim().min(2, 'Status label is required').max(60),
  summary: z.string().trim().min(10, 'Summary must be at least 10 characters').max(2000),
  problem: z.string().trim().min(10, 'Problem statement is required').max(2000),
  myRole: z.string().trim().min(2, 'Your role is required').max(120),
  solution: z.string().trim().min(10, 'Solution is required').max(2000),
  features: z.array(projectFeatureSchema).default([]),
  techStack: z.array(z.string().trim().min(1)).default([]),
  coverImage: safeUrl.refine((v) => v.length > 0, 'Cover image is required'),
  screenshots: z
    .array(
      z.object({
        url: safeUrl.refine((v) => v.length > 0, 'Screenshot URL is required'),
        altText: z.string().trim().max(200).optional().default(''),
        caption: z.string().trim().max(200).optional().default(''),
      })
    )
    .default([]),
  result: z.string().trim().min(2, 'Result / outcome is required').max(400),
  demoUrl: safeUrl.optional().default(''),
  sourceUrl: safeUrl.optional().default(''),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(120),
  shortDescription: z.string().trim().min(10, 'Description is required').max(600),
  clientGets: z.array(z.string().trim().min(1)).min(1, 'Add at least one deliverable'),
  tools: z.array(z.string().trim().min(1)).default([]),
  icon: z.string().trim().min(1).max(60).default('layers'),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  visible: z.boolean().default(true),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required').max(80),
  category: z.enum([
    'FRONTEND',
    'MOBILE',
    'BACKEND',
    'DATABASE',
    'TOOLS',
    'SOCIAL_MEDIA',
    'CONTENT',
    'ADVERTISING',
  ]),
  badge: z.string().trim().max(60).optional().default(''),
  icon: z.string().trim().max(60).optional().default(''),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  visible: z.boolean().default(true),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(100),
  role: z.string().trim().min(2, 'Role is required').max(120),
  headline: z.string().trim().min(5, 'Headline is required').max(200),
  heroSentence: z.string().trim().min(10, 'Hero sentence is required').max(500),
  aboutText: z.string().trim().min(20, 'About text is required').max(5000),
  photoUrl: safeUrl.refine((v) => v.length > 0, 'Photo URL is required'),
  location: z.string().trim().min(2, 'Location is required').max(120),
  timezone: z.string().trim().min(2).max(40),
  availability: z.string().trim().min(2).max(120),
  publicEmail: z.string().trim().email('Valid public email is required'),
  phone: z.string().trim().max(40).optional().default(''),
  githubUrl: safeUrl.optional().default(''),
  linkedinUrl: safeUrl.optional().default(''),
  telegramUrl: safeUrl.optional().default(''),
  cvUrl: safeUrl.optional().default(''),
  yearsExperience: z.string().trim().max(20).default('3+'),
  systemsShipped: z.string().trim().max(20).default('10+'),
  clientSatisfaction: z.string().trim().max(20).default('100%'),
});

export const siteSettingsSchema = z.object({
  siteTitle: z.string().trim().min(3).max(140),
  metaDescription: z.string().trim().min(10).max(320),
  keywords: z.string().trim().max(400),
  shareImage: safeUrl.refine((v) => v.length > 0, 'Share image is required'),
  footerText: z.string().trim().min(5).max(300),
  showHero: z.boolean(),
  showTechStrip: z.boolean(),
  showAbout: z.boolean(),
  showProjects: z.boolean(),
  showSkills: z.boolean(),
  showProcess: z.boolean(),
  showResume: z.boolean(),
  showServices: z.boolean(),
  showContact: z.boolean(),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  projectType: z.string().trim().max(80).optional().default(''),
  budget: z.string().trim().max(80).optional().default(''),
  subject: z.string().trim().max(160).optional().default(''),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  website: z.string().max(0).optional(), // honeypot
});

export const accountEmailSchema = z.object({
  email: z.string().trim().email('Enter a valid email').toLowerCase(),
  currentPassword: z.string().min(1, 'Current password is required'),
});

export const accountPasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(10, 'Password must be at least 10 characters')
    .regex(/[A-Z]/, 'Must contain an uppercase letter')
    .regex(/[a-z]/, 'Must contain a lowercase letter')
    .regex(/[0-9]/, 'Must contain a number')
    .regex(/[^A-Za-z0-9]/, 'Must contain a special character'),
});
