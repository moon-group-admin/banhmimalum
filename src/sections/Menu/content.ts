export type Lang = 'cs' | 'vi' | 'en' | 'uk'
export type AllergenCode = 'G' | 'L' | 'E' | 'N'
export type CategoryId = 'banhmi' | 'drinks' | 'bubble' | 'extras'

export interface MenuStrings {
  eyebrow: string
  headingStart: string
  headingScript: string
  sub: string
  ingredientsLabel: string
  allergensLabel: string
  orderCta: string
  specialTag: string
  veganTag: string
}

export interface Category {
  id: CategoryId
  emoji: string
  label: Record<Lang, string>
}

export interface MenuItem {
  id: number
  cat: CategoryId
  emoji: string
  price: number
  allergens: AllergenCode[]
  special?: true
  vegan?: true
  name: Record<Lang, string>
  nameVi: string
  description: Record<Lang, string>
  ingredients: Record<Lang, string[]>
}

export const menuStrings: Record<Lang, MenuStrings> = {
  cs: {
    eyebrow: 'Objednat u pultu',
    headingStart: 'Jídelní',
    headingScript: 'Lístek',
    sub: 'Každý den čerstvé — uděláme vám na počkání.',
    ingredientsLabel: 'Složení',
    allergensLabel: 'Alergeny',
    orderCta: 'Objednat přes Wolt →',
    specialTag: 'Speciál',
    veganTag: 'Vegan',
  },
  vi: {
    eyebrow: 'Gọi món tại quầy',
    headingStart: 'Thực',
    headingScript: 'Đơn',
    sub: 'Mỗi ngày đều tươi — làm ngay tại chỗ.',
    ingredientsLabel: 'Thành phần',
    allergensLabel: 'Chất gây dị ứng',
    orderCta: 'Đặt qua Wolt →',
    specialTag: 'Đặc biệt',
    veganTag: 'Chay',
  },
  en: {
    eyebrow: 'Order at the counter',
    headingStart: 'Our',
    headingScript: 'Menu',
    sub: 'Fresh every day — made to order.',
    ingredientsLabel: 'Ingredients',
    allergensLabel: 'Allergens',
    orderCta: 'Order via Wolt →',
    specialTag: 'Special',
    veganTag: 'Vegan',
  },
  uk: {
    eyebrow: 'Замовте у стійки',
    headingStart: 'Наше',
    headingScript: 'Меню',
    sub: 'Свіже щодня — готуємо одразу.',
    ingredientsLabel: 'Склад',
    allergensLabel: 'Алергени',
    orderCta: 'Замовити через Wolt →',
    specialTag: 'Спеціаль',
    veganTag: 'Веган',
  },
}

export const categories: Category[] = [
  { id: 'banhmi', emoji: '🥖', label: { cs: 'Bagety',     vi: 'Bánh Mì',  en: 'Sandwiches', uk: 'Сандвічі'  } },
  { id: 'drinks', emoji: '☕', label: { cs: 'Nápoje',     vi: 'Đồ Uống',  en: 'Drinks',     uk: 'Напої'     } },
  { id: 'bubble', emoji: '🧋', label: { cs: 'Bubble Tea', vi: 'Trà Sữa',  en: 'Bubble Tea', uk: 'Bubble Tea' } },
  { id: 'extras', emoji: '➕', label: { cs: 'Přílohy',    vi: 'Thêm',     en: 'Extras',     uk: 'Додатки'   } },
]

export const allergenNames: Record<Lang, Record<AllergenCode, string>> = {
  cs: { G: 'Lepek',  L: 'Laktóza', E: 'Vejce', N: 'Ořechy' },
  vi: { G: 'Gluten', L: 'Sữa',     E: 'Trứng', N: 'Hạt'    },
  en: { G: 'Gluten', L: 'Lactose', E: 'Eggs',  N: 'Nuts'   },
  uk: { G: 'Глютен', L: 'Лактоза', E: 'Яйця',  N: 'Горіхи' },
}

