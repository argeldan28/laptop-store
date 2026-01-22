import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard.jsx';
import productsData from './products.json';
import { motion } from 'framer-motion';

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Simula un fetch di dati da un'API. In un'applicazione reale, qui faresti una chiamata fetch.
    setProducts(productsData);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">Scopri i nostri Laptop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </motion.div>
  );
}

export default HomePage;