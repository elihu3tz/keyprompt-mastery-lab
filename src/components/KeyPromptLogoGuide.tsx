
import React from 'react';
import { Sparkles } from 'lucide-react';

interface KeyPromptLogoGuideProps {
  size?: 'sm' | 'md' | 'lg';
  showSparkles?: boolean;
  message?: string;
}

export const KeyPromptLogoGuide: React.FC<KeyPromptLogoGuideProps> = ({ 
  size = 'md', 
  showSparkles = false,
  message 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg', 
    lg: 'w-16 h-16 text-xl'
  };
  
  return (
    <div className="flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 rounded-2xl flex items-center justify-center text-green-400 font-mono font-bold shadow-lg border-2 border-slate-500 relative overflow-hidden`}>
        {showSparkles && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-400/10 to-transparent animate-pulse"></div>
            <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-400 animate-bounce" />
          </>
        )}
        <span className="relative z-10">&gt;_</span>
      </div>
      
      {message && (
        <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-gray-200 relative">
          <p className="text-sm font-medium text-gray-800">{message}</p>
          {/* Speech bubble tail */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-white border-l border-b border-gray-200 rotate-45"></div>
        </div>
      )}
    </div>
  );
};