export const MENU: MenuItem[] = [
  {
    id: 1, cat: 'banhmi', emoji: '🥖', price: 89, allergens: ['G'],
    name:   { cs: 'Bánh Mì Vepřové',   vi: 'Bánh Mì Thịt Heo', en: 'Pork Bánh Mì',    uk: 'Bánh Mì Свинина'   },
    nameVi: 'Bánh Mì Thịt Heo',
    description: {
      cs: 'Konfitované vepřové, kari patě, nakladaná zelenina, koriandr, chilli mayo.',
      vi: 'Thịt heo kho, pa-tê cà ri, đồ chua, ngò rí, sốt mayo ớt.',
      en: 'Braised pork, curry pâté, pickled veg, coriander, chilli mayo.',
      uk: 'Тушкована свинина, каррі паштет, мариновані овочі, коріандр, чилі майо.',
    },
    ingredients: {
      cs: ['Vepřové', 'Kari patě', 'Karotka', 'Daikon', 'Okurka', 'Koriandr', 'Chilli', 'Mayo', 'Bageta'],
      vi: ['Thịt heo', 'Pa-tê cà ri', 'Cà rốt', 'Củ cải', 'Dưa leo', 'Ngò rí', 'Ớt', 'Sốt mayo', 'Bánh mì'],
      en: ['Pork', 'Curry pâté', 'Carrot', 'Daikon', 'Cucumber', 'Coriander', 'Chilli', 'Mayo', 'Baguette'],
      uk: ['Свинина', 'Каррі паштет', 'Морква', 'Дайкон', 'Огірок', 'Коріандр', 'Чилі', 'Майо', 'Багет'],
    },
  },
  {
    id: 2, cat: 'banhmi', emoji: '🍗', price: 89, allergens: ['G'],
    name:   { cs: 'Bánh Mì Kuřecí',    vi: 'Bánh Mì Gà',       en: 'Chicken Bánh Mì', uk: 'Bánh Mì Курка'     },
    nameVi: 'Bánh Mì Gà',
    description: {
      cs: 'Grilované kuřecí s citronovou trávou, nakladaná zelenina, lístky máty, chilli.',
      vi: 'Gà nướng sả, đồ chua, lá bạc hà, ớt tươi.',
      en: 'Lemongrass chicken, pickled veg, mint leaves, fresh chilli.',
      uk: "Куряче з лемонграсом, мариновані овочі, м'ята, свіжий чилі.",
    },
    ingredients: {
      cs: ['Kuřecí', 'Citronová tráva', 'Karotka', 'Daikon', 'Máta', 'Chilli', 'Sójová omáčka', 'Bageta'],
      vi: ['Thịt gà', 'Sả', 'Cà rốt', 'Củ cải', 'Bạc hà', 'Ớt', 'Nước tương', 'Bánh mì'],
      en: ['Chicken', 'Lemongrass', 'Carrot', 'Daikon', 'Mint', 'Chilli', 'Soy sauce', 'Baguette'],
      uk: ["Курка", 'Лемонграс', 'Морква', 'Дайкон', "М'ята", 'Чилі', 'Соєвий соус', 'Багет'],
    },
  },
  {
    id: 3, cat: 'banhmi', emoji: '🥩', price: 95, allergens: ['G'],
    name:   { cs: 'Bánh Mì Hovězí',    vi: 'Bánh Mì Bò',       en: 'Beef Bánh Mì',    uk: 'Bánh Mì Яловичина' },
    nameVi: 'Bánh Mì Bò',
    description: {
      cs: 'Hovězí se sate omáčkou, karotka, daikon, jarní cibulka, pražené arašídy.',
      vi: 'Bò sốt sa tế, cà rốt, củ cải, hành lá, đậu phộng rang.',
      en: 'Beef in sate sauce, carrot, daikon, spring onion, toasted peanuts.',
      uk: 'Яловичина в соусі саті, морква, дайкон, зелена цибуля, смажений арахіс.',
    },
    ingredients: {
      cs: ['Hovězí', 'Sate omáčka', 'Karotka', 'Daikon', 'Jarní cibulka', 'Arašídy', 'Koriandr', 'Bageta'],
      vi: ['Thịt bò', 'Sốt sa tế', 'Cà rốt', 'Củ cải', 'Hành lá', 'Đậu phộng', 'Ngò rí', 'Bánh mì'],
      en: ['Beef', 'Sate sauce', 'Carrot', 'Daikon', 'Spring onion', 'Peanuts', 'Coriander', 'Baguette'],
      uk: ['Яловичина', 'Соус саті', 'Морква', 'Дайкон', 'Цибуля', 'Арахіс', 'Коріандр', 'Багет'],
    },
  },
  {
    id: 4, cat: 'banhmi', emoji: '✨', price: 99, allergens: ['G', 'E'], special: true,
    name:   { cs: 'Bánh Mì Đặc Biệt',  vi: 'Bánh Mì Đặc Biệt', en: 'Bánh Mì Special', uk: 'Bánh Mì Спеціаль'  },
    nameVi: 'Bánh Mì Đặc Biệt',
    description: {
      cs: 'Naše speciálka. Vepřové, patě, vajíčka, nakladaná zelenina, koriandr, chilli mayo.',
      vi: 'Đặc biệt của nhà. Thịt heo, pa-tê, trứng, đồ chua, ngò, sốt mayo ớt.',
      en: 'Our signature. Pork, pâté, egg, pickled veg, coriander, chilli mayo.',
      uk: 'Наш фірмовий. Свинина, паштет, яйце, мариновані овочі, коріандр, чилі майо.',
    },
    ingredients: {
      cs: ['Vepřové', 'Patě', 'Vejce', 'Karotka', 'Daikon', 'Okurka', 'Koriandr', 'Chilli mayo', 'Bageta'],
      vi: ['Thịt heo', 'Pa-tê', 'Trứng', 'Cà rốt', 'Củ cải', 'Dưa leo', 'Ngò rí', 'Sốt mayo ớt', 'Bánh mì'],
      en: ['Pork', 'Pâté', 'Egg', 'Carrot', 'Daikon', 'Cucumber', 'Coriander', 'Chilli mayo', 'Baguette'],
      uk: ['Свинина', 'Паштет', 'Яйце', 'Морква', 'Дайкон', 'Огірок', 'Коріандр', 'Чилі майо', 'Багет'],
    },
  },
  {
    id: 5, cat: 'banhmi', emoji: '🍳', price: 75, allergens: ['G', 'E'],
    name:   { cs: 'Bánh Mì Vajíčkové', vi: 'Bánh Mì Trứng',    en: 'Egg Bánh Mì',     uk: 'Bánh Mì Яйця'      },
    nameVi: 'Bánh Mì Trứng',
    description: {
      cs: 'Smažené vejce, sezamová pasta, nakladaná zelenina, sójová omáčka, chilli.',
      vi: 'Trứng chiên, mè rang, đồ chua, nước tương, ớt.',
      en: 'Fried egg, sesame paste, pickled veg, soy sauce, fresh chilli.',
      uk: 'Смажене яйце, кунжутна паста, мариновані овочі, соєвий соус, чилі.',
    },
    ingredients: {
      cs: ['Vejce', 'Sezamová pasta', 'Karotka', 'Daikon', 'Sójová omáčka', 'Chilli', 'Koriandr', 'Bageta'],
      vi: ['Trứng', 'Mè rang', 'Cà rốt', 'Củ cải', 'Nước tương', 'Ớt', 'Ngò rí', 'Bánh mì'],
      en: ['Egg', 'Sesame paste', 'Carrot', 'Daikon', 'Soy sauce', 'Chilli', 'Coriander', 'Baguette'],
      uk: ['Яйце', 'Кунжутна паста', 'Морква', 'Дайкон', 'Соєвий соус', 'Чилі', 'Коріандр', 'Багет'],
    },
  },
  {
    id: 6, cat: 'banhmi', emoji: '🌱', price: 79, allergens: ['G'], vegan: true,
    name:   { cs: 'Bánh Mì Veggie',    vi: 'Bánh Mì Chay',     en: 'Veggie Bánh Mì',  uk: 'Bánh Mì Веган'     },
    nameVi: 'Bánh Mì Chay',
    description: {
      cs: 'Opékaný tofu, houbová patě, nakladaná zelenina, koriandr, pikantní omáčka.',
      vi: 'Đậu phụ chiên, pa-tê nấm, đồ chua, ngò rí, sốt cay.',
      en: 'Seared tofu, mushroom pâté, pickled veg, coriander, spicy sauce.',
      uk: 'Смажений тофу, грибний паштет, мариновані овочі, коріандр, гострий соус.',
    },
    ingredients: {
      cs: ['Tofu', 'Houbová patě', 'Karotka', 'Daikon', 'Okurka', 'Koriandr', 'Pikantní omáčka', 'Bageta'],
      vi: ['Đậu phụ', 'Pa-tê nấm', 'Cà rốt', 'Củ cải', 'Dưa leo', 'Ngò rí', 'Sốt cay', 'Bánh mì'],
      en: ['Tofu', 'Mushroom pâté', 'Carrot', 'Daikon', 'Cucumber', 'Coriander', 'Spicy sauce', 'Baguette'],
      uk: ['Тофу', 'Грибний паштет', 'Морква', 'Дайкон', 'Огірок', 'Коріандр', 'Гострий соус', 'Багет'],
    },
  },
  {
    id: 7, cat: 'drinks', emoji: '☕', price: 65, allergens: ['L'],
    name:   { cs: 'Vietnamská Káva',   vi: 'Cà Phê Việt Nam',  en: 'Vietnamese Coffee', uk: "В'єтнамська Кава"  },
    nameVi: 'Cà Phê Việt Nam',
    description: {
      cs: 'Silná pražená káva přes led s kondenzovaným mlékem.',
      vi: 'Cà phê phin đậm pha với sữa đặc, dùng với đá.',
      en: 'Strong drip coffee over ice with condensed milk.',
      uk: 'Міцна крапельна кава з льодом і згущеним молоком.',
    },
    ingredients: {
      cs: ['Vietnamská káva', 'Kondenzované mléko', 'Led'],
      vi: ['Cà phê phin', 'Sữa đặc', 'Đá'],
      en: ['Vietnamese drip coffee', 'Condensed milk', 'Ice'],
      uk: ["В'єтнамська кава", 'Згущене молоко', 'Лід'],
    },
  },
  {
    id: 8, cat: 'drinks', emoji: '🫖', price: 45, allergens: [],
    name:   { cs: 'Zelený Čaj',        vi: 'Trà Xanh',         en: 'Green Tea',         uk: 'Зелений Чай'       },
    nameVi: 'Trà Xanh',
    description: {
      cs: 'Čerstvě louhovaný vietnamský zelený čaj, teplý nebo studený.',
      vi: 'Trà xanh Việt Nam pha tươi, dùng nóng hoặc lạnh.',
      en: 'Freshly brewed Vietnamese green tea, hot or cold.',
      uk: "Свіжозаварений в'єтнамський зелений чай, гарячий або холодний.",
    },
    ingredients: {
      cs: ['Zelený čaj', 'Horká voda'],
      vi: ['Trà xanh', 'Nước nóng'],
      en: ['Green tea', 'Hot water'],
      uk: ['Зелений чай', 'Гаряча вода'],
    },
  },
  {
    id: 9, cat: 'drinks', emoji: '🍋', price: 55, allergens: [],
    name:   { cs: 'Limonáda',          vi: 'Nước Chanh',        en: 'Lemonade',          uk: 'Лимонад'           },
    nameVi: 'Nước Chanh',
    description: {
      cs: 'Čerstvá citrusová limonáda se zázvorem a lístky máty.',
      vi: 'Nước chanh tươi với gừng và bạc hà. Mát lạnh.',
      en: 'Fresh citrus lemonade with ginger and mint.',
      uk: "Свіжий лимонад з імбиром і м'ятою.",
    },
    ingredients: {
      cs: ['Citron', 'Limetka', 'Zázvor', 'Máta', 'Cukr', 'Voda'],
      vi: ['Chanh', 'Gừng', 'Bạc hà', 'Đường', 'Nước'],
      en: ['Lemon', 'Lime', 'Ginger', 'Mint', 'Sugar', 'Water'],
      uk: ['Лимон', 'Лайм', 'Імбир', "М'ята", 'Цукор', 'Вода'],
    },
  },
  {
    id: 10, cat: 'bubble', emoji: '🧋', price: 85, allergens: ['L'],
    name:   { cs: 'Bubble Tea Klasik', vi: 'Trà Sữa Trân Châu', en: 'Classic Bubble Tea', uk: 'Класичний Bubble Tea' },
    nameVi: 'Trà Sữa Trân Châu',
    description: {
      cs: 'Čajový základ s mlékem a tapiokovou perlami. Klasická kombinace.',
      vi: 'Trà sữa với trân châu đen. Vị cổ điển.',
      en: 'Tea base with milk and tapioca pearls. The classic.',
      uk: 'Чайна основа з молоком і тапіоковими кульками.',
    },
    ingredients: {
      cs: ['Čaj', 'Mléko', 'Tapiokové perly', 'Cukr'],
      vi: ['Trà', 'Sữa', 'Trân châu', 'Đường'],
      en: ['Tea', 'Milk', 'Tapioca pearls', 'Sugar'],
      uk: ['Чай', 'Молоко', 'Тапіокові кульки', 'Цукор'],
    },
  },
  {
    id: 11, cat: 'bubble', emoji: '🥭', price: 79, allergens: [],
    name:   { cs: 'Bubble Tea Mango',  vi: 'Trà Sữa Xoài',     en: 'Mango Bubble Tea',  uk: 'Bubble Tea Манго'  },
    nameVi: 'Trà Sữa Xoài',
    description: {
      cs: 'Ovocný základ z manga s tapiokovou perlami. Bez mléka.',
      vi: 'Nền xoài tươi với trân châu. Không sữa.',
      en: 'Fresh mango base with tapioca pearls. Dairy-free.',
      uk: 'Основа зі свіжого манго з тапіоковими кульками. Без молока.',
    },
    ingredients: {
      cs: ['Mangové pyré', 'Tapiokové perly', 'Cukr', 'Led'],
      vi: ['Xoài tươi', 'Trân châu', 'Đường', 'Đá'],
      en: ['Mango purée', 'Tapioca pearls', 'Sugar', 'Ice'],
      uk: ['Манго пюре', 'Тапіокові кульки', 'Цукор', 'Лід'],
    },
  },
  {
    id: 12, cat: 'extras', emoji: '🫙', price: 15, allergens: ['G', 'L'],
    name:   { cs: 'Patě',             vi: 'Pa-tê',             en: 'Pâté',              uk: 'Паштет'            },
    nameVi: 'Pa-tê',
    description: {
      cs: 'Domácí kari patě dle receptu mámy.',
      vi: 'Pa-tê cà ri theo công thức của má.',
      en: "House curry pâté from mum's recipe.",
      uk: 'Домашній каррі паштет за рецептом мами.',
    },
    ingredients: {
      cs: ['Játra', 'Máslo', 'Kari', 'Česnek', 'Sůl'],
      vi: ['Gan', 'Bơ', 'Cà ri', 'Tỏi', 'Muối'],
      en: ['Liver', 'Butter', 'Curry', 'Garlic', 'Salt'],
      uk: ['Печінка', 'Масло', 'Каррі', 'Часник', 'Сіль'],
    },
  },
  {
    id: 13, cat: 'extras', emoji: '🥬', price: 10, allergens: [],
    name:   { cs: 'Nakladaná Zelenina', vi: 'Đồ Chua',         en: 'Pickled Vegetables', uk: 'Мариновані Овочі' },
    nameVi: 'Đồ Chua',
    description: {
      cs: 'Vietnamská nakladaná karotka a daikon.',
      vi: 'Cà rốt và củ cải ngâm truyền thống.',
      en: 'Traditional Vietnamese pickled carrot and daikon.',
      uk: 'Традиційні мариновані морква і дайкон.',
    },
    ingredients: {
      cs: ['Karotka', 'Daikon', 'Ocet', 'Cukr', 'Sůl'],
      vi: ['Cà rốt', 'Củ cải', 'Giấm', 'Đường', 'Muối'],
      en: ['Carrot', 'Daikon', 'Vinegar', 'Sugar', 'Salt'],
      uk: ['Морква', 'Дайкон', 'Оцет', 'Цукор', 'Сіль'],
    },
  },
  {
    id: 14, cat: 'extras', emoji: '🌶️', price: 10, allergens: [],
    name:   { cs: 'Chilli Omáčka',    vi: 'Tương Ớt',         en: 'Chilli Sauce',       uk: 'Соус Чилі'        },
    nameVi: 'Tương Ớt',
    description: {
      cs: 'Pálivá omáčka z čerstvých papriček a česneku.',
      vi: 'Sốt ớt tươi với tỏi. Cay xé lưỡi.',
      en: 'Fiery sauce from fresh chillies and garlic.',
      uk: 'Гострий соус зі свіжого перцю та часнику.',
    },
    ingredients: {
      cs: ['Chilli papričky', 'Česnek', 'Ocet', 'Cukr', 'Sůl'],
      vi: ['Ớt tươi', 'Tỏi', 'Giấm', 'Đường', 'Muối'],
      en: ['Fresh chilli', 'Garlic', 'Vinegar', 'Sugar', 'Salt'],
      uk: ['Свіжий чилі', 'Часник', 'Оцет', 'Цукор', 'Сіль'],
    },
  },
]
