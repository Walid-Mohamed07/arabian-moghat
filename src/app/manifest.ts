import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'العربية للمغات | Arabian Moghat — Royal Apothecary',
    short_name: 'Arabian Moghat',
    description:
      'المتجر الرسمي للعربية للمغات (Arabian Moghat). مغات الزعفران الملكي، أعشاب التخسيس HERBS 73، بذور SEEDS 25، شاي TEA 99، وسوبيا 99 الفرعونية.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0806',
    theme_color: '#C8A464',
    orientation: 'portrait-primary',
    categories: ['food', 'shopping', 'lifestyle'],
    icons: [
      {
        src: '/images/brand/logo-icon.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
        purpose: 'any',
      },
      {
        src: '/images/brand/logo-icon.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
        purpose: 'maskable',
      },
    ],
  };
}
