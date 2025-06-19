
import React from 'react';

interface ChapterBannerProps {
  title: string;
  icon: string;
  position: { x: number; y: number };
}

export const ChapterBanner: React.FC<ChapterBannerProps> = ({ title, icon, position }) => {
  return (
    <div 
      className="absolute z-30"
      style={{ 
        left: `${position.x}%`, 
        top: `${position.y}px`
      }}
    >
      <div className="bg-white/95 backdrop-blur-sm border-2 border-gray-200 rounded-2xl px-6 py-4 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{icon}</span>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            <p className="text-sm text-gray-600">Master these XML tags</p>
          </div>
        </div>
      </div>
    </div>
  );
};
