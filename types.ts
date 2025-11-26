export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  images: string[]; // URLs
  description: string;
  shortDescription: string;
  specifications: { [key: string]: string };
  availableColors?: string[];
  material: string;
  dimensions: string;
  weight: string;
  inStock: boolean;
  reviews?: number;
  rating?: number;
  // Added for tile calculator
  tilesPerBox?: number;
  unitsPerBox?: string; // e.g., 'sqm', 'pieces'
}

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Look {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  products: string[]; // Array of product IDs
}

export type RoomTemplate = {
  id: string;
  name: string;
  imageUrl: string;
};