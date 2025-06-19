
import React, { useState } from 'react';
import { Check, Lock, Play, User, List, FileText, Trophy, Flag } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { LessonPopover } from './LessonPopover';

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
  const [selectedTab, setSelectedTab] = useState(1);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const lessons: Lesson[] = [
    // Chapter 1: Prompt Structure
    { id: 1, title: 'system_purpose', tag: 'system_purpose', xp: 15, gameType: 'fill', chapter: 1 },
    { id: 2, title: 'user', tag: 'user', xp: 12, gameType: 'match', chapter: 1 },
    { id: 3, title: 'instructions', tag: 'instructions', xp: 18, gameType: 'fill', chapter: 1 },
    { id: 4, title: 'output_format', tag: 'output_format', xp: 15, gameType: 'missing', chapter: 1 },
    { id: 5, title: 'Checkpoint', tag: 'checkpoint', xp: 30, gameType: 'test', chapter: 1, isCheckpoint: true },
    
    // Chapter 2: Creativity
    { id: 6, title: 'example', tag: 'example', xp: 20, gameType: 'fill', chapter: 2 },
    { id: 7, title: 'style', tag: 'style', xp: 25, gameType: 'build', chapter: 2 },
    { id: 8, title: 'Checkpoint', tag: 'checkpoint', xp: 35, gameType: 'test', chapter: 2, isCheckpoint: true },
    
    // Chapter 3: Advanced Testing
    { id: 9, title: 'tone', tag: 'tone', xp: 22, gameType: 'fill', chapter: 3 },
    { id: 10, title: 'length_limit', tag: 'length_limit', xp: 18, gameType: 'missing', chapter: 3 },
    { id: 11, title: 'rule_logic', tag: 'rule_logic', xp: 25, gameType: 'build', chapter: 3 },
    { id: 12, title: 'Final Test', tag: 'final', xp: 40, gameType: 'test', chapter: 3, isCheckpoint: true }
  ];

  const chapters = [
    { id: 1, title: 'Prompt Structure', unlocked: true },
    { id: 2, title: 'Creativity', unlocked: completedLessons.includes(5) },
    { id: 3, title: 'Testing', unlocked: completedLessons.includes(8) }
  ];

  const getTagIcon = (tag: string) => {
    const iconMap = {
      'system_purpose': <Check className="w-6 h-6 text-white" />,
      'user': <User className="w-6 h-6 text-white" />,
      'instructions': <List className="w-6 h-6 text-white" />,
      'output_format': <FileText className="w-6 h-6 text-white" />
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

  const handleLessonClick = (lesson: Lesson) => {
    const { isLocked } = getLessonState(lesson);
    if (isLocked) return;
    
    setSelectedLesson(lesson);
    setShowLessonModal(true);
  };

  const handleStartLesson = () => {
    setShowLessonModal(false);
    onLessonClick(selectedLesson!);
  };

  const handleTestOut = () => {
    setShowLessonModal(false);
    setShowSkipModal(true);
  };

  const handleStartTest = () => {
    setShowSkipModal(false);
    setShowSuccessModal(true);
  };

  const handleSuccessContinue = () => {
    setShowSuccessModal(false);
    // Mark lesson as completed
    if (selectedLesson) {
      completedLessons.push(selectedLesson.id);
    }
  };

  const currentChapterLessons = lessons.filter(l => l.chapter === selectedTab);

  return (
    <div className="max-w-md mx-auto">
      {/* Chapter Tabs */}
      <div className="flex gap-2 mb-6 p-2">
        {chapters.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => chapter.unlocked && setSelectedTab(chapter.id)}
            className={`flex-1 py-3 px-4 rounded-full font-bold text-sm transition-all ${
              selectedTab === chapter.id
                ? 'bg-brand-teal text-white shadow-lg'
                : chapter.unlocked
                ? 'bg-orange-200 text-orange-800 hover:bg-orange-300'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!chapter.unlocked}
          >
            {chapter.title}
          </button>
        ))}
        <div className="flex items-center px-4 py-3 bg-orange-200 rounded-full">
          <span className="text-orange-800 font-bold text-sm">✦ 145 CP</span>
        </div>
      </div>

      {/* Chapter Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {chapters.find(c => c.id === selectedTab)?.title}
        </h2>
      </div>

      {/* Lessons Grid */}
      <div className="space-y-4 mb-8">
        {currentChapterLessons.map((lesson) => {
          const { isCompleted, isLocked, isActive } = getLessonState(lesson);
          
          if (lesson.isCheckpoint) {
            return (
              <div key={lesson.id} className="flex justify-center">
                <button
                  onClick={() => handleLessonClick(lesson)}
                  disabled={isLocked}
                  className={`w-full max-w-xs py-4 px-6 rounded-2xl font-bold text-white text-lg transition-all ${
                    isCompleted
                      ? 'bg-yellow-500 shadow-lg'
                      : isActive
                      ? 'bg-brown-600 hover:bg-brown-700 shadow-lg'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Flag className="w-6 h-6" />
                    <span>Checkpoint Quiz</span>
                  </div>
                  <div className="text-sm mt-1 opacity-90">
                    Pass to unlock next area!
                  </div>
                </button>
              </div>
            );
          }

          return (
            <div key={lesson.id} className="flex justify-center">
              <button
                onClick={() => handleLessonClick(lesson)}
                disabled={isLocked}
                className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-green-500 border-green-400 text-white shadow-lg'
                    : isActive
                    ? 'bg-brand-teal border-teal-400 text-white shadow-lg animate-pulse'
                    : isLocked
                    ? 'bg-gray-300 border-gray-400 text-gray-500 cursor-not-allowed'
                    : 'bg-gray-200 border-gray-300 text-gray-600 hover:scale-105'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-8 h-8" strokeWidth={3} />
                ) : isLocked ? (
                  <Lock className="w-6 h-6" />
                ) : isActive ? (
                  <Play className="w-6 h-6" fill="currentColor" />
                ) : (
                  getTagIcon(lesson.tag)
                )}
              </button>
              <div className="ml-4 flex items-center">
                <span className="text-gray-700 font-mono">
                  &lt;{lesson.tag}&gt;
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Practice Mode Button */}
      <div className="mb-6">
        <button className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-2xl transition-colors shadow-lg">
          PRACTICE MODE
        </button>
      </div>

      {/* Lesson Modal */}
      <Dialog open={showLessonModal} onOpenChange={setShowLessonModal}>
        <DialogContent className="max-w-sm mx-auto">
          <DialogHeader>
            <div className="flex gap-2 mb-4">
              <button className="px-4 py-2 bg-brand-teal text-white rounded-full text-sm font-bold">
                Prompt Structure
              </button>
              <button className="px-4 py-2 bg-orange-200 text-orange-800 rounded-full text-sm font-bold">
                Creativity
              </button>
            </div>
          </DialogHeader>
          
          <div className="text-center py-8">
            <div className="flex justify-center mb-4">
              <div className="flex gap-2">
                <div className="w-4 h-4 bg-brand-teal rounded-full"></div>
                <div className="w-4 h-4 bg-brand-teal rounded-full"></div>
                <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-8">
              &lt;{selectedLesson?.tag}&gt;
            </h3>
            
            <div className="space-y-4">
              <button
                onClick={handleStartLesson}
                className="w-full py-4 bg-brand-teal hover:bg-teal-600 text-white font-bold text-lg rounded-2xl transition-colors"
              >
                Start Lesson
              </button>
              <button
                onClick={handleTestOut}
                className="w-full py-4 bg-orange-200 hover:bg-orange-300 text-orange-800 font-bold text-lg rounded-2xl transition-colors"
              >
                Test Out
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Skip Test Modal */}
      <Dialog open={showSkipModal} onOpenChange={setShowSkipModal}>
        <DialogContent className="max-w-sm mx-auto">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-brand-teal rounded-full mx-auto mb-6"></div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-8">
              Skip and reach next level?
            </h3>
            
            <div className="space-y-4">
              <button
                onClick={handleStartTest}
                className="w-full py-4 bg-brand-teal hover:bg-teal-600 text-white font-bold text-lg rounded-2xl transition-colors"
              >
                START TEST
              </button>
              <button
                onClick={() => setShowSkipModal(false)}
                className="w-full py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold text-lg rounded-2xl transition-colors"
              >
                CANCEL
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="max-w-sm mx-auto">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-brand-teal rounded-full mx-auto mb-6 relative">
              <div className="absolute inset-0 bg-brand-teal rounded-full"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 bg-brand-teal rounded-full"></div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-8">
              new level reached!
            </h3>
            
            <button
              onClick={handleSuccessContinue}
              className="w-full py-4 bg-orange-300 hover:bg-orange-400 text-orange-900 font-bold text-lg rounded-2xl transition-colors"
            >
              Continue
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
