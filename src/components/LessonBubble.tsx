
import React, { useState } from 'react';
import { Check, Lock, Play, Star, Clock, Target } from 'lucide-react';
import { LessonPopover } from './LessonPopover';

interface Lesson {
  id: number;
  title: string;
  tag: string;
  xp: number;
  gameType: string;
  chapter: number;
  position: { x: number; y: number };
}

interface LessonBubbleProps {
  lesson: Lesson;
  isCompleted: boolean;
  isLocked: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const LessonBubble: React.FC<LessonBubbleProps> = ({
  lesson,
  isCompleted,
  isLocked,
  isActive,
  onClick
}) => {
  const [showPopover, setShowPopover] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPopoverPosition({
      x: rect.right + 10,
      y: rect.top
    });
    setShowPopover(true);
  };

  const getBubbleStyle = () => {
    if (isCompleted) return 'bg-gradient-to-br from-green-400 to-green-600 border-green-500 shadow-lg shadow-green-500/25 animate-bounce';
    if (isActive) return 'bg-gradient-to-br from-brand-teal to-green-500 border-brand-teal shadow-lg shadow-brand-teal/30 animate-pulse scale-110';
    if (isLocked) return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400 opacity-50';
    return 'bg-gradient-to-br from-gray-200 to-gray-300 border-gray-300 hover:scale-105';
  };

  const getStatusIcon = () => {
    if (isCompleted) return <Check className="w-6 h-6 text-white" strokeWidth={3} />;
    if (isLocked) return <Lock className="w-5 h-5 text-gray-500" />;
    if (isActive) return <Play className="w-5 h-5 text-white" fill="currentColor" />;
    return <span className="text-lg font-bold text-gray-600">{lesson.id}</span>;
  };

  const getGameTypeIcon = () => {
    const iconMap = {
      'fill': '✏️',
      'match': '🔗',
      'build': '🏗️',
      'spot': '👀',
      'missing': '❓',
      'choice': '📝',
      'typing': '⌨️'
    };
    return iconMap[lesson.gameType] || '📝';
  };

  return (
    <>
      <div 
        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
        style={{ 
          left: `${lesson.position.x}%`, 
          top: `${lesson.position.y}px`,
          zIndex: isActive ? 20 : 10
        }}
        onClick={!isLocked ? onClick : undefined}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setShowPopover(false)}
      >
        {/* Main bubble */}
        <div className={`
          w-20 h-20 rounded-full border-4 flex items-center justify-center relative
          transition-all duration-300 ${getBubbleStyle()}
          ${!isLocked ? 'hover:scale-110 transform' : 'cursor-not-allowed'}
        `}>
          {getStatusIcon()}
          
          {/* XP badge */}
          {!isLocked && (
            <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border-2 border-white shadow-lg">
              {lesson.xp}
            </div>
          )}
          
          {/* Game type indicator */}
          <div className="absolute -bottom-2 -left-2 bg-white rounded-full w-8 h-8 flex items-center justify-center border-2 border-gray-200 shadow-lg">
            <span className="text-sm">{getGameTypeIcon()}</span>
          </div>
        </div>

        {/* Tag label */}
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <div className={`
            px-3 py-1 rounded-lg text-xs font-mono font-bold border-2 shadow-sm
            ${isCompleted ? 'bg-green-50 text-green-700 border-green-200' :
              isActive ? 'bg-brand-teal/10 text-brand-teal border-brand-teal/30' :
              isLocked ? 'bg-gray-50 text-gray-500 border-gray-200' :
              'bg-white text-gray-700 border-gray-200'}
          `}>
            &lt;{lesson.tag}&gt;
          </div>
        </div>

        {/* Active lesson glow effect */}
        {isActive && (
          <div className="absolute inset-0 rounded-full bg-brand-teal/20 animate-ping"></div>
        )}
      </div>

      <LessonPopover
        lesson={lesson}
        isVisible={showPopover}
        position={popoverPosition}
        onClose={() => setShowPopover(false)}
      />
    </>
  );
};
