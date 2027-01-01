export type MenuCategory =
  | 'Burgers'
  | 'Pizza'
  | 'Pasta'
  | 'Sides'
  | 'Desserts'
  | 'Beverages';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Burgers',
  'Pizza',
  'Pasta',
  'Sides',
  'Desserts',
  'Beverages',
];

export type DishTag = "Bestseller" | "Chef's Special" | "New Drop" | "Spicy" | "Vegetarian";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image?: string;
  imagePosition?: string;
  beverageVariant?: 'negroni' | 'yuzu' | 'espresso' | 'hibiscus' | 'cola';
  tag?: DishTag;
  prepTime: string;
  calories: string;
  ingredients: string[];
  spicyLevel?: 0 | 1 | 2 | 3;
}

export const ASSETS = {
  heroBurger: '/src/assets/images/hero_signature_burger_1798358083456.jpg',
  pizza: '/src/assets/images/dish_woodfired_pizza_1798358086479.jpg',
  pasta: '/src/assets/images/dish_spicy_rigatoni_1798358086103.jpg',
  sides: '/src/assets/images/dish_sides_feast_1798358088411.jpg',
  dessert: '/src/assets/images/dish_dessert_shake_1798358086777.jpg',
  interior: '/src/assets/images/restaurant_interior_editorial_1798358088429.jpg',
} as const;

