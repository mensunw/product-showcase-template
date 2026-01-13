import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useOrientation } from '../../hooks/useOrientation';

export const ProductCard: React.FC = () => {
  const navigate = useNavigate();
  const orientation = useOrientation();

  const handleExploreClick = () => {
    navigate('/product');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className={`relative z-10 flex flex-col items-center justify-center h-full px-8 ${
        orientation === 'portrait' ? 'pt-32' : 'pt-20'
      }`}
    >
      <div className="text-center max-w-5xl">
        <motion.p 
          className="text-gray-300 text-lg mb-4 uppercase tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Models
        </motion.p>

        <motion.h1 
          className={`font-bold text-white mb-4 ${
            orientation === 'portrait' ? 'text-6xl' : 'text-8xl'
          }`}
          style={{ fontFamily: 'system-ui', letterSpacing: '-0.02em' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          NX 450
        </motion.h1>

        <motion.h2 
          className={`text-white mb-6 ${
            orientation === 'portrait' ? 'text-4xl' : 'text-5xl'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          NX 450 Electric SUV
        </motion.h2>

        <motion.p 
          className="text-gray-300 text-xl mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          Starting at $62,250*
        </motion.p>

        <motion.div 
          className={`flex gap-8 justify-center mb-12 ${
            orientation === 'portrait' ? 'flex-col' : 'flex-row'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          <div className="text-center">
            <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">Acceleration 0-60 mph</p>
            <p className="text-2xl font-bold text-white">6.9 sec**</p>
          </div>
          <div className={`w-px bg-gray-600 ${orientation === 'portrait' ? 'hidden' : 'block'}`} />
          <div className="text-center">
            <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">Power @ 5,800-6,100 rpm</p>
            <p className="text-2xl font-bold text-white">255 hp</p>
          </div>
          <div className={`w-px bg-gray-600 ${orientation === 'portrait' ? 'hidden' : 'block'}`} />
          <div className="text-center">
            <p className="text-sm text-gray-400 uppercase tracking-wide mb-1">Torque @ 1,800-4,000 rpm</p>
            <p className="text-2xl font-bold text-white">295 lb-ft</p>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-4 justify-center items-center w-full max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
        >
          <motion.button
            onClick={handleExploreClick}
            className="px-8 py-4 bg-blue-600 text-white font-semibold text-lg rounded hover:bg-blue-700 transition-colors touch-target"
            whileTap={{ scale: 0.95 }}
          >
            Build
          </motion.button>

          <motion.button
            onClick={handleExploreClick}
            className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold text-lg rounded hover:bg-white hover:text-black transition-all touch-target"
            whileTap={{ scale: 0.95 }}
          >
            View Model
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};