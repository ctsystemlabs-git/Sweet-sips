export * from './types';
import { Product } from './types';
import { energyDrinks } from './categories/energy-drinks';
import { chocolates } from './categories/chocolates';
import { combos } from './categories/combos';
import { imported } from './categories/imported';
import { newArrivals } from './categories/new-arrivals';

export const DUMMY_PRODUCTS: Product[] = [
  ...energyDrinks,
  ...chocolates,
  ...combos,
  ...imported,
  ...newArrivals
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Jordan K.",
    role: "Esports Athlete",
    content: "Sweet Sips is my go-to before any tournament. Neon Rush hits perfectly without the crazy crash.",
    rating: 5
  },
  {
    id: "t2",
    name: "Alex M.",
    role: "Student",
    content: "The combos get me through finals week. Fast shipping and the chocolates are surprisingly high quality.",
    rating: 5
  },
  {
    id: "t3",
    name: "Sarah T.",
    role: "Fitness Coach",
    content: "Love the sugar-free options! Keeps my energy up for morning sessions.",
    rating: 4
  }
];