export const MENU_ITEMS: MenuItem[] = [
  // BURGERS
  {
    id: 'double-crave-smash',
    name: 'The Double Crave Smash',
    category: 'Burgers',
    description:
      'Two lacy dry-aged wagyu patties, double aged cheddar, charred shallot jam, pickled red chili, and smoky tomato relish on toasted sesame brioche.',
    price: 18.5,
    image: ASSETS.heroBurger,
    imagePosition: '62% 52%',
    tag: 'Bestseller',
    prepTime: '12 min',
    calories: '860 kcal',
    ingredients: ['Dry-Aged Wagyu', '24-Month Cheddar', 'Pickled Fresno Chili', 'Tomato Relish', 'Sesame Brioche'],
    spicyLevel: 1,
  },
  {
    id: 'ember-wagyu-stack',
    name: 'Ember & Bone Marrow Stack',
    category: 'Burgers',
    description:
      'Wood-charred chuck and short-rib blend glazed in smoked bone marrow butter, crisp onion strings, black garlic aioli, and gruyere.',
    price: 21.0,
    image: ASSETS.heroBurger,
    imagePosition: '58% 60%',
    tag: "Chef's Special",
    prepTime: '15 min',
    calories: '940 kcal',
    ingredients: ['Short-Rib Blend', 'Bone Marrow Butter', 'Gruyere', 'Black Garlic Aioli', 'Crispy Shallots'],
    spicyLevel: 0,
  },
  {
    id: 'hot-honey-cluck',
    name: 'Chili Honey Crisp Chicken',
    category: 'Burgers',
    description:
      'Buttermilk-brined chicken thigh tossed in house Calabrian chili honey, shaved fennel slaw, and tangy house dill pickles on brioche.',
    price: 16.5,
    image: ASSETS.sides,
    imagePosition: '76% 64%',
    tag: 'New Drop',
    prepTime: '12 min',
    calories: '790 kcal',
    ingredients: ['Crispy Chicken Thigh', 'Calabrian Chili Honey', 'Fennel Slaw', 'Dill Pickles', 'Brioche Bun'],
    spicyLevel: 2,
  },
  {
    id: 'smoked-mushroom-melt',
    name: 'Charred Maitake Melt',
    category: 'Burgers',
    description:
      'Oak-smoked maitake mushroom cluster pressed crisp with melted fontina, roasted tomato butter, pickled mustard seed, and baby arugula.',
    price: 15.5,
    image: ASSETS.heroBurger,
    imagePosition: '54% 48%',
    tag: 'Vegetarian',
    prepTime: '11 min',
    calories: '640 kcal',
    ingredients: ['Smoked Maitake', 'Fontina Cheese', 'Tomato Butter', 'Pickled Mustard Seed', 'Arugula'],
    spicyLevel: 0,
  },

  // PIZZA
  {
    id: 'diavola-burrata',
    name: 'Diavola & Torn Burrata',
    category: 'Pizza',
    description:
      '72-hour fermented sourdough crust blistered in our oak oven, crushed San Marzano tomatoes, crispy pepperoni cups, creamy burrata, basil, and hot honey.',
    price: 22.0,
    image: ASSETS.pizza,
    imagePosition: '50% 52%',
    tag: 'Bestseller',
    prepTime: '14 min',
    calories: '980 kcal',
    ingredients: ['Sourdough Crust', 'San Marzano Tomato', 'Crispy Pepperoni', 'Pugliese Burrata', 'Hot Honey'],
    spicyLevel: 2,
  },
  {
    id: 'margherita-obsidian',
    name: 'Charred Margherita Reserve',
    category: 'Pizza',
    description:
      'Slow-simmered sweet tomato passata, fresh fior di latte, torn Genovese basil, cold-pressed Sicilian olive oil, and flaky sea salt.',
    price: 18.0,
    image: ASSETS.pizza,
    imagePosition: '42% 45%',
    tag: 'Vegetarian',
    prepTime: '12 min',
    calories: '810 kcal',
    ingredients: ['Sourdough Crust', 'San Marzano Passata', 'Fior di Latte', 'Genovese Basil', 'Sea Salt'],
    spicyLevel: 0,
  },
  {
    id: 'truffle-pepperoni-cup',
    name: 'Double Cup & Black Pepper',
    category: 'Pizza',
    description:
      'Double layer of natural-casing pepperoni cups, smoked scamorza, whipped ricotta dollops, toasted fennel pollen, and cracked Tellicherry pepper.',
    price: 24.0,
    image: ASSETS.pizza,
    imagePosition: '58% 58%',
    tag: "Chef's Special",
    prepTime: '15 min',
    calories: '1040 kcal',
    ingredients: ['Double Pepperoni', 'Smoked Scamorza', 'Whipped Ricotta', 'Fennel Pollen', 'Black Pepper'],
    spicyLevel: 1,
  },

  // PASTA
  {
    id: 'spicy-vodka-rigatoni',
    name: 'Fiery Tomato Vodka Rigatoni',
    category: 'Pasta',
    description:
      'Bronze-extruded ridged rigatoni glazed in slow-cooked tomato-vodka cream sauce, Calabrian chili oil, crispy fried shallots, and 36-month Parmigiano.',
    price: 21.5,
    image: ASSETS.pasta,
    imagePosition: '50% 48%',
    tag: 'Bestseller',
    prepTime: '14 min',
    calories: '760 kcal',
    ingredients: ['Rigatoni', 'Tomato Vodka Sauce', 'Calabrian Chili Oil', 'Crispy Shallots', 'Parmigiano Reggiano'],
    spicyLevel: 2,
  },
  {
    id: 'chili-garlic-rigatoni',
    name: 'Burnt Chili & Black Pepper Rigatoni',
    category: 'Pasta',
    description:
      'Emulsified pecorino crema ribboned with charred red chili paste, roasted garlic confit, lemon zest, and toasted sourdough pangrattato.',
    price: 20.0,
    image: ASSETS.pasta,
    imagePosition: '56% 58%',
    tag: 'Spicy',
    prepTime: '13 min',
    calories: '710 kcal',
    ingredients: ['Handmade Rigatoni', 'Pecorino Romano', 'Charred Chili Paste', 'Garlic Confit', 'Pangrattato'],
    spicyLevel: 3,
  },
  {
    id: 'crispy-shallot-ragu',
    name: 'Slow Tomato & Herb Rigatoni',
    category: 'Pasta',
    description:
      'Six-hour roasted heirloom tomato ragu finished with cultured butter, torn marjoram, shaved aged grana, and crispy shallots.',
    price: 19.0,
    image: ASSETS.pasta,
    imagePosition: '44% 40%',
    tag: 'Vegetarian',
    prepTime: '12 min',
    calories: '650 kcal',
    ingredients: ['Handmade Rigatoni', 'Heirloom Tomato Ragu', 'Cultured Butter', 'Marjoram', 'Grana Padano'],
    spicyLevel: 0,
  },

  // SIDES
  {
    id: 'truffle-parmesan-fries',
    name: 'Truffle Parm & Chive Fries',
    category: 'Sides',
    description:
      'Twice-fried Kennebec hand-cut potatoes dusted with aged Parmigiano, black truffle oil, cracked pepper, and finely snipped chives. Served with roasted tomato aioli.',
    price: 9.5,
    image: ASSETS.sides,
    imagePosition: '28% 55%',
    tag: 'Bestseller',
    prepTime: '8 min',
    calories: '520 kcal',
    ingredients: ['Kennebec Potatoes', 'Parmigiano', 'Black Truffle Oil', 'Fresh Chives', 'Tomato Aioli'],
    spicyLevel: 0,
  },
  {
    id: 'sticky-chili-bites',
    name: 'Sticky Chili Garlic Bites',
    category: 'Sides',
    description:
      'Crispy boneless chicken bites lacquered in house smoky chili-garlic glaze, toasted sesame seeds, and scallions.',
    price: 12.5,
    image: ASSETS.sides,
    imagePosition: '68% 68%',
    tag: 'Spicy',
    prepTime: '10 min',
    calories: '590 kcal',
    ingredients: ['Crispy Chicken', 'Chili Garlic Glaze', 'Toasted Sesame', 'Scallions', 'Charred Lime'],
    spicyLevel: 2,
  },
  {
    id: 'smoked-tomato-aioli-plate',
    name: 'Wood-Fired Fries & Dip Trio',
    category: 'Sides',
    description:
      'Shareable pile of blistered garlic fries paired with smoked tomato aioli, charred scallion ranch, and Calabrian chili honey butter.',
    price: 13.0,
    image: ASSETS.sides,
    imagePosition: '50% 45%',
    tag: "Chef's Special",
    prepTime: '9 min',
    calories: '640 kcal',
    ingredients: ['Crispy Fries', 'Smoked Tomato Aioli', 'Scallion Ranch', 'Chili Honey Butter'],
    spicyLevel: 1,
  },

  // DESSERTS
  {
    id: 'skillet-cookie-gelato',
    name: 'Warm Dark Chocolate Skillet Cookie',
    category: 'Desserts',
    description:
      'Baked to order 70% dark chocolate chunk cookie served bubbling in cast iron with toasted vanilla bean gelato, salted caramel, and Maldon sea salt.',
    price: 12.0,
    image: ASSETS.dessert,
    imagePosition: '36% 56%',
    tag: 'Bestseller',
    prepTime: '12 min',
    calories: '720 kcal',
    ingredients: ['70% Dark Chocolate', 'Vanilla Bean Gelato', 'Espresso Caramel', 'Flaky Sea Salt'],
    spicyLevel: 0,
  },
  {
    id: 'salted-caramel-shake',
    name: 'Burnt Salted Caramel Shake',
    category: 'Desserts',
    description:
      'Hand-spun fior di latte gelato blended thick with caramelized milk, espresso sea salt crumble, and ribbons of dark amber caramel.',
    price: 9.0,
    image: ASSETS.dessert,
    imagePosition: '82% 54%',
    tag: 'New Drop',
    prepTime: '5 min',
    calories: '540 kcal',
    ingredients: ['Fior di Latte Gelato', 'Burnt Caramel', 'Sea Salt Crumble', 'Whole Cream'],
    spicyLevel: 0,
  },

  // BEVERAGES
  {
    id: 'blood-orange-spritz',
    name: 'Blood Orange & Rosemary Spritz',
    category: 'Beverages',
    description:
      'Zero-proof Italian bitter aperitivo, pressed Sicilian blood orange, crisp sparkling verjus, and singed rosemary sprig over hand-cut ice.',
    price: 8.5,
    beverageVariant: 'negroni',
    tag: 'Bestseller',
    prepTime: '3 min',
    calories: '110 kcal',
    ingredients: ['Blood Orange', 'Bitter Aperitivo', 'Sparkling Verjus', 'Charred Rosemary'],
    spicyLevel: 0,
  },
  {
    id: 'yuzu-ginger-highball',
    name: 'Smoked Yuzu Ginger Highball',
    category: 'Beverages',
    description:
      'Bright Japanese yuzu juice layered with house-fermented ginger beer, cracked cardamom, and a whisper of sea salt foam.',
    price: 7.5,
    beverageVariant: 'yuzu',
    tag: 'New Drop',
    prepTime: '3 min',
    calories: '95 kcal',
    ingredients: ['Yuzu Citrus', 'Fermented Ginger Beer', 'Green Cardamom', 'Soda Water'],
    spicyLevel: 1,
  },
  {
    id: 'espresso-tonic-noir',
    name: 'Black Sesame Espresso Tonic',
    category: 'Beverages',
    description:
      'Double pull house-roasted espresso floated over chilled botanical tonic, subtle black sesame syrup, and expressed orange peel.',
    price: 7.0,
    beverageVariant: 'espresso',
    tag: "Chef's Special",
    prepTime: '4 min',
    calories: '80 kcal',
    ingredients: ['Single-Origin Espresso', 'Botanical Tonic', 'Black Sesame', 'Orange Peel'],
    spicyLevel: 0,
  },
  {
    id: 'hibiscus-chili-lime',
    name: 'Hibiscus Chili Lime Soda',
    category: 'Beverages',
    description:
      'Steeped dried hibiscus petals shaken with fresh key lime, organic agave, and a crisp rim of smoked chili salt.',
    price: 6.5,
    beverageVariant: 'hibiscus',
    tag: 'Spicy',
    prepTime: '3 min',
    calories: '90 kcal',
    ingredients: ['Dried Hibiscus', 'Key Lime', 'Smoked Chili Salt', 'Sparkling Water'],
    spicyLevel: 1,
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  source: string;
  dishOrdered: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We came in for a quick Friday dinner and ended up staying three hours. The Double Crave Smash has the crispest lace edge in the city and that fiery rigatoni is genuinely unforgettable.',
    name: 'Maya Lin',
    role: 'Creative Director, Fieldwork Studio',
    source: 'Verified Diner',
    dishOrdered: 'The Double Crave Smash',
  },
  {
    id: 't2',
    quote:
      'Most modern restaurants lean too hard on decor and forget the seasoning. CRAVE nails both. You walk out smelling faintly of wood smoke and planning your next reservation.',
    name: 'Marcus Delgado',
    role: 'Hospitality Editor, Table & Grain',
    source: 'Editorial Review',
    dishOrdered: 'Diavola & Torn Burrata',
  },
  {
    id: 't3',
    quote:
      'Their late-night online order saved our studio launch wrap party. The sourdough crust stayed blistered on arrival and the skillet cookie disappeared in under two minutes.',
    name: 'Hannah Okafor',
    role: 'Executive Producer, Northlight Media',
    source: 'Repeat Guest',
    dishOrdered: 'Warm Dark Chocolate Skillet Cookie',
  },
];

