
import React from 'react';
import { Trophy, Star, Zap } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  tag: string;
  xp: number;
  gameType: string;
  chapter: number;
  position: { x: number; y: number };
}

interface CheckpointProps {
  lesson: Lesson;
  isCompleted: boolean;
  isLocked: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const Checkpoint: React.FC<CheckpointProps> = ({
  lesson,
  isCompleted,
  isLocked,
  isActive,
  onClick
}) => {
  const getBubbleStyle = () => {
    if (isCompleted) return 'bg-gradient-to-br from-yellow-400 to-orange-500 border-orange-400 shadow-xl shadow-orange-500/25';
    if (isActive) return 'bg-gradient-to-br from-blue-500 to-purple-600 border-blue-400 shadow-xl shadow-blue-500/30 animate-pulse scale-110';
    if (isLocked) return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400 opacity-50';
    return 'bg-gradient-to-br from-blue-400 to-blue-600 border-blue-400';
  };

  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
      style={{ 
        left: `${lesson.position.x}%`, 
        top: `${lesson.position.y}px`
      }}
      onClick={!isLocked ? onClick : undefined}
    >
      {/* Checkpoint bubble - larger than regular lessons */}
      <div className={`
        w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center relative
        transition-all duration-300 ${getBubbleStyle()}
        ${!isLocked ? 'hover:scale-110 transform' : 'cursor-not-allowed'}
      `}>
        <Trophy className="w-8 h-8 text-white mb-1" />
        <span className="text-xs font-bold text-white">CHECKPOINT</span>
        
        {/* Mega XP badge */}
        <div className="absolute -top-3 -right-3 bg-yellow-400 text-yellow-900 rounded-full w-12 h-12 flex items-center justify-center text-sm font-black border-3 border-white shadow-xl">
          {lesson.xp}
        </div>
        
        {/* Checkpoint indicator */}
        <div className="absolute -bottom-3 -left-3 bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center border-3 border-white shadow-xl">
          <Zap className="w-5 h-5" fill="currentColor" />
        </div>
      </div>

      {/* Challenge label */}
      <div className="absolute top-32 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
        <div className={`
          px-4 py-2 rounded-xl text-sm font-bold border-2 shadow-lg
          ${isCompleted ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
            isActive ? 'bg-blue-50 text-blue-700 border-blue-200' :
            isLocked ? 'bg-gray-50 text-gray-500 border-gray-200' :
            'bg-blue-50 text-blue-700 border-blue-200'}
        `}>
          {lesson.title}
        </div>
      </div>

      {/* Active checkpoint glow effect */}
      {isActive && (
        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping scale-150"></div>
      )}
    </div>
  );
};
