/*
  THE MENU. Change prices here, nowhere else.

  Prices are in thousands of LL: 150 means 150,000 LL.
  28 December 2026: these are averages of other shops and the old menu (see prices/). To be corrected by the owner.
  Other languages take the names from lang/. A name that is missing there is shown in English.
  The dollar price is worked out from "rate".
  To hide something that ran out, add  hide: true  to its line.

  cups    = [small, medium, large]
  bottles = [500 ml, 1 litre]
*/
window.MENU = {
  rate: 90000,                       // 1 $ in LL
  whatsapp: "96179044005",
  phone: "79 044 005",
  instagram: "Al.saha.juices",
  map: "https://maps.app.goo.gl/jVxEaJtkok1Gr7dJ9?g_st=ic",
  address: { ar: "برج البراجنة، نزلة الرسول الأعظم، قرب الحسينية", en: "Burj Al Barajneh, Nazlet Al Rassoul Al Aazam, near the Husseiniyeh" },

  juices: [
    { id: "orange",      ar: "ليمون",        en: "Orange",         cups: [150, 200, 250], bottles: [200, 450] },
    { id: "cocktail",    ar: "كوكتيل عصير",  en: "Cocktail juice", cups: [150, 250, 300], bottles: [300, 550] },
    { id: "chunks",      ar: "كوكتيل شقف",   en: "Fruit chunk cocktail", cups: [300, 400, 500] },
    { id: "strawberry",  ar: "فريز",         en: "Strawberry",     cups: [150, 250, 300], bottles: [300, 550] },
    { id: "mango",       ar: "مانغا",        en: "Mango",          cups: [150, 250, 300], bottles: [250, 550] },
    { id: "avocado",     ar: "أفوكا",        en: "Avocado",        cups: [450, 500, 600], bottles: [450, 950] },
    { id: "pomegranate", ar: "رمان",         en: "Pomegranate",    cups: [300, 400, 500], bottles: [400, 900] },
    { id: "kiwi",        ar: "كيوي",         en: "Kiwi",           cups: [350, 450, 550], bottles: [450, 900] },
    { id: "pineapple",   ar: "أناناس",       en: "Pineapple",      cups: [350, 450, 550], bottles: [400, 750] },
    { id: "guava",       ar: "جوافة",        en: "Guava",          cups: [200, 250, 300], bottles: [250, 500] },
    { id: "banana",      ar: "موز وحليب",    en: "Banana & milk",  cups: [250, 300, 350], bottles: [300, 500] },
    { id: "lemonade",    ar: "ليموناضة",     en: "Lemonade",       cups: [150, 200, 250], bottles: [200, 450] },
    { id: "carrot",      ar: "جزر",          en: "Carrot",         cups: [150, 200, 250], bottles: [250, 450] },
    { id: "apple",       ar: "تفاح",         en: "Apple",          cups: [150, 200, 250], bottles: [200, 450] },
    { id: "jallab",      ar: "جلاب",         en: "Jallab",         cups: [150, 200, 250], bottles: [250, 350] }
  ],

  sections: [
    { id: "crepe", ar: "كريب", en: "Crepes", items: [
      { id: "c-nutella",   ar: "نوتيلا",          en: "Nutella",           price: 450 },
      { id: "c-oreo",      ar: "أوريو",           en: "Oreo",              price: 450 },
      { id: "c-lotus",     ar: "لوتس",            en: "Lotus",             price: 500 },
      { id: "c-kinder",    ar: "كندر",            en: "Kinder",            price: 450 },
      { id: "c-fruit",     ar: "فواكه",           en: "Fruit",             price: 550 },
      { id: "c-pistachio", ar: "بستاشيو مع قشطة", en: "Pistachio & ashta", price: 600 }
    ]},
    { id: "sweets", ar: "بوظة وحلويات باردة", en: "Ice cream & cold sweets", items: [
      { id: "s-ghazl",  ar: "غزل الشايب",    en: "Ghazl El Shayeb",        price: 450 },
      { id: "s-mou",    ar: "شوكولا مو",     en: "Chocolat mou",           price: 400 },
      { id: "s-fresco", ar: "فريسكو",        en: "Fresco",                 cups: [150, 200, 250] },
      { id: "s-scoop",  ar: "بول بوظة",      en: "Ice cream scoop",        price: 100 },
      { id: "s-half",   ar: "نص كيلو بوظة",  en: "Ice cream, half a kilo", price: 600 },
      { id: "s-kilo",   ar: "كيلو بوظة",     en: "Ice cream, one kilo",    price: 1150 }
    ]},
    { id: "ashta", ar: "قشطة وفواكه", en: "Ashta & fruit", items: [
      { id: "a-small", ar: "صحن قشطة صغير", en: "Ashta plate, small", price: 600 },
      { id: "a-large", ar: "صحن قشطة كبير", en: "Ashta plate, large", price: 900 },
      { id: "a-half",  ar: "نص كيلو قشطة",  en: "Ashta, half a kilo", price: 450 },
      { id: "a-kilo",  ar: "كيلو قشطة",     en: "Ashta, one kilo",    price: 850 },
      { id: "a-fruit", ar: "صحن فواكه",     en: "Fruit plate",        byWeight: true }
    ]}
  ]
};
