import React from 'react';
import { useCart } from './useCart.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

function CartPage() {
  const { cartItems, removeFromCart, total } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-8">Il tuo Carrello</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-lg shadow">
          <p className="text-xl text-gray-600">Il tuo carrello è vuoto.</p>
          <Link to="/" className="mt-4 inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
            Torna allo shopping
          </Link>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow">
          <AnimatePresence>
            {cartItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h2 className="font-semibold">{item.brand} {item.model}</h2>
                  <p className="text-sm text-gray-500">Quantità: {item.quantity}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold">{(item.price * item.quantity).toFixed(2)} €</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">Rimuovi</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="text-right mt-6">
            <h2 className="text-2xl font-bold">Totale: {total.toFixed(2)} €</h2>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default CartPage;