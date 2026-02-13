import AsyncStorage from '@react-native-async-storage/async-storage';
import { ClothingItem, WearEvent } from '../types';

const ITEMS_KEY = '@threadeconomy_items';
const EVENTS_KEY = '@threadeconomy_events';

const demoItems: ClothingItem[] = [
  {
    id: '1',
    name: 'Navy Wool Overcoat',
    category: 'Outerwear',
    purchasePrice: 450,
    photoUri: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400',
    purchaseDate: '2023-11-15',
    wearCount: 12,
    wears: [],
    createdAt: '2023-11-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'White Oxford Shirt',
    category: 'Tops',
    purchasePrice: 85,
    photoUri: 'https://images.unsplash.com/photo-1598033129183-c4c50a6023c4?w=400',
    purchaseDate: '2023-09-20',
    wearCount: 25,
    wears: [],
    createdAt: '2023-09-20T10:00:00Z',
  },
  {
    id: '3',
    name: 'Dark Denim Jeans',
    category: 'Bottoms',
    purchasePrice: 120,
    photoUri: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
    purchaseDate: '2023-08-10',
    wearCount: 40,
    wears: [],
    createdAt: '2023-08-10T10:00:00Z',
  },
  {
    id: '4',
    name: 'Leather Chelsea Boots',
    category: 'Footwear',
    purchasePrice: 280,
    photoUri: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400',
    purchaseDate: '2023-10-05',
    wearCount: 18,
    wears: [],
    createdAt: '2023-10-05T10:00:00Z',
  },
  {
    id: '5',
    name: 'Camel Cashmere Sweater',
    category: 'Tops',
    purchasePrice: 195,
    photoUri: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
    purchaseDate: '2023-12-01',
    wearCount: 8,
    wears: [],
    createdAt: '2023-12-01T10:00:00Z',
  },
  {
    id: '6',
    name: 'Black Slim Fit Trousers',
    category: 'Bottoms',
    purchasePrice: 110,
    photoUri: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
    purchaseDate: '2023-09-15',
    wearCount: 22,
    wears: [],
    createdAt: '2023-09-15T10:00:00Z',
  },
  {
    id: '7',
    name: 'Navy Blazer',
    category: 'Outerwear',
    purchasePrice: 350,
    photoUri: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
    purchaseDate: '2023-10-20',
    wearCount: 15,
    wears: [],
    createdAt: '2023-10-20T10:00:00Z',
  },
  {
    id: '8',
    name: 'White Leather Sneakers',
    category: 'Footwear',
    purchasePrice: 95,
    photoUri: 'https://images.unsplash.com/photo-1560769629-975e13f0c470?w=400',
    purchaseDate: '2023-07-01',
    wearCount: 35,
    wears: [],
    createdAt: '2023-07-01T10:00:00Z',
  },
  {
    id: '9',
    name: 'Grey Merino Turtleneck',
    category: 'Tops',
    purchasePrice: 130,
    photoUri: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400',
    purchaseDate: '2023-11-20',
    wearCount: 12,
    wears: [],
    createdAt: '2023-11-20T10:00:00Z',
  },
  {
    id: '10',
    name: 'Brown Leather Belt',
    category: 'Accessories',
    purchasePrice: 65,
    photoUri: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400',
    purchaseDate: '2023-08-25',
    wearCount: 30,
    wears: [],
    createdAt: '2023-08-25T10:00:00Z',
  },
];

export async function initializeDemoData(): Promise<void> {
  try {
    const existingItems = await AsyncStorage.getItem(ITEMS_KEY);
    if (!existingItems) {
      await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(demoItems));
    }
  } catch (error) {
    console.error('Error initializing demo data:', error);
  }
}

export async function getItems(): Promise<ClothingItem[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(ITEMS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting items:', error);
    return [];
  }
}

export async function saveItem(item: ClothingItem): Promise<void> {
  try {
    const items = await getItems();
    items.push(item);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving item:', error);
    throw error;
  }
}

export async function deleteItem(itemId: string): Promise<void> {
  try {
    const items = await getItems();
    const filtered = items.filter(item => item.id !== itemId);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting item:', error);
    throw error;
  }
}

export async function updateItem(updatedItem: ClothingItem): Promise<void> {
  try {
    const items = await getItems();
    const index = items.findIndex(item => item.id === updatedItem.id);
    if (index !== -1) {
      items[index] = updatedItem;
      await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    }
  } catch (error) {
    console.error('Error updating item:', error);
    throw error;
  }
}

export async function getWearEvents(): Promise<WearEvent[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(EVENTS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting wear events:', error);
    return [];
  }
}

export async function saveWearEvent(event: WearEvent): Promise<void> {
  try {
    const events = await getWearEvents();
    events.push(event);
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    
    // Update item wear counts
    const items = await getItems();
    event.itemIds.forEach(itemId => {
      const item = items.find(i => i.id === itemId);
      if (item) {
        item.wearCount += 1;
        item.wears.push(event);
      }
    });
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving wear event:', error);
    throw error;
  }
}