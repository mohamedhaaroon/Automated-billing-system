import { createContext, useContext, useState, ReactNode } from "react";

export interface BillingItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface BillingContextType {
  items: BillingItem[];
  addItem: (name: string, price: number, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearItems: () => void;
}

const BillingContext = createContext<BillingContextType | undefined>(undefined);

export const BillingProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<BillingItem[]>([]);

  const addItem = (name: string, price: number, quantity: number = 1) => {
    const newItem: BillingItem = {
      id: Date.now().toString(),
      name,
      quantity,
      price,
      total: quantity * price,
    };
    setItems((prev) => [...prev, newItem]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity, total: newQuantity * item.price };
        }
        return item;
      })
    );
  };

  const clearItems = () => {
    setItems([]);
  };

  return (
    <BillingContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearItems }}>
      {children}
    </BillingContext.Provider>
  );
};

export const useBilling = () => {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error("useBilling must be used within BillingProvider");
  }
  return context;
};
