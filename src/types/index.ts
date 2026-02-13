export type Category = 'Tops' | 'Bottoms' | 'Outerwear' | 'Footwear' | 'Accessories';

export interface WearEvent {
  id: string;
  date: string;
  itemIds: string[];
}

export interface ClothingItem {
  id: string;
  name: string;
  category: Category;
  purchasePrice: number;
  photoUri: string | null;
  purchaseDate: string;
  wearCount: number;
  wears: WearEvent[];
  createdAt: string;
}

export interface WardrobeStats {
  totalItems: number;
  totalValue: number;
  averageCostPerWear: number;
  itemsWornThisMonth: number;
  utilizationRate: number;
}