// Menu + prices transcribed from the Heaven Sweets menu card (IG @heaven.sweets3)

export const CANDIES = [
  { id: "fruit-gummys", name: "Fruit gummy's", category: "gummies", note: "surtido de frutas" },
  { id: "pescositas", name: "Pescositas", category: "gummies", note: "las consentidas" },
  { id: "gushers", name: "Gushers", category: "gummies", note: "explosión de fruta" },
  { id: "sour-strings", name: "Sour strings", category: "gummies", note: "agrias y picositas" },
  { id: "gummy-bears", name: "Gummy bears", category: "gummies", note: "clásicos enchilados" },
  { id: "sugar-mango-gummy", name: "Sugar mango gummy", category: "gummies", note: "azucarado y dulce" },
  { id: "gummy-mango", name: "Gummy mango", category: "gummies", note: "con chilito" },
  { id: "lemon-rings", name: "Lemon rings", category: "gummies", note: "toque cítrico" },
  { id: "peach-rings", name: "Peach rings", category: "gummies", note: "las más pedidas" },
  { id: "watermelon-gummys", name: "Watermelon gummys", category: "gummies", note: "sandía fresca" },
  { id: "gummy-worms", name: "Gummy worms", category: "gummies", note: "para los valientes" },
  { id: "sour-strips", name: "Sour strips", category: "gummies", note: "arcoíris enchilado" },
  { id: "fruit-roll-ups", name: "Fruit roll ups", category: "gummies", note: "rositas de fruta" },
  { id: "starburst", name: "Starburst", category: "gummies", note: "masticables" },
  { id: "skittles", name: "Skittles", category: "gummies", note: "prueba el arcoíris" },
  { id: "cacahuates-sal-limon", name: "Cacahuates w/ sal limón", category: "cacahuates", note: "sal y limón" },
  { id: "cacahuates-fuegos", name: "Cacahuates fuegos", category: "cacahuates", note: "los que pican 🔥" },
  { id: "cacahuates-japoneses", name: "Cacahuates japoneses", category: "cacahuates", note: "crujientes" },
  { id: "cocadas", name: "Cocadas w/ dulce de horchata", category: "tradicionales", note: "coco y horchata" },
  { id: "rellenitos-tamarindo", name: "Rellenitos de tamarindo", category: "tradicionales", note: "tamarindo relleno" },
].map((c) => ({ ...c, img: `/products/${c.id}.jpg` }));

export const CATEGORIES = [
  { id: "gummies", label: "Gomitas & candy", es: "enchiladas o naturales" },
  { id: "cacahuates", label: "Cacahuates", es: "botana con sal y fuego" },
  { id: "tradicionales", label: "Dulces tradicionales", es: "hechos en casa" },
];

export const PACKAGES = [
  {
    id: "party-tray",
    name: "Party Tray",
    price: 40,
    maxCandies: 4,
    tag: "the showstopper",
    desc: "The full spread — a big sectioned tray with your four favorite candies, dressed in chamoy and ready for the party.",
  },
  {
    id: "pink-box",
    name: "Pink Box",
    price: 30,
    maxCandies: 4,
    tag: "gift ready",
    desc: "The signature blush box with a satin bow — pick four candies and make someone's whole week.",
  },
  {
    id: "mini-box",
    name: "Mini Box",
    price: 20,
    maxCandies: 3,
    tag: "little luxury",
    desc: "Same bow, smaller box. Three candies of your choice, perfect as a treat-yourself moment.",
  },
  {
    id: "8oz-container",
    name: "8oz Container",
    price: 10,
    maxCandies: 1,
    tag: "the classic",
    desc: "One candy, one container, fully loaded with chamoy. The way it started.",
  },
  {
    id: "8oz-rimdip",
    name: "8oz Rimdip",
    price: 10,
    maxCandies: 0,
    tag: "for your drinks",
    desc: "Our house chamoy rim dip — rim your cups, micheladas and fruit like a pro.",
  },
  {
    id: "jumbo-bag",
    name: "Jumbo Bag",
    price: 15,
    maxCandies: 2,
    tag: "share size",
    desc: "A jumbo pouch with up to two candies — sealed with the Heaven Sweets sticker.",
  },
  {
    id: "mini-bags",
    name: "Mini Bags",
    price: 5,
    maxCandies: 1,
    tag: "party favors",
    desc: "Little pink pouches, one candy each — favors for birthdays, showers y todo lo demás.",
  },
];

export const PHONE_DISPLAY = "(323) 529-7336";
export const PHONE_SMS = "+13235297336";
export const INSTAGRAM = "https://www.instagram.com/heaven.sweets3";
export const IG_HANDLE = "@heaven.sweets3";
