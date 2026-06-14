import React, { createContext, useContext, useState, useCallback } from 'react';
import { Item } from '../types';
import { useAuth } from './AuthContext';
import { categoryEmojis } from '../data';

interface ItemsContextType {
  items: Item[];
  addItem: (title: string, description: string, category: string, condition: string, shareType: string) => void;
  toggleLike: (id: string) => void;
  deleteItem: (id: string) => void;
}

const ItemsContext = createContext<ItemsContextType>({
  items: [],
  addItem: () => {},
  toggleLike: () => {},
  deleteItem: () => {},
});

export function ItemsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<Item[]>([]);

  const addItem = useCallback((title: string, description: string, category: string, condition: string, shareType: string) => {
    if (!user) return;
    const newItem: Item = {
      id: Date.now().toString(),
      title,
      description,
      category,
      image: categoryEmojis[category] || '📦',
      owner: { ...user },
      condition: condition as Item['condition'],
      shareType: shareType as Item['shareType'],
      isAvailable: true,
      createdAt: new Date().toISOString().split('T')[0],
      likes: 0,
      liked: false,
    };
    setItems((prev) => [newItem, ...prev]);
  }, [user]);

  const toggleLike = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <ItemsContext.Provider value={{ items, addItem, toggleLike, deleteItem }}>
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  return useContext(ItemsContext);
}
