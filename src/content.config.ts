import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('تأملات'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z.object({
    nameAr: z.string(),
    nameEn: z.string(),
    shortNameAr: z.string(),
    shortNameEn: z.string(),
    taglineAr: z.string(),
    taglineEn: z.string(),
    summaryAr: z.string(),
    summaryEn: z.string(),
    categoryAr: z.string(),
    categoryEn: z.string(),
    version: z.string().default('1.0.0'),
    updatedDate: z.coerce.date(),
    icon: z.string(),
    accentColor: z.string().default('#1E5C84'),
    offlineReady: z.boolean().default(false),
    featured: z.boolean().default(false),
    order: z.number().default(10),
    platforms: z.array(z.enum(['apk', 'pwa', 'github', 'googlePlay'])),
    links: z.object({
      apkUrl: z.string().url().optional(),
      apkSize: z.string().optional(),
      pwaUrl: z.string().url().optional(),
      githubUrl: z.string().url().optional(),
      googlePlayUrl: z.string().url().optional(),
      googlePlayPlanned: z.boolean().optional(),
    }),
    featuresAr: z.array(z.string()),
    featuresEn: z.array(z.string()),
    installStepsAr: z
      .array(
        z.object({
          platform: z.string(),
          steps: z.array(z.string()),
        })
      )
      .default([]),
    installStepsEn: z
      .array(
        z.object({
          platform: z.string(),
          steps: z.array(z.string()),
        })
      )
      .default([]),
    screenshots: z
      .array(
        z.object({
          src: z.string(),
          altAr: z.string(),
          altEn: z.string(),
        })
      )
      .default([]),
    privacyAr: z.object({
      lastUpdated: z.string(),
      summary: z.string(),
      sections: z.array(
        z.object({
          title: z.string(),
          body: z.string(),
        })
      ),
    }),
    privacyEn: z.object({
      lastUpdated: z.string(),
      summary: z.string(),
      sections: z.array(
        z.object({
          title: z.string(),
          body: z.string(),
        })
      ),
    }),
  }),
});

export const collections = { articles, apps };
