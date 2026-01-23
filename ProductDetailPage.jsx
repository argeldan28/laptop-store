import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import productsData from './products.json';
import { useCart } from './useCart.jsx';

const pageVariants = {
  initial: { opacity: 0, x: "-100vw" },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: "100vw" },
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5,
};

function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = productsData.find(p => p.id === parseInt(id));

  if (!product) {
    return <div className="text-center py-10">Prodotto non trovato.</div>;
  }

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="container mx-auto px-4 py-12"
    >
      <div className="mb-8">
        <Link to="/" className="text-blue-600 hover:underline flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H15a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Torna ai prodotti
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.img whileHover={{scale: 1.05}} src={product.image} alt={product.model} className="w-full rounded-lg shadow-xl" />
        <div>
          <h1 className="text-4xl font-bold mb-2">{product.brand} {product.model}</h1>
          <p className="text-2xl text-blue-600 font-semibold mb-6">{product.price.toFixed(2)} €</p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          <div className="bg-gray-100 p-4 rounded-lg mb-6">
            <h3 className="font-bold text-lg mb-2">Specifiche Tecniche:</h3>
            <ul className="list-disc list-inside text-gray-700">
              {Object.entries(product.specs).map(([key, value]) => <li key={key}><span className="font-semibold uppercase">{key}:</span> {value}</li>)}
            </ul>
          </div>
          <button onClick={() => addToCart(product)} className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors text-lg">Aggiungi al Carrello</button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductDetailPage;