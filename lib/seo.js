import { bakery } from '../data/bakery';

// Метаданные страницы: и для статического HTML (generateMetadata), и для <Head> при переходах.
export function seo({ title, description, path }) {
  const fullTitle = path === '/' ? `${bakery.fullName} — ${bakery.tagline.toLowerCase()}` : `${title} — ${bakery.fullName}`;
  const url = `${bakery.siteUrl}${path === '/' ? '' : path}`;
  const image = `${bakery.siteUrl}/og-image.jpg`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: bakery.fullName,
      title: fullTitle,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: bakery.fullName }],
    },
  };
}

export const pages = {
  home: { path: '/', title: 'Главная', description: bakery.description },
  catalog: {
    path: '/catalog',
    title: 'Каталог',
    description: 'Хлеб на закваске, булочки, пироги, десерты и кофе. Выберите выпечку и оформите заказ на самовывоз или доставку.',
  },
  about: {
    path: '/about',
    title: 'О пекарне',
    description: `История пекарни «${bakery.name}»: хлеб на живой закваске, сдоба на сливочном масле и десерты малыми партиями.`,
  },
  contacts: {
    path: '/contacts',
    title: 'Контакты',
    description: `${bakery.fullName}: ${bakery.city}, ${bakery.address}. Телефон ${bakery.phone}. Часы работы и карта проезда.`,
  },
  order: {
    path: '/order',
    title: 'Оформление заказа',
    description: `Оформите заказ в пекарне «${bakery.name}»: самовывоз или доставка, оплата при получении.`,
  },
  thanks: { path: '/thanks', title: 'Спасибо за заказ', description: `Заказ в пекарне «${bakery.name}» отправлен.` },
  notFound: { path: '/404', title: 'Страница не найдена', description: 'Такой страницы нет. Вернитесь на главную или в каталог.' },
};
