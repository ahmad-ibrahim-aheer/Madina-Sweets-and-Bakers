/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review, CakeOption, RecommendationScenario } from './types';

export const STORE_INFO = {
  name: 'Madina Sweets',
  urduName: 'مدینہ مٹھائیاں',
  tagline: 'Freshness, Quality, and Sweetness in Every Bite',
  address: 'Mushaf Ali Mir Road, Noor Colony, Sargodha, Punjab, Pakistan',
  phone: '+92 300 1234567', // Placeholder Pakistani number
  whatsapp: '+923001234567',
  rating: 4.0,
  reviewCount: 20,
  hours: 'Daily: 8:00 PM - 12:00 AM (Bakery Counter opens earlier at 10:00 AM)',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.124859068593!2d72.6841324!3d32.0833215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392177bc95555555%3A0x6b107e3240294e5!2sMadina%20Sweets%2C%20Noor%20Colony%2C%20Sargodha!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk'
};

export const PRODUCTS: Product[] = [
  // Cakes
  {
    id: 'cake-1',
    name: 'Royal Chocolate Fudge Cake',
    urduName: 'رائل چاکلیٹ فج کیک',
    category: 'cakes',
    description: 'Rich, moist layers of chocolate sponge smothered in our signature Belgian chocolate fudge frosting. Perfect for birthdays!',
    price: 1200,
    unit: 'pound',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Birthday', 'Chocolate', 'Fresh', 'Best Seller']
  },
  {
    id: 'cake-2',
    name: 'Strawberry Whipped Cream Cake',
    urduName: 'اسٹرابیری کریم کیک',
    category: 'cakes',
    description: 'Light vanilla sponge layered with freshly whipped cream and Sargodha’s sweetest strawberries. Soft, airy, and delicious.',
    price: 1000,
    unit: 'pound',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    tags: ['Fresh Cream', 'Strawberry', 'Fruit']
  },
  {
    id: 'cake-3',
    name: 'Classic Black Forest Cake',
    urduName: 'بلیک فارسٹ کیک',
    category: 'cakes',
    description: 'The evergreen classic: chocolate sponge layers, whipped cream frosting, juicy cherries, and fine chocolate shavings on top.',
    price: 950,
    unit: 'pound',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
    tags: ['Classic', 'Cherries', 'Party']
  },

  // Traditional Sweets
  {
    id: 'sweet-1',
    name: 'Premium Gulab Jamun',
    urduName: 'خصوصی گلاب جامن',
    category: 'traditional_sweets',
    description: 'Warm, soft, deep-fried milk dumplings soaked in cardamom-infused sugar syrup. Melt-in-your-mouth goodness.',
    price: 700,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Warm', 'Desi Ghee', 'Syrupy', 'Most Loved']
  },
  {
    id: 'sweet-2',
    name: 'Special Sargodha Sohan Halwa',
    urduName: 'سرگودھا سوہن حلوہ',
    category: 'traditional_sweets',
    description: 'The famous local traditional halwa, rich in pure desi ghee, organic milk, and crunchy almonds and walnuts.',
    price: 950,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Sargodha Special', 'Dry Fruits', 'Ghee']
  },
  {
    id: 'sweet-3',
    name: 'Pistachio & Almond Barfi',
    urduName: 'پستہ بادام برفی',
    category: 'traditional_sweets',
    description: 'Traditional solid milk sweet (Khoya) cooked to perfection and garnished generously with premium Sargodha-roasted almonds and pistachios.',
    price: 800,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    tags: ['Barfi', 'Nuts', 'Gifting']
  },
  {
    id: 'sweet-4',
    name: 'Motichoor Laddu',
    urduName: 'موتی چور لڈو',
    category: 'traditional_sweets',
    description: 'Tiny pearls of gram flour fried in pure ghee, sweetened, and pressed into delightful round laddus. Ideal for happy announcements.',
    price: 650,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80',
    tags: ['Shaadi', 'Celebration', 'Traditional']
  },

  // Pastries
  {
    id: 'pastry-1',
    name: 'Fresh Bakery Cream Rolls',
    urduName: 'بیکری کریم رول',
    category: 'pastries',
    description: 'Crisp, golden-baked puff pastry horn shells filled to the brim with sweet, fluffy whipped cream.',
    price: 45,
    unit: 'piece',
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Crispy', 'Snack', 'Affordable']
  },
  {
    id: 'pastry-2',
    name: 'Pineapple Slice Pastry',
    urduName: 'پائن ایپل پیسٹری',
    category: 'pastries',
    description: 'A light slice of vanilla sponge layered with juicy pineapple chunks and rich fresh cream.',
    price: 80,
    unit: 'piece',
    image: 'https://images.unsplash.com/photo-1589187151053-5ec8818e661b?auto=format&fit=crop&w=800&q=80',
    tags: ['Fruit', 'Sweet', 'Individual']
  },

  // Daily Bakery
  {
    id: 'bakery-1',
    name: 'Crispy Butter Cake Rusk',
    urduName: 'بٹر کیک رسک',
    category: 'daily_bakery',
    description: 'Double-baked crispy cake rusk made with premium butter. The ultimate companion for your daily evening chai!',
    price: 550,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    tags: ['Tea Companion', 'Crispy', 'Everyday']
  },
  {
    id: 'bakery-2',
    name: 'Special Almond Cookies',
    urduName: 'بادام کوکیز',
    category: 'daily_bakery',
    description: 'Crunchy, sweet bakery biscuits topped with sliced roasted almonds, freshly baked every morning.',
    price: 600,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    tags: ['Biscuits', 'Almonds', 'Freshly Baked']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Ahmad Malik',
    rating: 5,
    date: '2 weeks ago',
    text: 'Madina Sweets makes the absolute best birthday cakes in Sargodha! Their chocolate fudge cake was extremely fresh, moist, and not overly sweet. The staff is also super helpful in custom decorations. Highly recommended!',
    avatarLetter: 'A',
    highlighted: true
  },
  {
    id: 'rev-2',
    author: 'Zainab Bibi',
    rating: 5,
    date: '1 month ago',
    text: 'Their traditional sweets (mithai) are top tier. I bought Gulab Jamun and Barfi for a family gathering; everyone praised the high quality and authentic flavor. Prices are very reasonable and affordable.',
    avatarLetter: 'Z'
  },
  {
    id: 'rev-3',
    author: 'M. Ali',
    rating: 4,
    date: '3 weeks ago',
    text: 'Great bakery located right in Noor Colony. Standard cake rusks and evening snacks like chicken puff patties are always crispy and warm. Their cream rolls are a childhood favorite!',
    avatarLetter: 'M'
  },
  {
    id: 'rev-4',
    author: 'Fatima Noor',
    rating: 4,
    date: '2 months ago',
    text: 'Friendly customer service, and very reasonable pricing. Very clean display cases. Definitely the best spot in Sargodha for affordable bakery purchases.',
    avatarLetter: 'F',
    highlighted: true
  }
];

