// Testdata med samme form som API (se src/backend/models/Dish.ts og ScheduleEntry.ts).

// Byttes ut med fetch fra /api/admin/... når databasen kjører på PC-en.

export const retter = [
  {
    id: 1,
    name: "Lasagne",
    description: null,
    price: "89.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
      { id: 3, name: "Egg" },
    ],
  },
  {
    id: 2,
    name: "Fiskesuppe",
    description: null,
    price: "79.00",
    allergens: [
      { id: 4, name: "Fisk" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 3,
    name: "Kyllingwok",
    description: null,
    price: "95.00",
    allergens: [
      { id: 5, name: "Soya" },
      { id: 1, name: "Gluten" },
      { id: 6, name: "Sesam" },
    ],
  },
  {
    id: 4,
    name: "Taco",
    description: null,
    price: "89.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 5,
    name: "Pizza",
    description: null,
    price: "85.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 6,
    name: "Grønnsakssuppe",
    description: null,
    price: "69.50",
    allergens: [{ id: 7, name: "Selleri" }],
  },
  {
    id: 7,
    name: "Vegetarlasagne",
    description: null,
    price: "85.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 8,
    name: "Kyllingsalat",
    description: null,
    price: "79.00",
    allergens: [
      { id: 3, name: "Egg" },
      { id: 8, name: "Sennep" },
    ],
  },
  {
    id: 9,
    name: "Laks med poteter",
    description: null,
    price: "99.00",
    allergens: [{ id: 4, name: "Fisk" }],
  },
  {
    id: 10,
    name: "Pastasalat",
    description: null,
    price: "75.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 3, name: "Egg" },
    ],
  },
  {
    id: 11,
    name: "Burrito",
    description: null,
    price: "95.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
      { id: 6, name: "Sesam" },
    ],
  },
  {
    id: 12,
    name: "Burger",
    description: null,
    price: "109.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
      { id: 6, name: "Sesam" },
    ],
  },
  {
    id: 13,
    name: "Hashbrown",
    description: null,
    price: "35.00",
    allergens: [],
  },
];

// Hvilke dager rettene serveres (weekday: 1 = mandag ... 7 = søndag)
export const retterPlan = [
  { scheduledId: 1, itemId: 1, name: "Lasagne", weekday: 1 },
  { scheduledId: 2, itemId: 2, name: "Fiskesuppe", weekday: 2 },
  { scheduledId: 3, itemId: 3, name: "Kyllingwok", weekday: 3 },
  { scheduledId: 4, itemId: 6, name: "Grønnsakssuppe", weekday: 3 },
  { scheduledId: 5, itemId: 4, name: "Taco", weekday: 4 },
  { scheduledId: 6, itemId: 5, name: "Pizza", weekday: 5 },
  { scheduledId: 7, itemId: 6, name: "Grønnsakssuppe", weekday: 1 },
  { scheduledId: 8, itemId: 5, name: "Pizza", weekday: 2 },
  { scheduledId: 9, itemId: 2, name: "Fiskesuppe", weekday: 4 },
  { scheduledId: 10, itemId: 1, name: "Lasagne", weekday: 5 },
];
// Ukens meny: egne retter, flere per dag.)
export const ukensPlan = [
  { scheduledId: 1, itemId: 7, name: "Vegetarlasagne", weekday: 1 },
  { scheduledId: 2, itemId: 8, name: "Kyllingsalat", weekday: 1 },
  { scheduledId: 3, itemId: 9, name: "Laks med poteter", weekday: 2 },
  { scheduledId: 4, itemId: 10, name: "Pastasalat", weekday: 2 },
  { scheduledId: 5, itemId: 10, name: "Pastasalat", weekday: 3 },
  { scheduledId: 6, itemId: 12, name: "Burger", weekday: 3 },
  { scheduledId: 7, itemId: 11, name: "Burrito", weekday: 4 },
  { scheduledId: 8, itemId: 8, name: "Kyllingsalat", weekday: 4 },
  { scheduledId: 9, itemId: 12, name: "Burger", weekday: 5 },
  { scheduledId: 10, itemId: 13, name: "Hashbrown", weekday: 5 },
];

