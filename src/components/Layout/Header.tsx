import React from 'react';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

export const Header: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white h-16 flex items-center justify-between px-8">
      <div className="flex items-center gap-4">
        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="25" cy="25" r="23" stroke="white" strokeWidth="2"/>
          <path d="M25 5 L25 45 M12 12 L25 25 L38 12 M12 38 L25 25 L38 38" stroke="white" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      
      <h1 className="text-xl font-light tracking-wider">Nexus Motors – Houston South</h1>
      
      <div className="text-sm font-light">
        {format(currentTime, 'MMM d, yyyy • h:mm a')}
      </div>
    </header>
  );
};