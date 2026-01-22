import React, { createContext, useState, useMemo } from 'react';

// 1. Creazione del Context. Questo è l'oggetto che i componenti consumeranno.
export const CartContext = createContext();

// 2. Creazione del Provider
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      // Controlla se il prodotto è già presente nel carrello.
      const itemInCart = prevItems.find(item => item.id === product.id);
      if (itemInCart) {
        // Se il prodotto esiste già, aggiorna la sua quantità.
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Se è un nuovo prodotto, aggiungilo al carrello con quantità 1.
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    // Rimuove un prodotto dal carrello filtrando l'array.
    // Nota: questa implementazione rimuove tutte le quantità del prodotto.
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const itemCount = useMemo(() => cartItems.reduce((total, item) => total + item.quantity, 0), [cartItems]);
  const total = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0), [cartItems]);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    itemCount,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/*
Miglioramento potenziale:
Potresti voler aggiungere una funzione `decreaseQuantity` per ridurre la quantità di un prodotto
senza rimuoverlo completamente, o una `clearCart` per svuotare l'intero carrello.

Esempio per decreaseQuantity:
const decreaseQuantity = (productId) => { ... };
*/