import { defineCollection, z } from 'astro:content';

const appsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    publicName: z.string().optional(),
    tagline: z.string(),
    description: z.string(),
    category: z.enum([
      'students',
      'graduates',
      'families',
      'kids',
      'individuals',
      'professionals',
    ]),
    icon: z.string().default('Sparkles'),
    status: z
      .enum(['Live', 'Beta Testing', 'Closed Testing', 'In Development', 'Planned'])
      .default('Planned'),
    features: z.array(z.string()),
    platforms: z.array(z.string()).default(['iOS', 'Android']),
    featured: z.boolean().default(true),
    storeUrl: z.string().url().optional(),
    privacyUrl: z.string().optional(),
    packageId: z.string().optional(),
    badge: z.string().optional(),
    image: z.string().optional(),
  }),
});

const categoriesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    icon: z.string(),
    accentColor: z.string().default('sky'),
    featured: z.boolean().default(true),
    exampleApps: z.array(z.string()),
  }),
});

const bundlesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    description: z.string(),
    category: z.string(),
    appsIncluded: z.array(z.string()),
    featured: z.boolean().default(true),
    status: z.string().default('Planned Collection'),
  }),
});

const labsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    icon: z.string(),
    techTag: z.string(),
    status: z.string().default('Active Exploration'),
  }),
});

export const collections = {
  apps: appsCollection,
  categories: categoriesCollection,
  bundles: bundlesCollection,
  labs: labsCollection,
};
