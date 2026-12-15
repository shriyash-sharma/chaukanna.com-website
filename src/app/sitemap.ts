import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/branding';
import { LOCATIONS } from '@/data/locations';
import { getAllBlogPosts } from '@/data/blogPosts';
import { services } from '@/data/services';
import { PROJECTS } from '@/data/projects';
import { SERVICE_AREAS } from '@/data/serviceAreas';
import {
  FIRE_SAFETY_PHOTOS,
  INSTALLATION_PHOTOS,
  INSTALLATION_SECTIONS,
} from '@/data/installations';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/about/technology',
    '/services',
    '/contact',
    '/blog',
    '/projects',
    '/service-areas',
    '/cctv-cost-calculator',
    '/book-site-survey',
    '/faqs',
    '/reviews',
    '/home-security-tips',
    '/cctv-installation-guide',
    '/privacy-policy',
    '/terms-of-service',
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${SITE.url}${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const locationRoutes = LOCATIONS.map((l) => ({
    url: `${SITE.url}${l.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const projectRoutes = PROJECTS.map((p) => {
    const images = Array.from(
      new Set([p.image, ...(p.gallery ?? [])].filter((src) => src.startsWith('/installations/'))),
    ).map((src) => `${SITE.url}${src}`);
    return {
      url: `${SITE.url}/projects/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: images.length ? 0.75 : 0.7,
      ...(images.length ? { images } : {}),
    };
  });

  const serviceAreaRoutes = SERVICE_AREAS.map((a) => ({
    url: `${SITE.url}/service-areas/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogRoutes = getAllBlogPosts().map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
    ...(post.image.startsWith('/installations/')
      ? { images: [`${SITE.url}${post.image}`] }
      : {}),
  }));

  const pageImages: Record<string, string[]> = {
    [SITE.url]: INSTALLATION_SECTIONS.map((section) => `${SITE.url}${section.cover.src}`),
    [`${SITE.url}/projects`]: INSTALLATION_PHOTOS.map((photo) => `${SITE.url}${photo.src}`),
    [`${SITE.url}/cctv-installation`]: INSTALLATION_SECTIONS.filter((section) => section.id !== 'fire')
      .flatMap((section) => section.photos)
      .map((photo) => `${SITE.url}${photo.src}`),
    [`${SITE.url}/fire-alarm-systems`]: FIRE_SAFETY_PHOTOS.map((photo) => `${SITE.url}${photo.src}`),
  };

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...projectRoutes,
    ...serviceAreaRoutes,
    ...blogRoutes,
  ].map((entry) =>
    pageImages[entry.url] ? { ...entry, images: pageImages[entry.url] } : entry,
  );
}