export interface SocialPost {
  id: string;
  handle: string;
  caption: string;
  likes: number;
  comments: number;
  postedAgo: string;
  type: 'photo' | 'campaign' | 'launch';
  image?: string;
  imagePosition?: string;
  campaignTitle?: string;
  campaignSubtitle?: string;
  bgTone?: 'tomato' | 'charcoal' | 'cream';
  location: string;
  sampleComments: { user: string; text: string }[];
}

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'ig-1',
    handle: '@cravekitchen.nyc',
    caption: 'Crispy edges, molten 24-month cheddar, house pickled chili. Drop into SoHo after 5 PM or tap order.',
    likes: 4820,
    comments: 194,
    postedAgo: '2h ago',
    type: 'photo',
    image: ASSETS.heroBurger,
    imagePosition: '60% 50%',
    location: 'Crosby St, SoHo',
    sampleComments: [
      { user: 'theo.eats', text: 'Literally dreaming about that brioche sheen right now.' },
      { user: 'claire.v', text: 'Best smash in Manhattan and it is not even close.' },
    ],
  },
  {
    id: 'ig-2',
    handle: '@cravekitchen.nyc',
    caption: 'Our winter drop just hit the pass. Feed your cravings daily until midnight.',
    likes: 3190,
    comments: 87,
    postedAgo: '1d ago',
    type: 'campaign',
    campaignTitle: 'FEED YOUR CRAVINGS.',
    campaignSubtitle: 'Late-night drops · Thu–Sun till 1 AM',
    bgTone: 'tomato',
    location: 'CRAVE Campaign Room',
    sampleComments: [
      { user: 'jonah_m', text: 'Midnight rigatoni is the only reason I love Fridays.' },
      { user: 'sana.design', text: 'This poster direction is unreal.' },
    ],
  },
  {
    id: 'ig-3',
    handle: '@cravekitchen.nyc',
    caption: '72-hour dough, 850-degree oak deck, cold burrata torn at the table. Meet the Diavola.',
    likes: 6240,
    comments: 238,
    postedAgo: '2d ago',
    type: 'photo',
    image: ASSETS.pizza,
    imagePosition: '50% 50%',
    location: 'Oak Fire Station',
    sampleComments: [
      { user: 'marco.b', text: 'That leopard spotting on the cornicione is textbook.' },
      { user: 'priya.k', text: 'Always add the extra hot honey drizzle.' },
    ],
  },
  {
    id: 'ig-4',
    handle: '@cravekitchen.nyc',
    caption: 'Fiery tomato vodka sauce clinging to every ridge. Order two—you will not want to share.',
    likes: 5410,
    comments: 176,
    postedAgo: '4d ago',
    type: 'photo',
    image: ASSETS.pasta,
    imagePosition: '50% 50%',
    location: 'Main Dining Room',
    sampleComments: [
      { user: 'nina.r', text: 'Crispy shallots on top changed my life.' },
      { user: 'devon.t', text: 'Booking a table for Saturday strictly for this bowl.' },
    ],
  },
  {
    id: 'ig-5',
    handle: '@cravekitchen.nyc',
    caption: 'Table full of crunch. Truffle parm fries + sticky chili garlic bites on the pass right now.',
    likes: 3890,
    comments: 112,
    postedAgo: '5d ago',
    type: 'photo',
    image: ASSETS.sides,
    imagePosition: '52% 55%',
    location: 'Counter Bar',
    sampleComments: [
      { user: 'liam.s', text: 'That roasted tomato aioli belongs in bottles.' },
    ],
  },
  {
    id: 'ig-6',
    handle: '@cravekitchen.nyc',
    caption: 'New menu launch: Burnt Salted Caramel Shake paired alongside our cast-iron chocolate cookie.',
    likes: 4512,
    comments: 163,
    postedAgo: '1w ago',
    type: 'photo',
    image: ASSETS.dessert,
    imagePosition: '55% 55%',
    location: 'Pastry Pass',
    sampleComments: [
      { user: 'ari.g', text: 'Skipping appetizers next time and ordering two skillets.' },
    ],
  },
];

