import { MenuSection } from "@/types/menu";

export const menuSections: MenuSection[] = [
  {
    id: "starters",
    title: "Starters",
    subtitle: "Begin your journey",
    icon: "🥗",
    items: [
      {
        id: "s1",
        name: "Burrata & Heirloom Tomato",
        description:
          "Creamy fresh burrata with hand-picked heirloom tomatoes, aged balsamic reduction, micro basil, and fleur de sel",
        price: 18,
        category: "starters",
        tags: ["seasonal", "fresh"],
        isVegetarian: true,
        isGlutenFree: true,
        isSignature: true,
        imageUrl:
          "https://images.unsplash.com/photo-1609167830220-7164aa360951?w=600&q=80",
      },
      {
        id: "s2",
        name: "Seared Scallops",
        description:
          "Pan-seared diver scallops, cauliflower puree, crispy capers, brown butter emulsion, and chive oil",
        price: 24,
        category: "starters",
        tags: ["seafood"],
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80",
      },
      {
        id: "s3",
        name: "Duck Liver Parfait",
        description:
          "Silky smooth duck liver parfait, Sauternes jelly, toasted brioche, cornichons, and pickled shallots",
        price: 22,
        category: "starters",
        imageUrl:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
      },
      {
        id: "s4",
        name: "Roasted Beet Salad",
        description:
          "Rainbow beets, whipped goat cheese, candied walnuts, orange segments, arugula, and honey-citrus vinaigrette",
        price: 16,
        category: "starters",
        isVegetarian: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80",
      },
      {
        id: "s5",
        name: "Lobster Bisque",
        description:
          "Classic velvety lobster bisque with a cognac cream swirl, fresh tarragon, and house-made croutons",
        price: 20,
        category: "starters",
        isSignature: true,
        imageUrl:
          "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80",
      },
      {
        id: "s6",
        name: "Wild Mushroom Crostini",
        description:
          "Sauteed forager's mushrooms, truffle oil, fresh thyme, ricotta, and toasted sourdough",
        price: 14,
        category: "starters",
        isVegetarian: true,
        imageUrl:
          "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=600&q=80",
      },
    ],
  },
  {
    id: "mains",
    title: "Main Courses",
    subtitle: "The heart of the table",
    icon: "🍽️",
    items: [
      {
        id: "m1",
        name: "Dry-Aged Ribeye",
        description:
          "45-day dry-aged prime ribeye, truffle jus, bone marrow butter, roasted garlic confit, and seasonal greens",
        price: 68,
        category: "mains",
        isSignature: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
      },
      {
        id: "m2",
        name: "Pan-Roasted Halibut",
        description:
          "Line-caught Pacific halibut, saffron beurre blanc, summer vegetables, clam chowder risotto, and dill oil",
        price: 52,
        category: "mains",
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
      },
      {
        id: "m3",
        name: "Herb-Crusted Rack of Lamb",
        description:
          "New Zealand rack of lamb, Dijon herb crust, mint gremolata, pommes dauphinoise, and red wine jus",
        price: 58,
        category: "mains",
        imageUrl:
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80",
      },
      {
        id: "m4",
        name: "Wild Mushroom Risotto",
        description:
          "Carnaroli risotto, seasonal wild mushrooms, aged Parmigiano-Reggiano, truffle shavings, and chervil",
        price: 36,
        category: "mains",
        isVegetarian: true,
        isGlutenFree: true,
        isSignature: true,
        imageUrl:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
      },
      {
        id: "m5",
        name: "Duck Confit",
        description:
          "Slow-cooked duck leg confit, Puy lentils, lardons, roasted root vegetables, and cherry gastrique",
        price: 46,
        category: "mains",
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80",
      },
      {
        id: "m6",
        name: "Grilled Branzino",
        description:
          "Whole Mediterranean sea bass, preserved lemon, caperberry salsa verde, charred broccolini, and aioli",
        price: 48,
        category: "mains",
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&q=80",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "A sweet finale",
    icon: "🍮",
    items: [
      {
        id: "d1",
        name: "Valrhona Chocolate Fondant",
        description:
          "Warm dark chocolate fondant, salted caramel center, vanilla bean ice cream, and cocoa tuile",
        price: 16,
        category: "desserts",
        isVegetarian: true,
        isSignature: true,
        imageUrl:
          "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
      },
      {
        id: "d2",
        name: "Classic Creme Brulee",
        description:
          "Traditional vanilla bean custard, caramelized sugar crust, seasonal berry compote, and shortbread",
        price: 14,
        category: "desserts",
        isVegetarian: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80",
      },
      {
        id: "d3",
        name: "Tarte Tatin",
        description:
          "Caramelized apple tarte tatin, flaky puff pastry, Calvados creme fraiche, and cinnamon gelato",
        price: 15,
        category: "desserts",
        isVegetarian: true,
        imageUrl:
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80",
      },
      {
        id: "d4",
        name: "Lemon Posset",
        description:
          "Set Meyer lemon cream, elderflower granita, fresh raspberries, and almond financier",
        price: 13,
        category: "desserts",
        isVegetarian: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
      },
    ],
  },
  {
    id: "drinks",
    title: "Beverages",
    subtitle: "Curated pairings",
    icon: "🍷",
    items: [
      {
        id: "dr1",
        name: "Sommelier's Wine Flight",
        description:
          "Three curated glasses personally selected by our sommelier to complement your meal",
        price: 45,
        category: "drinks",
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
      },
      {
        id: "dr2",
        name: "Craft Cocktails",
        description:
          "Ask your server about our rotating seasonal cocktail menu, crafted by our award-winning bar team",
        price: 18,
        category: "drinks",
        isVegetarian: true,
        isVegan: true,
        imageUrl:
          "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=80",
      },
      {
        id: "dr3",
        name: "Artisan Coffee Service",
        description:
          "Single-origin pour-over, espresso, or French press with house-made petit fours",
        price: 8,
        category: "drinks",
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
      },
      {
        id: "dr4",
        name: "Sparkling Water Selection",
        description:
          "Still or sparkling mineral water from our curated selection of European and domestic sources",
        price: 6,
        category: "drinks",
        isVegetarian: true,
        isVegan: true,
        isGlutenFree: true,
        imageUrl:
          "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80",
      },
    ],
  },
];
