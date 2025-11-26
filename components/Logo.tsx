import React from 'react';

export const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-8 h-8 flex items-center justify-center">
        {/* Klint/Brandt Geometry: Circle and Triangle */}
        <div className="absolute inset-0 border-2 border-brandt-dark rounded-full"></div>
        <div className="absolute w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-klint-orange translate-y-[1px]"></div>
        <div className="absolute w-2 h-2 bg-klint-blue rounded-full -top-1 -right-1"></div>
      </div>
      <span className="font-sans font-bold text-xl tracking-tight text-brandt-dark">FemmePhysio</span>
    </div>
  );
};