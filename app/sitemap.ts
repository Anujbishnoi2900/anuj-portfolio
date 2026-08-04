import { MetadataRoute } from 'next';

const BASE = 'https://anujdev.site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/#projects`,  lastModified: new Date(), priority: 0.9 },
    { url: `${BASE}/#resume`,    lastModified: new Date(), priority: 0.9 },
    { url: `${BASE}/#services`,  lastModified: new Date(), priority: 0.8 },
    { url: `${BASE}/#contact`,   lastModified: new Date(), priority: 0.8 },
  ];
}
