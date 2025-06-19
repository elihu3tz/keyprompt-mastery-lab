
import React from 'react';
import { Target, Zap, Clock } from 'lucide-react';

interface PracticeIslandProps {
  position: { x: number; y: number };
}

export const PracticeIsland: React.FC<PracticeIslandProps> = ({ position }) => {
  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
      style={{ 
        left: `${position.x}%`, 
        top: `${position.y}px`
      }}
    >
      {/* Floating island effect */}
      <div className="relative">
        {/* Island base */}
        <div className="bg-orange-100 border-4 border-orange-300 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-orange-800 mb-2">Practice Mode</h3>
            <p className="text-sm text-orange-700 mb-3">Test your skills!</p>
            
            {/* Mini practice options */}
            <div className="flex gap-2 justify-center">
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-blue-600 block">5min</span>
              </div>
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <Target className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-600 block">Mixed</span>
              </div>
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <Zap className="w-4 h-4 text-red-500" />
                <span className="text-xs text-red-600 block">Speed</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating animation */}
        <div className="absolute inset-0 bg-orange-200/30 rounded-3xl blur-lg animate-pulse -z-10"></div>
      </div>
    </div>
  );
};
