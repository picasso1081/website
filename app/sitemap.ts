import { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.danspaintgc.com';

  const staticPages = [
    '/',
    '/terms-of-service',
    '/privacy-policy',
    '/disclaimer'
  ];

  const servicePages = [
    '/services/basement-finishing',
    '/services/bathroom-remodeling',
    '/services/deck-building',
    '/services/flooring-installation',
    '/services/interior-exterior-painting',
    '/services/kitchen-remodeling',
    '/services/siding',
    '/services/staircases-railings',
    '/services/sunrooms-additions'
  ];

  const staticUrls = staticPages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
  }));

  const serviceUrls = servicePages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
  }));

  return [...staticUrls, ...serviceUrls];
}