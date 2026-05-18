export interface AboutStat {
  value?: number
  decimals?: number
  suffix?: string
  icon?: string
  label: string
}

export interface AboutContent {
  eyebrow: string
  headingStart: string
  headingScript: string
  story: string
  stats: [AboutStat, AboutStat, AboutStat]
}

export const aboutContent: Record<'cs' | 'vi' | 'en' | 'uk', AboutContent> = {
  cs: {
    eyebrow: 'Náš Příběh',
    headingStart: 'Máma s',
    headingScript: 'láskyplnou péčí.',
    story:
      'Bánh Mì Má Lúm vzniklo z touhy přinést do Prahy skutečnou chuť domova. Naše máma přivezla recept přes tisíce kilometrů — z Hội An do srdce pražské SAPA. Každá banh mi je sestavena ručně, s láskou a úctou k tradici.',
    stats: [
      { value: 1000, suffix: '+', label: 'bánh mì / měsíc' },
      { value: 4.8, decimals: 1, suffix: '★', label: 'hodnocení' },
      { icon: '❤', label: 'Rodinný recept' },
    ],
  },
  vi: {
    eyebrow: 'Câu Chuyện Của Chúng Tôi',
    headingStart: 'Má làm với',
    headingScript: 'tình yêu thương.',
    story:
      'Bánh Mì Má Lúm ra đời từ khao khát mang hương vị quê nhà đến Praha. Má mang theo công thức từ Hội An qua hàng nghìn cây số — đến tận trái tim SAPA. Mỗi chiếc bánh mì đều được làm thủ công, với tình yêu và sự trân trọng truyền thống.',
    stats: [
      { value: 1000, suffix: '+', label: 'bánh mì / tháng' },
      { value: 4.8, decimals: 1, suffix: '★', label: 'đánh giá' },
      { icon: '❤', label: 'Công thức gia truyền' },
    ],
  },
  en: {
    eyebrow: 'Our Story',
    headingStart: 'Mum cooks with',
    headingScript: 'loving care.',
    story:
      'Bánh Mì Má Lúm was born from a desire to bring the true taste of home to Prague. Our mum carried the recipe across thousands of kilometres — from Hội An to the heart of SAPA. Every bánh mì is assembled by hand, with love and respect for tradition.',
    stats: [
      { value: 1000, suffix: '+', label: 'bánh mì / month' },
      { value: 4.8, decimals: 1, suffix: '★', label: 'rating' },
      { icon: '❤', label: 'Family recipe' },
    ],
  },
  uk: {
    eyebrow: 'Наша Історія',
    headingStart: 'Мама готує з',
    headingScript: "любов'ю та турботою.",
    story:
      "Bánh Mì Má Lúm народився з бажання привезти справжній смак дому до Праги. Наша мама перевезла рецепт через тисячі кілометрів — з Хой Ана до серця SAPA. Кожен bánh mì складається вручну, з любов'ю та повагою до традицій.",
    stats: [
      { value: 1000, suffix: '+', label: 'bánh mì / місяць' },
      { value: 4.8, decimals: 1, suffix: '★', label: 'рейтинг' },
      { icon: '❤', label: 'Сімейний рецепт' },
    ],
  },
}