// Hot snacks, samme form som API (HotSnack.ts)
export const hotSnacks = [
  {
    id: 1,
    name: "Toast skinke og ost",
    description: null,
    price: "45.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 2,
    name: "Pizzabit",
    description: null,
    price: "35.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
  {
    id: 3,
    name: "Pølse i brød",
    description: null,
    price: "30.00",
    allergens: [
      { id: 1, name: "Gluten" },
      { id: 2, name: "Melk" },
    ],
  },
];

// Hvilke dager hot snacks serveres (weekday: 1 = mandag ... 7 = søndag)
export const hotSnackPlan = [
  { scheduledId: 1, itemId: 1, name: "Toast skinke og ost", weekday: 1 },
  { scheduledId: 2, itemId: 1, name: "Toast skinke og ost", weekday: 2 },
  { scheduledId: 3, itemId: 1, name: "Toast skinke og ost", weekday: 3 },
  { scheduledId: 4, itemId: 1, name: "Toast skinke og ost", weekday: 4 },
  { scheduledId: 5, itemId: 1, name: "Toast skinke og ost", weekday: 5 },
  { scheduledId: 6, itemId: 2, name: "Pizzabit", weekday: 1 },
  { scheduledId: 7, itemId: 2, name: "Pizzabit", weekday: 3 },
  { scheduledId: 8, itemId: 2, name: "Pizzabit", weekday: 5 },
  { scheduledId: 9, itemId: 3, name: "Pølse i brød", weekday: 2 },
  { scheduledId: 10, itemId: 3, name: "Pølse i brød", weekday: 4 },
];

// hjemme uten database: lager testdata i samme form som /api
export function lagSkjermTestdata() {
  // 1 = mandag... 7 = søndag. getDay() gir 0 for søndag, derfor || 7
  const idag = new Date().getDay() || 7;

  // Gjør en rad fra planen om til en rett slik /api sender den (allergener som tekst)
  function lagRett(rad, liste) {
    const rett = liste.find((element) => element.id === rad.itemId);
    return {
      scheduledId: rad.scheduledId,
      weekday: rad.weekday,
      id: rett.id,
      name: rett.name,
      description: rett.description,
      price: rett.price,
      allergens: rett.allergens.map((allergen) => allergen.name),
    };
  }

  const ukensRetter = retterPlan.map((rad) => lagRett(rad, retter));
  const ukensSnacks = hotSnackPlan.map((rad) => lagRett(rad, hotSnacks));

  return {
    weekday: idag,
    todaysDishes: ukensRetter.filter((rett) => rett.weekday === idag),
    todaysSnacks: ukensSnacks.filter((rett) => rett.weekday === idag),
    weeklyDishes: ukensRetter,
  };
}

// Allergener, samme form som /api/admin/allergens (id 1–8 er de som brukes i rettene over)
export const allergener = [
  { id: 1, name: "Gluten", description: "Hvete, rug, bygg og havre" },
  { id: 2, name: "Melk", description: "Melk og melkeprodukter, også laktose" },
  { id: 3, name: "Egg", description: "Egg og eggprodukter" },
  { id: 4, name: "Fisk", description: "Fisk og fiskeprodukter" },
  { id: 5, name: "Soya", description: "Soyabønner og soyaprodukter" },
  { id: 6, name: "Sesam", description: "Sesamfrø" },
  { id: 7, name: "Selleri", description: "Selleri og sellerirot" },
  { id: 8, name: "Sennep", description: "Sennep og sennepsfrø" },
  { id: 9, name: "Peanøtter", description: "Peanøtter og peanøttprodukter" },
  { id: 10, name: "Nøtter", description: "Mandel, hasselnøtt, valnøtt, cashew m.fl." },
  { id: 11, name: "Skalldyr", description: "Reker, krabbe og hummer" },
  { id: 12, name: "Bløtdyr", description: "Blåskjell, østers og blekksprut" },
  { id: 13, name: "Lupin", description: "Lupinfrø og lupinmel" },
  { id: 14, name: "Sulfitt", description: "Svoveldioksid og sulfitter over 10 mg/kg" },
];
