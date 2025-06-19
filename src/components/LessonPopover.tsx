
import React from 'react';
import { X, Clock, Star, Target, Play } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  tag: string;
  xp: number;
  gameType: string;
  chapter: number;
  position: { x: number; y: number };
}

interface LessonPopoverProps {
  lesson: Lesson;
  isVisible: boolean;
  position: { x: number; y: number };
  onClose: () => void;
}

export const LessonPopover: React.FC<LessonPopoverProps> = ({
  lesson,
  isVisible,
  position,
  onClose
}) => {
  if (!isVisible || !lesson) return null;

  const gameTypeNames = {
    'fill': 'Fill in the Tag',
    'match': 'Match the Tag',
    'build': 'Build a Prompt',
    'spot': 'Spot the Mistake',
    'missing': 'Which Tag is Missing?',
    'choice': 'Multiple Choice',
    'typing': 'Typing Challenge'
  };

  const gameTypeColors = {
    'fill': '#3B82F6',
    'match': '#8B5CF6',
    'build': '#10B981',
    'spot': '#EF4444',
    'missing': '#F59E0B',
    'choice': '#6366F1',
    'typing': '#DC2626'
  };

  return (
    <div 
      className="fixed z-50 bg-white rounded-2xl shadow-2xl border-2 border-gray-100 p-6 w-80 animate-in fade-in slide-in-from-bottom-2 duration-200"
      style={{
        left: Math.min(position.x, window.innerWidth - 340),
        top: Math.max(10, position.y - 200)
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-800 mb-1">{lesson.title}</h3>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-brand-teal/10 text-brand-teal border border-brand-teal/30">
              &lt;{lesson.tag}&gt;
            </span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 p-1 ml-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Game Type */}
      <div className="mb-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <div 
            className="p-2 rounded-lg shadow-sm"
            style={{ 
              backgroundColor: `${gameTypeColors[lesson.gameType]}15`, 
              color: gameTypeColors[lesson.gameType] 
            }}
          >
            <Target className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-gray-800">{gameTypeNames[lesson.gameType]}</h4>
            <p className="text-xs text-gray-600 mt-1">Interactive lesson format</p>
          </div>
        </div>
      </div>

      {/* Lesson Stats */}
      <div className="flex items-center justify-between text-xs text-gray-600 mb-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <Star className="w-3 h-3 text-yellow-500" />
          <span>{lesson.xp} XP</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3" />
          <span>10 min</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-3 h-3" />
          <span>Beginner</span>
        </div>
      </div>

      {/* Start button */}
      <button className="w-full bg-gradient-to-r from-brand-teal to-green-500 hover:from-brand-teal/90 hover:to-green-500/90 text-white py-3 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
        <Play className="w-5 h-5" fill="currentColor" />
        Start Lesson
      </button>
    </div>
  );
};