export const STORY_HIGHLIGHTS = [
  {
    id: 'story-1',
    title: 'Midnight Drop',
    kicker: 'After 10 PM',
    headline: 'Double Smash & Fries',
    detail: 'Limited nightly run baked straight off the flat-top.',
    image: ASSETS.heroBurger,
    imagePosition: '60% 48%',
    accent: 'bg-tomato',
  },
  {
    id: 'story-2',
    title: 'From the Oven',
    kicker: '850°F Oak Fire',
    headline: '72-Hr Sourdough',
    detail: 'Blistered to order with torn burrata & chili honey.',
    image: ASSETS.pizza,
    imagePosition: '50% 45%',
    accent: 'bg-charcoal',
  },
  {
    id: 'story-3',
    title: 'The Pass',
    kicker: 'Chef Cut',
    headline: 'Spicy Vodka Rigatoni',
    detail: 'Hand-extruded pasta finished with Calabrian chili oil.',
    image: ASSETS.pasta,
    imagePosition: '50% 45%',
    accent: 'bg-burnt',
  },
  {
    id: 'story-4',
    title: 'Golden Hour',
    kicker: 'Crosby Street',
    headline: 'Bar Seats Open',
    detail: 'Walk-ins welcome every evening starting at 5:00 PM.',
    image: ASSETS.interior,
    imagePosition: '50% 50%',
    accent: 'bg-charcoal',
  },
];

