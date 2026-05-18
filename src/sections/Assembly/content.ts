import type { Lang } from '@/composables/useLang'

export interface AssemblyIngredient {
  id: string
  emoji: string
  x: number; y: number; r: number
  cx: number; cy: number; rEnd: number
  labelSide: 'left' | 'right'
  nameVi: string
  emojiSize: number
  emojiSizeMob: number
}

export const INGREDIENTS: AssemblyIngredient[] = [
  { id: 'bread',     emoji: '🥖', x:    0, y:   30, r:  -8, cx:   0, cy:   0, rEnd:  -6, labelSide: 'right', nameVi: 'Bánh mì',  emojiSize: 140, emojiSizeMob:  90 },
  { id: 'pate',      emoji: '🫙', x: -260, y: -150, r: -22, cx:   0, cy: -10, rEnd:  -4, labelSide: 'left',  nameVi: 'Pa-tê',    emojiSize:  92, emojiSizeMob:  56 },
  { id: 'meat',      emoji: '🥩', x:  240, y: -130, r:  18, cx: -10, cy:  -8, rEnd:  -2, labelSide: 'right', nameVi: 'Thịt',     emojiSize:  92, emojiSizeMob:  56 },
  { id: 'carrot',    emoji: '🥕', x: -300, y:   60, r: -12, cx:  30, cy:  -2, rEnd:  10, labelSide: 'left',  nameVi: 'Cà rốt',   emojiSize:  92, emojiSizeMob:  56 },
  { id: 'cucumber',  emoji: '🥒', x:  290, y:   80, r:  22, cx: -30, cy:   4, rEnd:  -4, labelSide: 'right', nameVi: 'Dưa leo',  emojiSize:  92, emojiSizeMob:  56 },
  { id: 'coriander', emoji: '🌿', x:   50, y: -210, r: -16, cx:  18, cy: -16, rEnd: -12, labelSide: 'right', nameVi: 'Ngò rí',   emojiSize:  92, emojiSizeMob:  56 },
  { id: 'chilli',    emoji: '🌶️', x:  -90, y: -240, r:  30, cx: -20, cy: -18, rEnd:  28, labelSide: 'left',  nameVi: 'Ớt',       emojiSize:  92, emojiSizeMob:  56 },
  { id: 'sauce',     emoji: '🥫', x:  150, y:  200, r: -20, cx:  24, cy:   8, rEnd:   8, labelSide: 'right', nameVi: 'Sốt',      emojiSize:  92, emojiSizeMob:  56 },
]

export interface AssemblyContent {
  eyebrow: string
  stageTitle: [string, string, string, string]
  stageBodies: [string, string, string, string]
  finalName: string
  finalSub: string
  finalPrice: string
  ingredientNames: Record<string, string>
}

export const assemblyContent: Record<Lang, AssemblyContent> = {
  cs: {
    eyebrow: 'Sestavení',
    stageTitle: ['Kvalitní základ', 'Čerstvé náplně', 'Bylinky & omáčka', 'Naše speciálka'],
    stageBodies: [
      'Každá banh mi začíná čerstvou baguetou — křupavou zvenku, měkkou uvnitř.',
      'Patě, maso a nakladaná zelenina dávají naší banh mi tu pravou chuť.',
      'Koriandr, chilli a omáčka — finální dotek autenticity.',
      'Výsledek: dokonalá Bánh Mì Đặc Biệt za 99 Kč.',
    ],
    finalName: 'Bánh Mì Đặc Biệt',
    finalSub: 'Naše speciálka',
    finalPrice: '99 Kč',
    ingredientNames: {
      bread: 'Bageta', pate: 'Patě', meat: 'Maso', carrot: 'Karotka',
      cucumber: 'Okurka', coriander: 'Koriandr', chilli: 'Chilli', sauce: 'Omáčka',
    },
  },
  vi: {
    eyebrow: 'Cách Làm',
    stageTitle: ['Nền bánh', 'Nhân bánh', 'Rau thơm & sốt', 'Đặc biệt của nhà'],
    stageBodies: [
      'Mỗi chiếc bánh mì bắt đầu từ ổ bánh mì tươi — vỏ giòn, ruột mềm.',
      'Pa-tê, thịt và đồ chua tạo nên hương vị đặc trưng.',
      'Ngò rí, ớt và tương — nét chấm phá cuối cùng.',
      'Kết quả: Bánh Mì Đặc Biệt hoàn hảo với giá 99 Kč.',
    ],
    finalName: 'Bánh Mì Đặc Biệt',
    finalSub: 'Món đặc biệt của nhà',
    finalPrice: '99 Kč',
    ingredientNames: {
      bread: 'Bánh mì', pate: 'Pa-tê', meat: 'Thịt', carrot: 'Cà rốt',
      cucumber: 'Dưa leo', coriander: 'Ngò rí', chilli: 'Ớt', sauce: 'Sốt',
    },
  },
  en: {
    eyebrow: 'Assembly',
    stageTitle: ['The base', 'Fresh fillings', 'Herbs & sauce', 'Our special'],
    stageBodies: [
      'Every bánh mì starts with a fresh baguette — crisp outside, soft inside.',
      'Pâté, meat and pickled vegetables give our bánh mì its signature flavour.',
      'Coriander, chilli and sauce — the final touch of authenticity.',
      'The result: a perfect Bánh Mì Đặc Biệt for 99 Kč.',
    ],
    finalName: 'Bánh Mì Đặc Biệt',
    finalSub: 'Our special',
    finalPrice: '99 Kč',
    ingredientNames: {
      bread: 'Baguette', pate: 'Pâté', meat: 'Meat', carrot: 'Carrot',
      cucumber: 'Cucumber', coriander: 'Coriander', chilli: 'Chilli', sauce: 'Sauce',
    },
  },
  uk: {
    eyebrow: 'Складання',
    stageTitle: ['Основа', 'Свіжі начинки', 'Зелень і соус', 'Наш особливий'],
    stageBodies: [
      "Кожен bánh mì починається зі свіжого багета — хрустким зовні, м'яким всередині.",
      "Паштет, м'ясо і мариновані овочі надають нашому bánh mì фірмового смаку.",
      'Коріандр, чилі і соус — фінальний штрих справжності.',
      'Результат: ідеальний Bánh Mì Đặc Biệt за 99 Kč.',
    ],
    finalName: 'Bánh Mì Đặc Biệt',
    finalSub: 'Наш особливий',
    finalPrice: '99 Kč',
    ingredientNames: {
      bread: 'Багет', pate: 'Паштет', meat: "М'ясо", carrot: 'Морква',
      cucumber: 'Огірок', coriander: 'Коріандр', chilli: 'Чилі', sauce: 'Соус',
    },
  },
}
