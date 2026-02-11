import type { User as PrismaUser, Pet as PrismaPet, Category as PrismaCategory } from '@prisma/client';

// User Types
export type User = PrismaUser;

export type UserProfile = {
  name: string;
  email: string;
  role: 'user' | 'admin';
};

// Pet Types
export type Pet = PrismaPet;

export type PetProfile = {
  name: string;
  species: string;
  breed?: string;
  age?: number;
  weight?: number;
  gender?: string;
  neutered?: boolean;
  allergies?: string[];
  diseases?: string[];
  activityLevel?: string;
};

// Category Types
export type Category = PrismaCategory & {
  subcategories?: Category[];
};

export type CategoryTree = {
  id: string;
  nameKo: string;
  nameEn?: string;
  slug: string;
  level: number;
  subcategories?: CategoryTree[];
};

// i18n Types
export type Locale = 'ko' | 'en';

export type Dictionary = {
  [key: string]: string | Dictionary;
};

// Polar.sh Integration Types (simplified for now, can be expanded)
export type PolarSubscription = {
  id: string;
  status: 'active' | 'canceled' | 'paused';
  price: number;
  currency: string;
  // Add more fields as needed from Polar.sh webhook events
};

// Recommendation Types
export type RecommendationRule = {
  id: string;
  condition: string; // e.g., 'pet.age > 7 && pet.diseases.includes("슬개골")'
  recommendedCategorySlugs: string[];
};

export type RecommendationResult = {
  id: string;
  title: string;
  description: string;
  category: string;
  // Add more fields like image, link, etc.
};

// Form Data Types (examples)
export type LoginFormInputs = {
  email: string;
  password: string;
};

export type RegisterFormInputs = LoginFormInputs & {
  name: string;
  petName: string;
  petSpecies: string;
  // ... other pet profile fields
};

export type ContactFormInputs = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
