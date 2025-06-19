
import React from 'react';
import { Check, Lock, Play, User, List, FileText, ChevronDown } from 'lucide-react';
import { LessonBubble } from './LessonBubble';
import { ChapterBanner } from './ChapterBanner';
import { Checkpoint } from './Checkpoint';

interface Lesson {
  id: number;
  title: string;
  tag: string;
  xp: number;
  gameType: string;
  chapter: number;
  isCheckpoint?: boolean;
}

interface LearningPathProps {
  completedLessons: number[];
  onLessonClick: (lesson: Lesson) => void;
}

export const LearningPath: React.FC<LearningPathProps> = ({ completedLessons, onLessonClick }) => {
  const lessons: Lesson[] = [
    // Chapter 1: Prompt Structure - Linear progression
    { id: 1, title: 'system_purpose', tag: 'system_purpose', xp: 15, gameType: 'fill', chapter: 1 },
    { id: 2, title: 'user', tag: 'user', xp: 12, gameType: 'match', chapter: 1 },
    { id: 3, title: 'instructions', tag: 'instructions', xp: 18, gameType: 'fill', chapter: 1 },
    { id: 4, title: 'output_format', tag: 'output_format', xp: 15, gameType: 'missing', chapter: 1 },
    { id: 5, title: 'Checkpoint', tag: 'checkpoint', xp: 30, gameType: 'test', chapter: 1, isCheckpoint: true },
    
    // Chapter 2: Creativity (all locked initially)
    { id: 6, title: 'example', tag: 'example', xp: 20, gameType: 'fill', chapter: 2 },
    { id: 7, title: 'style', tag: 'style', xp: 25, gameType: 'build', chapter: 2 },
    { id: 8, title: 'Checkpoint', tag: 'checkpoint', xp: 35, gameType: 'test', chapter: 2, isCheckpoint: true },
    
    // Chapter 3: Advanced Testing (all locked initially)
    { id: 9, title: 'tone', tag: 'tone', xp: 22, gameType: 'fill', chapter: 3 },
    { id: 10, title: 'length_limit', tag: 'length_limit', xp: 18, gameType: 'missing', chapter: 3 },
    { id: 11, title: 'rule_logic', tag: 'rule_logic', xp: 25, gameType: 'build', chapter: 3 },
    { id: 12, title: 'Final Test', tag: 'final', xp: 40, gameType: 'test', chapter: 3, isCheckpoint: true }
  ];

  const getTagIcon = (tag: string) => {
    const iconMap = {
      'system_purpose': <Check className="w-6 h-6 text-white" />,
      'user': <User className="w-6 h-6 text-white" />,
      'instructions': <List className="w-6 h-6 text-white" />,
      'output_format': <FileText className="w-6 h-6 text-white" />,
      'example': <FileText className="w-6 h-6 text-white" />,
      'style': <FileText className="w-6 h-6 text-white" />,
      'tone': <FileText className="w-6 h-6 text-white" />,
      'length_limit': <FileText className="w-6 h-6 text-white" />,
      'rule_logic': <FileText className="w-6 h-6 text-white" />
    };
    return iconMap[tag] || <FileText className="w-6 h-6 text-white" />;
  };

  const getLessonState = (lesson: Lesson) => {
    const isCompleted = completedLessons.includes(lesson.id);
    const maxCompleted = Math.max(...completedLessons, 0);
    const isLocked = lesson.id > maxCompleted + 1;
    const isActive = lesson.id === maxCompleted + 1;
    
    return { isCompleted, isLocked, isActive };
  };

  const getBubbleStyle = (lesson: Lesson) => {
    const { isCompleted, isLocked, isActive } = getLessonState(lesson);
    
    if (isCompleted) return 'bg-gradient-to-br from-green-400 to-green-600 border-green-500 shadow-lg';
    if (isActive) return 'bg-gradient-to-br from-brand-teal to-green-500 border-brand-teal shadow-lg animate-pulse';
    if (isLocked) return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400 opacity-60';
    return 'bg-gradient-to-br from-gray-200 to-gray-300 border-gray-300';
  };

  const getConnectionStyle = (lesson: Lesson) => {
    const { isCompleted } = getLessonState(lesson);
    return isCompleted ? 'bg-green-400' : 'bg-gray-300';
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4">
      {/* Chapter 1: Prompt Structure */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Chapter 1:</h2>
        <h3 className="text-xl font-semibold text-gray-700 mb-3">Prompt Structure</h3>
        <p className="text-gray-600 text-sm">Master the basic structure of a prompt</p>
      </div>

      {/* Linear lesson progression */}
      <div className="flex flex-col items-center space-y-6">
        {lessons.filter(l => l.chapter === 1).map((lesson, index) => {
          const { isCompleted, isLocked, isActive } = getLessonState(lesson);
          
          if (lesson.isCheckpoint) {
            return (
              <div key={lesson.id} className="flex flex-col items-center">
                {/* Connection line before checkpoint */}
                <div className={`w-1 h-8 ${getConnectionStyle(lessons[index - 1])} rounded-full`}></div>
                
                {/* Checkpoint */}
                <div 
                  className={`w-20 h-20 rounded-full border-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                    isCompleted ? 'bg-gradient-to-br from-yellow-400 to-orange-500 border-orange-400' :
                    isActive ? 'bg-gradient-to-br from-blue-500 to-purple-600 border-blue-400 animate-pulse' :
                    'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400 opacity-60'
                  } ${!isLocked ? 'hover:scale-105' : 'cursor-not-allowed'}`}
                  onClick={!isLocked ? () => onLessonClick(lesson) : undefined}
                >
                  <span className="text-2xl">🏰</span>
                  <span className="text-xs font-bold text-white">TEST</span>
                </div>
                
                <div className="mt-2 text-center">
                  <p className="font-bold text-gray-800">CHECKPOINT</p>
                  <p className="text-sm text-gray-600">Test Your Understanding</p>
                </div>
              </div>
            );
          }

          return (
            <div key={lesson.id} className="flex flex-col items-center">
              {/* Lesson bubble */}
              <div 
                className={`w-16 h-16 rounded-full border-4 flex items-center justify-center cursor-pointer transition-all duration-300 ${getBubbleStyle(lesson)} ${
                  !isLocked ? 'hover:scale-105' : 'cursor-not-allowed'
                }`}
                onClick={!isLocked ? () => onLessonClick(lesson) : undefined}
              >
                {isCompleted ? (
                  <Check className="w-8 h-8 text-white" strokeWidth={3} />
                ) : isLocked ? (
                  <Lock className="w-6 h-6 text-gray-500" />
                ) : isActive ? (
                  <Play className="w-6 h-6 text-white" fill="currentColor" />
                ) : (
                  getTagIcon(lesson.tag)
                )}
              </div>
              
              {/* Lesson label */}
              <div className="mt-3 text-center">
                <p className="font-mono text-sm font-bold text-brand-teal">
                  &lt;{lesson.tag}&gt;
                </p>
              </div>
              
              {/* Connection line to next lesson */}
              {index < lessons.filter(l => l.chapter === 1).length - 1 && (
                <div className={`w-1 h-8 mt-4 ${getConnectionStyle(lesson)} rounded-full`}></div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chapter 2 & 3 Preview (locked) */}
      <div className="mt-16 space-y-8">
        {[2, 3].map(chapterNum => {
          const chapterTitles = {
            2: 'Creativity',
            3: 'Advanced Testing'
          };
          const chapterLessons = lessons.filter(l => l.chapter === chapterNum && !l.isCheckpoint);
          
          return (
            <div key={chapterNum} className="text-center opacity-50">
              <h3 className="text-lg font-semibold text-gray-600 mb-4">{chapterTitles[chapterNum]}</h3>
              <div className="flex justify-center space-x-4">
                {chapterLessons.map(lesson => (
                  <div key={lesson.id} className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-300 border-2 border-gray-400 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1 font-mono">&lt;{lesson.tag}&gt;</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
