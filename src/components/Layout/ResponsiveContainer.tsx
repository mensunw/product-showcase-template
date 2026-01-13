import React from 'react';
import { useOrientation } from '../../hooks/useOrientation';

interface ResponsiveContainerProps {
  children: React.ReactNode;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({ children }) => {
  const orientation = useOrientation();
  
  return (
    <div className={`w-full h-full ${orientation === 'portrait' ? 'portrait' : 'landscape'}`}>
      {children}
    </div>
  );
};