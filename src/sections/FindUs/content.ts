import type { Lang } from '@/composables/useLang'

export interface FindUsStrings {
  eyebrow: string
  headingStart: string
  headingScript: string
  sub: string
  addressLabel: string
  phoneLabel: string
  hoursLabel: string
  orderLabel: string
  hoursValue: string
  instagramMeta: string
  followCta: string
  menuCardTitle: string
  menuCardCta: string
  woltCardTitle: string
  woltCardCta: string
  reviewsCardTitle: string
  reviewsCardSub: string
  facebookCardTitle: string
  facebookCardCta: string
  mapPin: string
}

export const findUsStrings: Record<Lang, FindUsStrings> = {
  cs: {
    eyebrow: 'Kde nás najít',
    headingStart: 'Navštivte',
    headingScript: 'nás.',
    sub: 'Jsme v SAPA tržnici — každý den od 9 do 18 hodin.',
    addressLabel: 'Adresa',
    phoneLabel: 'Telefon',
    hoursLabel: 'Otevírací doba',
    orderLabel: 'Online objednávka',
    hoursValue: 'Po – Ne · 9:00 – 18:00',
    instagramMeta: 'Atmosféra dne',
    followCta: 'Sledovat příběh →',
    menuCardTitle: 'Jídelní lístek',
    menuCardCta: 'Zobrazit menu →',
    woltCardTitle: 'Objednat online',
    woltCardCta: 'Objednat na Wolt →',
    reviewsCardTitle: 'Google hodnocení',
    reviewsCardSub: 'z 5 hvězd',
    facebookCardTitle: 'Facebook',
    facebookCardCta: 'Sledovat →',
    mapPin: '◉ SAPA · Libušská 319/126',
  },
  vi: {
    eyebrow: 'Tìm Chúng Tôi',
    headingStart: 'Ghé thăm',
    headingScript: 'chúng tôi.',
    sub: 'Chúng tôi ở chợ SAPA — mỗi ngày từ 9 đến 18 giờ.',
    addressLabel: 'Địa chỉ',
    phoneLabel: 'Điện thoại',
    hoursLabel: 'Giờ mở cửa',
    orderLabel: 'Đặt hàng online',
    hoursValue: 'T2 – CN · 9:00 – 18:00',
    instagramMeta: 'Không khí mỗi ngày',
    followCta: 'Theo dõi →',
    menuCardTitle: 'Thực đơn',
    menuCardCta: 'Xem thực đơn →',
    woltCardTitle: 'Đặt online',
    woltCardCta: 'Đặt qua Wolt →',
    reviewsCardTitle: 'Đánh giá Google',
    reviewsCardSub: 'trên 5 sao',
    facebookCardTitle: 'Facebook',
    facebookCardCta: 'Theo dõi →',
    mapPin: '◉ SAPA · Libušská 319/126',
  },
  en: {
    eyebrow: 'Find Us',
    headingStart: 'Come visit',
    headingScript: 'us.',
    sub: 'We are at SAPA market — every day from 9 to 18.',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    hoursLabel: 'Opening hours',
    orderLabel: 'Order online',
    hoursValue: 'Mon – Sun · 9:00 – 18:00',
    instagramMeta: 'Atmosphere of the day',
    followCta: 'Follow our story →',
    menuCardTitle: 'Our menu',
    menuCardCta: 'View menu →',
    woltCardTitle: 'Order online',
    woltCardCta: 'Order via Wolt →',
    reviewsCardTitle: 'Google rating',
    reviewsCardSub: 'out of 5 stars',
    facebookCardTitle: 'Facebook',
    facebookCardCta: 'Follow →',
    mapPin: '◉ SAPA · Libušská 319/126',
  },
  uk: {
    eyebrow: 'Як нас знайти',
    headingStart: 'Завітайте',
    headingScript: 'до нас.',
    sub: 'Ми на ринку SAPA — щодня з 9 до 18 години.',
    addressLabel: 'Адреса',
    phoneLabel: 'Телефон',
    hoursLabel: 'Години роботи',
    orderLabel: 'Замовити онлайн',
    hoursValue: 'Пн – Нд · 9:00 – 18:00',
    instagramMeta: 'Атмосфера дня',
    followCta: 'Стежити за нами →',
    menuCardTitle: 'Наше меню',
    menuCardCta: 'Переглянути меню →',
    woltCardTitle: 'Замовити онлайн',
    woltCardCta: 'Замовити через Wolt →',
    reviewsCardTitle: 'Рейтинг Google',
    reviewsCardSub: 'з 5 зірок',
    facebookCardTitle: 'Facebook',
    facebookCardCta: 'Стежити →',
    mapPin: '◉ SAPA · Libušská 319/126',
  },
}
