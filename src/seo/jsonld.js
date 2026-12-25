import { SITE, LOCALES } from '../config/site.js';
import { buildLocalePath } from '../i18n/index.js';
import { getTrustContent } from '../ui/content/trustContent.js';

export function buildJsonLd({ origin, locale, dict, slug = '' }) {
  const pageUrl = `${origin}${buildLocalePath(locale.code, slug)}`;
  const homeUrl = `${origin}${buildLocalePath(locale.code, '')}`;
  const metaObj = dict.meta[slug || 'home'] || dict.meta.home;
  const ogImageUrl = `${origin}${SITE.ogImagePath}`;

  const breadcrumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: SITE.brandName,
      item: homeUrl
    }
  ];

  if (slug) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: metaObj.title.split('—')[0].trim(),
      item: pageUrl
    });
  }

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: SITE.brandName,
      legalName: SITE.developerName,
      alternateName: ['VTech OTP', 'VTechOTP Platform'],
      url: origin,
      logo: {
        '@type': 'ImageObject',
        '@id': `${origin}/#logo`,
        url: `${origin}/assets/brand/icon-512.png`,
        width: 512,
        height: 512
      },
      image: ogImageUrl,
      email: SITE.supportEmail,
      description: dict.entitySummary.text,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: SITE.supportEmail,
          url: SITE.whatsappSupportUrl,
          availableLanguage: LOCALES.map((l) => l.nativeName)
        }
      ],
      sameAs: [
        SITE.webAppUrl,
        SITE.playStoreUrl,
        SITE.telegramBotUrl,
        SITE.telegramChannelUrl,
        SITE.apiDocsUrl
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: origin,
      name: SITE.brandName,
      description: dict.meta.home.description,
      inLanguage: LOCALES.map((l) => l.code),
      publisher: { '@id': `${origin}/#organization` }
    },
    {
      '@type': 'MobileApplication',
      '@id': `${origin}/#android-app`,
      name: SITE.fullName,
      alternateName: 'VTechOTP Android App',
      operatingSystem: 'ANDROID',
      applicationCategory: 'UtilitiesApplication',
      softwareVersion: SITE.version,
      url: SITE.webAppUrl,
      installUrl: SITE.playStoreUrl,
      downloadUrl: SITE.playStoreUrl,
      identifier: SITE.playStorePackage,
      image: ogImageUrl,
      publisher: { '@id': `${origin}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: SITE.playStoreUrl
      },
      sameAs: SITE.playStoreUrl
    },
    {
      '@type': 'WebApplication',
      '@id': `${origin}/#web-app`,
      name: 'VTechOTP Web Dashboard & Developer REST API v1',
      url: SITE.webAppUrl,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      browserRequirements: 'Modern web browser with JavaScript enabled',
      featureList: [
        'Temporary virtual phone numbers across 200+ countries and 500+ platforms',
        '4 multi-server OTP catalogs (V1–V4) with Smart Line Health monitoring',
        '100% atomic automatic refund if no SMS OTP arrives',
        'Disposable Email OTP rental and fresh Gmail accounts',
        'Developer REST API v1 with Bearer auth, Idempotency-Key, and HMAC-SHA256 webhooks',
        'White-label Reseller storefronts with custom domains and /dbadmin Visual Store Builder',
        'Global Crypto (USDT via Heleket & @CryptoBot) and Indonesia QRIS / Bank VA payments'
      ],
      provider: { '@id': `${origin}/#organization` },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        description: 'Free account registration with pay-per-OTP pricing and automatic refunds'
      }
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: metaObj.title,
      description: metaObj.description,
      inLanguage: locale.code,
      dateModified: SITE.lastUpdated,
      isPartOf: { '@id': `${origin}/#website` },
      about: [
        { '@id': `${origin}/#organization` },
        { '@id': `${origin}/#android-app` },
        { '@id': `${origin}/#web-app` }
      ],
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: ogImageUrl,
        width: 1344,
        height: 756
      },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '#entity-summary', '#faq .faq-answer']
      },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` }
    },
    {
      '@type': 'Service',
      '@id': `${origin}/#service`,
      name: 'VTechOTP Global Virtual Phone Numbers & SMS OTP Verification',
      serviceType: 'Cloud SMS OTP Verification & Virtual Phone Numbers',
      provider: { '@id': `${origin}/#organization` },
      areaServed: 'Worldwide',
      availableChannel: [
        { '@type': 'ServiceChannel', serviceUrl: SITE.webAppUrl },
        { '@type': 'ServiceChannel', serviceUrl: SITE.playStoreUrl },
        { '@type': 'ServiceChannel', serviceUrl: SITE.apiDocsUrl }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'VTechOTP Verification Products',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Virtual Phone Numbers for SMS OTP (200+ Countries, Servers V1–V4)'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Disposable Email OTP Rental'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Developer REST API v1 with HMAC-SHA256 Webhooks'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'White-Label OTP Reseller Storefront Platform'
            }
          }
        ]
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbs
    }
  ];

  if (!slug) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${pageUrl}#howto`,
      name: dict.howItWorks.heading,
      totalTime: 'PT1M',
      step: dict.howItWorks.steps.map((s, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: s.title,
        text: s.desc
      }))
    });

    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: dict.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  } else if (slug === 'help') {
    const trust = getTrustContent(locale.code);
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: trust.help.faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph
  }).replace(/</g, '\\u003c');
}
