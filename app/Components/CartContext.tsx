import React, { createContext, ReactNode, useContext, useState } from 'react';

type CartItemTypes = {
  id: string;
  imagePath: keyof typeof images;
  name: string;
  quantity: number;
  unitPrice: number;
  minimumAmount: string;
};

const images = {
  bellPepper: require('../../assets/images/bell_pepper_red.png'),
  EggChicken: require('../../assets/images/egg_Chicken_red.png'),
  Banana: require('../../assets/images/banana.png'),
  Ginger: require('../../assets/images/ginger.png'),
};

const initialCartItems: CartItemTypes[] = [
  { id: '1', imagePath: 'bellPepper', name: 'Bell Pepper Red', quantity: 1, unitPrice: 4.99, minimumAmount: '1kg' },
  { id: '2', imagePath: 'EggChicken', name: 'Egg Chicken Red', quantity: 1, unitPrice: 1.99, minimumAmount: '4pcs' },
  { id: '3', imagePath: 'Banana', name: 'Organic Bananas', quantity: 1, unitPrice: 3, minimumAmount: '12kg' },
  { id: '4', imagePath: 'Ginger', name: 'Ginger', quantity: 1, unitPrice: 2.99, minimumAmount: '250gm' },
];

type CartContextType = {
  cartItems: CartItemTypes[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItemTypes[]>>;
  images: typeof images;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItemTypes[]>(initialCartItems);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, images }}>
      {children}
    </CartContext.Provider>
  );
};
