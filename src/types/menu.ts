export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags?: string[];
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isSignature?: boolean;
  imageUrl?: string;
  allergens?: string[];
}

export interface MenuSection {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  items: MenuItem[];
}