export const BRAND_STATS = [
  { value: '72 hrs', label: 'Sourdough cold-fermentation before hitting our oak deck.' },
  { value: '850°F', label: 'Wood-fired hearth burning seasoned white oak daily.' },
  { value: '14', label: 'Local farms, mills, and creameries supplying our kitchen.' },
  { value: '2019', label: 'Founded on a single flat-top grill in downtown SoHo.' },
];

export const JOURNEY_MILESTONES = [
  {
    year: '2019',
    title: 'A Twelve-Seat Counter',
    description:
      'CRAVE opened in a narrow brick storefront with one steel plancha, three burger recipes, and a late-night playlist that refused to quit.',
  },
  {
    year: '2021',
    title: 'The Wood-Fire Expansion',
    description:
      'We knocked down the back wall, commissioned a custom refractory brick hearth, and began fermenting sourdough pizza dough three days ahead.',
  },
  {
    year: '2023',
    title: 'Bronze-Die Pasta Lab',
    description:
      'Chef Diego Ramos launched our glass-walled pasta room, pairing street-level heat with classic Italian emulsions like our Fiery Vodka Rigatoni.',
  },
  {
    year: '2026',
    title: 'Our Flagship House',
    description:
      'Today our Crosby Street flagship serves lunch through midnight seven days a week, uniting dine-in energy with a sharp digital ordering experience.',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday – Wednesday', hours: '11:30 AM – 11:00 PM' },
  { day: 'Thursday – Friday', hours: '11:30 AM – 1:00 AM' },
  { day: 'Saturday', hours: '11:00 AM – 1:00 AM' },
  { day: 'Sunday', hours: '11:00 AM – 10:30 PM' },
];
