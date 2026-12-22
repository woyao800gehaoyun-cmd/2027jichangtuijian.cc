import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const articles = await getCollection('articles');
  const sorted = [...articles].sort((a, b) =>
    b.data.publishedDate.localeCompare(a.data.publishedDate)
  );

  return rss({
    title: `${SITE.brandZh} | ${SITE.brandEn}`,
    description: SITE.homeDescription,
    site: context.site ?? SITE.domain,
    items: sorted.map((entry) => {
      const slug = entry.data.slug ?? entry.id.split('/').pop()?.replace(/\.mdx?$/, '') ?? entry.id;
      return {
        title: entry.data.title,
        description: entry.data.description,
        pubDate: new Date(entry.data.publishedDate),
        link: `/${entry.data.section}/${slug}/`,
      };
    }),
    customData: '<language>zh-cn</language>',
  });
}
