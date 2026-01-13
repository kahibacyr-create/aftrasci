
import React, { useState, useEffect } from 'react';
import { useStore } from '../services/store';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 'md' }) => {
  const { appLogo } = useStore();
  const [error, setError] = useState(false);

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  const selectedSize = sizes[size];

  // Si on change de logo dans le store, on réinitialise l'état d'erreur
  useEffect(() => {
    setError(false);
  }, [appLogo]);

  // Si l'image personnalisée OU logo.png échoue, on affiche ce SVG de secours haute qualité
  if (error || (!appLogo && error)) {
    return (
      <div className={`${selectedSize} ${className} flex items-center justify-center bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl shadow-lg shadow-orange-200 transition-all duration-300`}>
        <svg viewBox="0 0 100 100" className="w-2/3 h-2/3 text-white fill-current">
          <path d="M50 5 L95 25 L95 75 L50 95 L5 75 L5 25 Z" fill="none" stroke="currentColor" strokeWidth="4" />
          <text x="50" y="62" textAnchor="middle" fontSize="35" fontWeight="900" style={{ fontFamily: 'Inter, sans-serif' }}>ATS</text>
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>
    );
  }

  return (
    <img 
      src={appLogo || "logo.png"} 
      alt="ATS Logo" 
      className={`${selectedSize} ${className} object-contain transition-all duration-300`}
      onError={() => setError(true)}
    />
  );
};

export default Logo;
