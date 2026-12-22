import { SITE } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandZh,
    alternateName: SITE.brandEn,
    url: `${SITE.domain}/`,
    logo: `${SITE.domain}/favicon.svg`,
    description: SITE.homeDescription,
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandZh,
    alternateName: SITE.brandEn,
    url: `${SITE.domain}/`,
    inLanguage: 'zh-CN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.domain}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.domain}${item.url}`,
    })),
  };
}

export function buildArticleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  publishedDate: string;
  updatedDate?: string;
  section: string;
  keywords?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    inLanguage: 'zh-CN',
    articleSection: opts.section,
    keywords: opts.keywords?.join(', '),
    datePublished: opts.publishedDate,
    dateModified: opts.updatedDate ?? opts.publishedDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': opts.url.startsWith('http') ? opts.url : `${SITE.domain}${opts.url}`,
    },
    author: {
      '@type': 'Organization',
      name: SITE.brandZh,
      url: `${SITE.domain}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.brandZh,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/favicon.svg`,
      },
    },
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListJsonLd(
  name: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${SITE.domain}${item.url}`,
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}
