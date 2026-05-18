export interface HeroContent {
  eyebrow: string
  titleDisplay: string
  titleScript: string
  tagline: string
  meta: [string, string, string]
  cta: string
}

export const heroContent: Record<'cs' | 'vi' | 'en' | 'uk', HeroContent> = {
  cs: {
    eyebrow: 'Sapa · Praha · Od 2018',
    titleDisplay: 'Bánh Mì',
    titleScript: 'Má Lúm',
    tagline: 'Poctivá vietnamská banh mi z rukou maminky — každý den čerstvá.',
    meta: ['Čerstvé bagety denně', 'Recept z Hội An', 'SAPA · Praha-Libuš'],
    cta: 'Zobrazit menu →',
  },
  vi: {
    eyebrow: 'Sapa · Praha · Từ 2018',
    titleDisplay: 'Bánh Mì',
    titleScript: 'Má Lúm',
    tagline: 'Bánh mì gia truyền của má — mỗi ngày đều tươi mới.',
    meta: ['Bánh mì tươi mỗi ngày', 'Công thức từ Hội An', 'SAPA · Praha-Libuš'],
    cta: 'Xem thực đơn →',
  },
  en: {
    eyebrow: 'Sapa · Prague · Since 2018',
    titleDisplay: 'Bánh Mì',
    titleScript: 'Má Lúm',
    tagline: "A mother's authentic Vietnamese bánh mì — freshly made every day.",
    meta: ['Fresh baguettes daily', 'Recipe from Hội An', 'SAPA · Praha-Libuš'],
    cta: 'View menu →',
  },
  uk: {
    eyebrow: 'Sapa · Прага · З 2018',
    titleDisplay: 'Bánh Mì',
    titleScript: 'Má Lúm',
    tagline: "Автентичний в'єтнамський bánh mì від мами — свіжий щодня.",
    meta: ['Свіжі багети щодня', 'Рецепт з Хой Ана', 'SAPA · Praha-Libuš'],
    cta: 'Переглянути меню →',
  },
}
