import { defineCollection, z } from 'astro:content';

// Projects Collection Schema
const projectsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    client: z.string(),
    publishedDate: z.coerce.date(),
    thumbnail: image(),
    previewMedia: image().optional(),
    videoUrl: z.string().url(),
    videoId: z.string(),
    videoPlatform: z.enum(['youtube', 'vimeo']),
    categories: z.array(z.enum(['promo', 'event', 'livestream', 'vr', 'animation', 'corporate'])),
    industry: z.enum(['tech', 'fashion', 'automotive', 'fmcg', 'sport', 'education', 'healthcare', 'other']).optional(),
    featured: z.boolean().default(false),
    featuredOrder: z.number().int().min(1).max(10).optional(),
    excerpt: z.string().min(10).max(150),
    challenge: z.string().optional(),
    solution: z.string().optional(),
    results: z.string().optional(),
    technicalDetails: z.object({
      cameras: z.string().optional(),
      location: z.string().optional(),
      duration: z.string().optional(),
      team: z.string().optional(),
    }).optional(),
    metaDescription: z.string().min(50).max(160).optional(),
  }),
});

// Team Collection Schema
const teamCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    name: z.string(),
    role: z.string(),
    photo: image(),
    bio: z.string().optional(),
    linkedin: z.string().url().optional(),
    instagram: z.string().optional(),
    order: z.number().int().min(1).default(10),
  }),
});

// Clients Collection Schema
const clientsCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    name: z.string(),
    logo: image(),
    website: z.string().url().optional(),
    featured: z.boolean().default(true),
  }),
});

// Services Collection Schema
const servicesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    excerpt: z.string().min(150).max(200),
    benefits: z.array(z.string()).optional(),
    order: z.number().int().min(1),
  }),
});

export const collections = {
  projects: projectsCollection,
  team: teamCollection,
  clients: clientsCollection,
  services: servicesCollection,
};

