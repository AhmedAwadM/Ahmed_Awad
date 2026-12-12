import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { withBase } from '../i18n/translations';

export async function GET(context: APIContext) {
  const articles = SITE.launchingSoon
    ? []
    : (await getCollection('articles', ({ data }) => !data.draft)).sort(
        (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
      );

  return rss({
    title: `${SITE.nameAr} — ${SITE.mottoAr}`,
    description: SITE.taglineAr,
    site: context.site || 'https://ahmedawadm.github.io',
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.pubDate,
      description: article.data.description,
      link: withBase(`/articles/${article.id}/`),
      categories: [article.data.category, ...article.data.tags],
    })),
    customData: '<language>ar</language>',
  });
}
