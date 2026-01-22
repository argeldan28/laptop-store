import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function ProductCard({ product }) {
  return (
    <motion.div
      className="border rounded-lg overflow-hidden shadow-lg bg-white flex flex-col"
      whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/product/${product.id}`} className="flex flex-col h-full">
        <img src={product.image} alt={`${product.brand} ${product.model}`} className="w-full h-48 object-cover" />
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-bold">{product.brand} {product.model}</h3>
          <p className="text-sm text-gray-500 mt-1">{product.specs.cpu}</p>
          <p className="mt-auto text-xl font-semibold text-right text-blue-600">{product.price.toFixed(2)} €</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;