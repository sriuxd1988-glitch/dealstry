import { MetadataRoute } from 'next';
import { DEALS, STORES } from '@/data/mock-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dealstry.com';

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/deals`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/stores`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/components`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  // Dynamic deal pages
  const dealRoutes: MetadataRoute.Sitemap = DEALS.map((deal) => ({
    url: `${baseUrl}/deals/${deal.slug}`,
    lastModified: new Date(),
    changeFrequency: 'hourly',
    priority: 0.85,
  }));

  // Dynamic store pages
  const storeRoutes: MetadataRoute.Sitemap = STORES.map((store) => ({
    url: `${baseUrl}/stores/${store.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.75,
  }));

  return [...staticRoutes, ...dealRoutes, ...storeRoutes];
}
