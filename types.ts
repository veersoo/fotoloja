
export enum Category {
  CLOTHING = 'Vestuário',
  FOOTWEAR = 'Calçados',
  ACCESSORIES = 'Acessórios',
  ELECTRONICS = 'Eletrônicos',
  HOME = 'Casa e Decoração'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  category: Category;
  stock: number;
  imageUrl: string;
  description?: string;
}

export type AppView = 'home' | 'camera' | 'details' | 'settings';

export interface StoreState {
  products: Product[];
  isDarkMode: boolean;
  storeName: string;
  isOnline: boolean;
}
