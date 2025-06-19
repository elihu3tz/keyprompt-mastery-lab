
import React, { useState } from 'react';
import { Check, Lock, Play, Star, Trophy, Zap } from 'lucide-react';
import { LessonBubble } from './LessonBubble';
import { ChapterBanner } from './ChapterBanner';
import { Checkpoint } from './Checkpoint';
import { PracticeIsland } from './PracticeIsland';

interface Lesson {
  id: number;
  title: string;
  tag: string;
  xp: number;
  gameType: string;
  chapter: number;
  position: { x: number; y: number };
  isCheckpoint?: boolean;
}

interface LearningPathProps {
  completedLessons: number[];
  onLessonClick: (lesson: Lesson) => void;
}

export const LearningPath: React.FC<LearningPathProps> = ({ completedLessons, onLessonClick }) => {
  const lessons: Lesson[] = [
    // Chapter 1: Winding path starts left, curves right
    { id: 1, title: 'System Purpose Basics', tag: 'system_purpose', xp: 15, gameType: 'fill', chapter: 1, position: { x: 20, y: 100 } },
    { id: 2, title: 'User Intent Clarity', tag: 'user', xp: 12, gameType: 'match', chapter: 1, position: { x: 40, y: 180 } },
    { id: 3, title: 'Instruction Essentials', tag: 'instructions', xp: 18, gameType: 'fill', chapter: 1, position: { x: 60, y: 120 } },
    { id: 4, title: 'Output Format Focus', tag: 'output_format', xp: 15, gameType: 'missing', chapter: 1, position: { x: 80, y: 200 } },
    { id: 5, title: 'Mini Challenge', tag: 'challenge', xp: 30, gameType: 'typing', chapter: 1, position: { x: 50, y: 280 }, isCheckpoint: true },
    
    // Chapter 2: Path curves back left
    { id: 6, title: 'Grammar Genie', tag: 'grammar', xp: 20, gameType: 'fill', chapter: 2, position: { x: 30, y: 360 } },
    { id: 7, title: 'Culinary Creator', tag: 'recipe', xp: 25, gameType: 'build', chapter: 2, position: { x: 70, y: 420 } },
    { id: 8, title: 'Emoji Encoder', tag: 'emoji', xp: 22, gameType: 'spot', chapter: 2, position: { x: 45, y: 500 } },
    { id: 9, title: 'Motivational Muse', tag: 'support', xp: 18, gameType: 'missing', chapter: 2, position: { x: 25, y: 580 } },
    { id: 10, title: 'Interview Crafter', tag: 'interview', xp: 20, gameType: 'match', chapter: 2, position: { x: 65, y: 640 } },
    { id: 11, title: 'Solo Challenge', tag: 'solo', xp: 35, gameType: 'typing', chapter: 2, position: { x: 50, y: 720 }, isCheckpoint: true },
    
    // Chapter 3: Final curve to center
    { id: 12, title: 'Excel Expert', tag: 'excel', xp: 20, gameType: 'fill', chapter: 3, position: { x: 35, y: 800 } },
    { id: 13, title: 'Story Sidekick', tag: 'story', xp: 28, gameType: 'build', chapter: 3, position: { x: 55, y: 880 } },
    { id: 14, title: 'SQL Sorcerer', tag: 'sql', xp: 25, gameType: 'spot', chapter: 3, position: { x: 75, y: 940 } },
    { id: 15, title: 'Brand Builder', tag: 'brand', xp: 22, gameType: 'missing', chapter: 3, position: { x: 40, y: 1020 } },
    { id: 16, title: 'Code Clarifier', tag: 'code', xp: 18, gameType: 'choice', chapter: 3, position: { x: 60, y: 1100 } },
    { id: 17, title: 'Advanced Lab', tag: 'advanced', xp: 40, gameType: 'typing', chapter: 3, position: { x: 50, y: 1180 }, isCheckpoint: true }
  ];

  const getConnectionPath = (from: Lesson, to: Lesson) => {
    const controlX = (from.position.x + to.position.x) / 2;
    const controlY = from.position.y + 40;
    return `M ${from.position.x} ${from.position.y + 30} Q ${controlX} ${controlY} ${to.position.x} ${to.position.y}`;
  };

  const chapters = [
    { id: 1, title: 'Prompt Foundations', icon: '📘', startY: 80 },
    { id: 2, title: 'Apply XML Tags', icon: '📗', startY: 340 },
    { id: 3, title: 'Advanced Prompting', icon: '📙', startY: 780 }
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 px-4 py-8">
      {/* SVG for curved paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ height: '1300px' }}>
        {lessons.slice(0, -1).map((lesson, index) => {
          const nextLesson = lessons[index + 1];
          const isCompleted = completedLessons.includes(lesson.id);
          return (
            <path
              key={`path-${lesson.id}`}
              d={getConnectionPath(lesson, nextLesson)}
              stroke={isCompleted ? "#10B981" : "#D1D5DB"}
              strokeWidth="4"
              fill="none"
              strokeDasharray={isCompleted ? "0" : "8,8"}
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      {/* Chapter Banners */}
      {chapters.map(chapter => (
        <ChapterBanner
          key={chapter.id}
          title={chapter.title}
          icon={chapter.icon}
          position={{ x: 10, y: chapter.startY }}
        />
      ))}

      {/* Lesson Bubbles */}
      {lessons.map(lesson => {
        const isCompleted = completedLessons.includes(lesson.id);
        const isLocked = lesson.id > Math.max(...completedLessons, 0) + 1;
        const isActive = lesson.id === Math.max(...completedLessons, 0) + 1;

        if (lesson.isCheckpoint) {
          return (
            <Checkpoint
              key={lesson.id}
              lesson={lesson}
              isCompleted={isCompleted}
              isLocked={isLocked}
              isActive={isActive}
              onClick={() => onLessonClick(lesson)}
            />
          );
        }

        return (
          <LessonBubble
            key={lesson.id}
            lesson={lesson}
            isCompleted={isCompleted}
            isLocked={isLocked}
            isActive={isActive}
            onClick={() => onLessonClick(lesson)}
          />
        );
      })}

      {/* Practice Island - floating off main path */}
      <PracticeIsland position={{ x: 85, y: 400 }} />
      
      {/* Scroll indicator at bottom */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-500 text-sm animate-bounce">
        ↓ Continue your journey ↓
      </div>
    </div>
  );
};
