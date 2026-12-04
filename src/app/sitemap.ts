import type { MetadataRoute } from 'next';
import { services } from '@/config/services';
import { navigation, news, site } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navigation.map(({ href }) => href), ...services.map(({ slug }) => `/services/${slug}`), ...news.map(({ slug }) => `/news/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
