
import React from 'react';
import { Home, BookOpen, Target, User } from 'lucide-react';
import { KeyPromptLogoGuide } from './KeyPromptLogoGuide';

interface NavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  cp: number;
  streak: number;
}

export const NavBar: React.FC<NavBarProps> = ({ activeTab, onTabChange, cp, streak }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
    { id: 'practice', icon: Target, label: 'Practice' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <>
      {/* Top Bar */}
      <header className="bg-white shadow-sm px-6 py-4 border-b border-gray-100 sticky top-0 z-40">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <KeyPromptLogoGuide size="md" />
            <div>
              <h1 className="text-xl font-bold text-gray-800 tracking-tight">KEYPROMPT</h1>
              <p className="text-xs text-gray-600">Your Prompt Engineering Guide</p>
            </div>
          </div>
          
          {/* Stats Display */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border border-yellow-200 shadow-sm">
              <span className="text-lg">✦</span>
              <span className="font-bold text-yellow-800 text-sm">{cp} CP</span>
            </div>
            <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full border border-orange-200 shadow-sm">
              <span className="text-sm">🔥</span>
              <span className="font-bold text-orange-800 text-sm">{streak} Days</span>
            </div>
          </div>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-100 px-4 py-3 shadow-lg safe-area-pb z-50">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'scale-110 bg-brand-teal/10' 
                    : 'scale-100 opacity-60 hover:opacity-80'
                }`}
              >
                <tab.icon 
                  className={`w-6 h-6 ${
                    isActive 
                      ? 'text-brand-teal' 
                      : 'text-gray-500'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                <span className={`text-xs font-medium ${
                  isActive 
                    ? 'text-brand-teal' 
                    : 'text-gray-500'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
