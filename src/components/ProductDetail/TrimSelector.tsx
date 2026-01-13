import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface TrimOption {
  name: string;
  price: string;
  features: string[];
}

const trimOptions: TrimOption[] = [
  {
    name: 'Premium',
    price: 'from $62,000',
    features: [
      'Quantum Signature Care 3yr/30K (whichever occurs first) scheduled maintenance plan',
      '19" 5-arm-star design wheels',
      'Matrix-design LED headlights with DRL signature',
      'Adaptive cruise assist with lane guidance',
      'Quantum smartphone interface (wireless Apple CarPlay® and Android Auto)',
      'Quantum virtual cockpit plus',
    ],
  },
  {
    name: 'Premium Plus',
    price: 'from $65,800',
    features: [
      'All Premium features plus:',
      '20" 5-double-spoke design wheels',
      'Panoramic sunroof',
      'Bang & Olufsen® 3D Premium Sound System',
      'Head-up display',
      'Wireless charging',
    ],
  },
  {
    name: 'Prestige',
    price: 'from $76,900',
    features: [
      'All Premium Plus features plus:',
      '21" 5-V-spoke design wheels',
      'Adaptive air suspension',
      'Executive rear seat package',
      'Laser light technology',
      'Night vision assistant',
    ],
  },
];

export const TrimSelector: React.FC = () => {
  const [selectedTrim, setSelectedTrim] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="p-8">
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-2">Step 1 of 7</p>
        <h2 className="text-3xl font-bold mb-4">Trimline and engine</h2>
        <h3 className="text-xl text-gray-600 mb-6">Trimline</h3>
      </div>

      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-4">Compare Trimlines</p>
        
        <div className="space-y-4">
          {trimOptions.map((trim, index) => (
            <motion.div
              key={index}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                selectedTrim === index 
                  ? 'border-black bg-gray-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onClick={() => {
                setSelectedTrim(index);
                setShowDetails(true);
              }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center mb-4">
                <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                  selectedTrim === index ? 'border-black' : 'border-gray-400'
                }`}>
                  {selectedTrim === index && (
                    <div className="w-3 h-3 rounded-full bg-black" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold">{trim.name}</h4>
                  <p className="text-gray-600">{trim.price}</p>
                </div>
              </div>

              {selectedTrim === index && showDetails && (
                <motion.div 
                  className="mt-4 pt-4 border-t"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <ul className="space-y-2">
                    {trim.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-gray-400 mr-2">•</span>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-blue-600 text-sm underline mb-6"
      >
        {showDetails ? 'Hide Details' : 'View key feature info'}
      </button>

      <div className="mt-8 pt-8 border-t">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg">Total MSRP</span>
          <span className="text-2xl font-bold">$63,295</span>
        </div>
        <button className="text-blue-600 text-sm underline">
          Show price details
        </button>
      </div>

      <motion.button
        className="w-full mt-8 py-4 bg-black text-white font-semibold rounded hover:bg-gray-800 transition-colors"
        whileTap={{ scale: 0.98 }}
      >
        Summary
      </motion.button>
    </div>
  );
};