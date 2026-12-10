import type { MetadataRoute } from 'next';
import { en } from '@/content/locales/en';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.meta.title,
    short_name: 'Al Yamama',
    description: en.meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#6F2A6C',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
