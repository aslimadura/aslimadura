import type { FAQItem, HerbalArticle, Product, StoreSettings } from '../types';
import { normalizeWhatsAppNumber } from './commerce';

const SCHEMA_SCRIPT_ID = 'jamu-asli-madura-jsonld';

/**
 * Updates document <title>, <meta name="description">, OpenGraph tags,
 * and injects a single valid JSON-LD Schema.org graph (Organization, LocalBusiness,
 * Product, BreadcrumbList, FAQPage, or Article) without duplicates on SPA navigation.
 */
export function updatePageSeoAndSchema(params: {
  pageTitle: string;
  pageDescription: string;
  storeSettings: StoreSettings;
  activeProduct?: Product | null;
  activeArticle?: HerbalArticle | null;
  faqs?: FAQItem[];
}) {
  if (typeof document === 'undefined') return;

  // 1. Update Document Title
  document.title = params.pageTitle;

  // 2. Update Meta Description & OpenGraph
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', params.pageDescription);
  setMeta('meta[property="og:title"]', params.pageTitle);
  setMeta('meta[property="og:description"]', params.pageDescription);
  setMeta('meta[name="twitter:title"]', params.pageTitle);
  setMeta('meta[name="twitter:description"]', params.pageDescription);

  // 3. Construct JSON-LD Graph
  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-qhya2p52x3gplv7w7q67ns-100038348577.asia-southeast1.run.app';

  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': `${origin}/#organization`,
      name: params.storeSettings.storeName,
      url: origin,
      telephone: `+${normalizeWhatsAppNumber(params.storeSettings.whatsappNumber)}`,
      priceRange: 'Rp 35.000 - Rp 1.790.000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: params.storeSettings.address,
        addressLocality: 'Pamekasan, Madura',
        addressRegion: 'Jawa Timur',
        postalCode: '69315',
        addressCountry: 'ID',
      },
      description:
        'Pusat Resmi Jamu Keraton, Oleh-Oleh Khas & Souvenir Asli Madura berstandar higienis CPOTB dengan warisan tradisi Keraton Sumenep.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Beranda Asli Madura',
          item: origin,
        },
        ...(params.activeProduct
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: params.activeProduct.category,
                item: `${origin}/?category=${encodeURIComponent(params.activeProduct.category)}`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: params.activeProduct.name,
                item: `${origin}/?product=${encodeURIComponent(params.activeProduct.slug)}`,
              },
            ]
          : []),
      ],
    },
  ];

  if (params.activeProduct) {
    const p = params.activeProduct;
    graph.push({
      '@type': 'Product',
      name: p.name,
      description: p.description,
      sku: p.id,
      category: p.subcategory,
      brand: {
        '@type': 'Brand',
        name: params.storeSettings.storeName,
      },
      additionalProperty: p.factSheet.map((f) => ({
        '@type': 'PropertyValue',
        name: f.label,
        value: f.value,
      })),
      offers: {
        '@type': 'Offer',
        priceCurrency: 'IDR',
        price: String(p.price),
        availability:
          p.stock > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        url: `${origin}/?product=${encodeURIComponent(p.slug)}`,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(p.rating),
        reviewCount: String(Math.max(1, p.reviewCount)),
        bestRating: '5',
        worstRating: '1',
      },
    });
  }

  if (params.activeArticle) {
    const a = params.activeArticle;
    graph.push({
      '@type': 'Article',
      headline: a.title,
      abstract: a.tldr,
      author: {
        '@type': 'Person',
        name: a.author,
      },
      datePublished: '2026-11-18',
      publisher: {
        '@id': `${origin}/#organization`,
      },
    });
  }

  if (params.faqs && params.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: params.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const schemaPayload = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  let scriptEl = document.getElementById(
    SCHEMA_SCRIPT_ID
  ) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = SCHEMA_SCRIPT_ID;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaPayload);
}