export const CAKE_BUILDER_OPTIONS: CakeOption = {
  flavors: [
    { id: 'choc-fudge', name: 'Royal Chocolate Fudge', priceMultiplier: 1.0, color: 'bg-amber-900 border-amber-950' },
    { id: 'vanilla-cream', name: 'Vanilla Buttercream', priceMultiplier: 0.9, color: 'bg-amber-50 border-amber-200' },
    { id: 'strawberry-frais', name: 'Fresh Strawberry Cream', priceMultiplier: 1.1, color: 'bg-rose-400 border-rose-500' },
    { id: 'pineapple-glaze', name: 'Pineapple Paradise', priceMultiplier: 0.95, color: 'bg-yellow-100 border-yellow-300' },
    { id: 'red-velvet', name: 'Red Velvet Royale', priceMultiplier: 1.15, color: 'bg-red-700 border-red-800' }
  ],
  sizes: [
    { id: '1-pound', label: '1 Pound (Small / 4-6 servings)', value: 1, basePrice: 950 },
    { id: '2-pound', label: '2 Pounds (Medium / 8-12 servings)', value: 2, basePrice: 1800 },
    { id: '3-pound', label: '3 Pounds (Large / 15-20 servings)', value: 3, basePrice: 2600 },
    { id: '5-pound', label: '5 Pounds (Celebration Extra Large)', value: 5, basePrice: 4200 }
  ],
  frostings: [
    { id: 'classic-whip', name: 'Velvety Whipped Cream', color: '#FDFBF7', description: 'Light, airy, and delicately sweet' },
    { id: 'choc-ganache', name: 'Belgian Chocolate Ganache', color: '#3D2314', description: 'Rich, dense, and intensely chocolatey' },
    { id: 'royal-cream', name: 'Traditional Cream Cheese', color: '#FFFDF9', description: 'Tangy, smooth, and perfect with Red Velvet' }
  ],
  toppings: [
    { id: 'sprinkles', name: 'Rainbow Sprinkles', price: 50, icon: '✨' },
    { id: 'cherries', name: 'Fresh Glazed Cherries', price: 100, icon: '🍒' },
    { id: 'choc-chips', name: 'Belgian Chocolate Chips', price: 80, icon: '🍫' },
    { id: 'almonds', name: 'Sliced Sargodha Almonds', price: 120, icon: '🥜' },
    { id: 'custom-text', name: 'Handwritten Fondant Message', price: 50, icon: '✍️' }
  ]
};

export const RECOMMENDATION_SCENARIOS: RecommendationScenario[] = [
  {
    id: 'scen-birthday',
    title: 'Birthday Celebration 🎂',
    description: 'Looking to surprise someone or host a perfect birthday bash with a delicious cake.',
    iconName: 'Cake',
    recommendedCategory: 'cakes',
    suggestedItems: ['cake-1', 'cake-2', 'cake-3']
  },
  {
    id: 'scen-wedding',
    title: 'Engagement or Wedding 💍',
    description: 'Sharing joy and sweets (Mithai) with dear family members and wedding guests.',
    iconName: 'Sparkles',
    recommendedCategory: 'traditional_sweets',
    suggestedItems: ['sweet-1', 'sweet-4', 'sweet-2']
  },
  {
    id: 'scen-gifting',
    title: 'Visiting Friends & Gifting 🎁',
    description: 'A thoughtful premium gesture packed beautifully for loved ones.',
    iconName: 'Gift',
    recommendedCategory: 'traditional_sweets',
    suggestedItems: ['sweet-2', 'sweet-3', 'sweet-1']
  },
  {
    id: 'scen-tea',
    title: 'Evening High Tea ☕',
    description: 'Crisp biscuits and fresh items to pair with piping hot Chai.',
    iconName: 'Coffee',
    recommendedCategory: 'daily_bakery',
    suggestedItems: ['bakery-1', 'pastry-1', 'bakery-2']
  }
];
