/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  urduName: string;
  category: 'cakes' | 'traditional_sweets' | 'pastries' | 'daily_bakery';
  description: string;
  price: number; // in PKR
  unit: string; // e.g., "kg", "pound", "piece", "dozen"
  image: string;
  isPopular?: boolean;
  tags?: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  avatarLetter: string;
  highlighted?: boolean;
}

export interface CakeOption {
  flavors: { id: string; name: string; priceMultiplier: number; color: string }[];
  sizes: { id: string; label: string; value: number; basePrice: number }[]; // value in pounds
  frostings: { id: string; name: string; color: string; description: string }[];
  toppings: { id: string; name: string; price: number; icon: string }[];
}

export interface RecommendationScenario {
  id: string;
  title: string;
  description: string;
  iconName: string;
  recommendedCategory: 'cakes' | 'traditional_sweets' | 'pastries' | 'daily_bakery';
  suggestedItems: string[]; // Product IDs
}
