import React from 'react';

interface CreativeTechLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'badge' | 'gold' | 'horizontal';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const CreativeTechLogo: React.FC<CreativeTechLogoProps> = ({ 
  className = '', 
  variant = 'badge',
  size = 'md' 
}) => {
  // Size metrics
  const sizeMap = {
    xs: { textPrimary: 'text-xs', textSecondary: 'text-[10px]', padding: 'px-2 py-1', height: 'h-6' },
    sm: { textPrimary: 'text-sm sm:text-base', textSecondary: 'text-xs sm:text-sm', padding: 'px-2.5 py-1.5', height: 'h-8' },
    md: { textPrimary: 'text-base sm:text-lg', textSecondary: 'text-sm sm:text-base', padding: 'px-3.5 py-2', height: 'h-10' },
    lg: { textPrimary: 'text-xl sm:text-2xl', textSecondary: 'text-base sm:text-lg', padding: 'px-5 py-3', height: 'h-14' }
  };

  const currentSize = sizeMap[size];

  // Horizontal variant
  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-1 font-sans font-black tracking-tight select-none ${className}`}>
        <span className="text-white text-sm sm:text-base">creativetech</span>
        <span className="text-[#E1B132] text-sm sm:text-base">.studio</span>
      </div>
    );
  }

  const isBadge = variant === 'badge';
  const isLightText = variant === 'light' || variant === 'badge';
  const isGold = variant === 'gold';

  return (
    <div 
      className={`inline-flex items-center justify-center select-none font-sans font-black tracking-[-0.04em] transition-transform duration-200 ${
        isBadge 
          ? `bg-[#000000] text-white ${currentSize.padding} rounded-[4px] border border-white/20 shadow-md hover:border-[#E1B132]/60` 
          : ''
      } ${className}`}
    >
      <div className="flex flex-col leading-[0.90] text-left">
        <span className={`${currentSize.textPrimary} lowercase ${isGold ? 'text-[#E1B132]' : isLightText ? 'text-white' : 'text-black'}`}>
          creativetech
        </span>
        <span className={`${currentSize.textSecondary} lowercase flex items-center ${isGold ? 'text-white' : isLightText ? 'text-white' : 'text-black'}`}>
          <span className="text-[#E1B132] font-black mr-[1px]">.</span>studio
        </span>
      </div>
    </div>
  );
};
