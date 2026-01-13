import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ImageGallery } from '../components/ProductDetail/ImageGallery';
import { TrimSelector } from '../components/ProductDetail/TrimSelector';
import { FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useOrientation } from '../hooks/useOrientation';

const ProductDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const orientation = useOrientation();
  
  const images = [
    'https://optiedge-public-cdn-dev.nyc3.cdn.digitaloceanspaces.com/templates-assets/optiedge-product-showcases-1-template/car-2.jpg',
    'https://optiedge-public-cdn-dev.nyc3.cdn.digitaloceanspaces.com/templates-assets/optiedge-product-showcases-1-template/car-3.jpg',
  ];

  const handleClose = () => {
    navigate('/');
  };

  return (
    <motion.div 
      className="relative w-full h-screen bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        onClick={handleClose}
        className="absolute top-20 right-4 z-50 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg touch-target transition-all"
        aria-label="Close"
      >
        <FaTimes size={24} />
      </button>

      <div className="pt-16 h-full">
        <div className="flex items-center justify-between px-8 py-4 bg-white border-b">
          <h1 className="text-2xl font-bold">2026 Quantum QX7</h1>
          <p className="text-lg text-gray-600">Premium 45 TFSI® quattro® tiptronic®</p>
        </div>

        <div className={`flex h-[calc(100%-4rem)] ${
          orientation === 'portrait' ? 'flex-col' : 'flex-row'
        }`}>
          <div className={`${orientation === 'portrait' ? 'h-1/2' : 'w-2/3'}`}>
            <ImageGallery images={images} />
          </div>
          
          <div className={`${
            orientation === 'portrait' ? 'h-1/2' : 'w-1/3'
          } bg-white overflow-y-auto no-scrollbar`}>
            <TrimSelector />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;