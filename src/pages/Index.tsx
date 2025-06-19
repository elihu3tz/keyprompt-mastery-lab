
import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Star, ChevronRight, Home, BookOpen, Target, User, Play, ArrowLeft, Check, RotateCcw, Clock, X, Eye, HelpCircle, Zap, Calendar, Lock, CheckCircle } from 'lucide-react';

// Custom Hooks for State Management
const useCP = () => {
  const [cp, setCP] = useState(145);
  const [streak, setStreak] = useState(5);
  
  const awardCP = (amount, reason) => {
    setCP(prev => prev + amount);
    console.log(`+${amount} CP for ${reason}`);
  };
  
  return { cp, streak, awardCP };
};

const useProgress = () => {
  const [completedLessons, setCompletedLessons] = useState([1, 2]); // Start with 2 completed lessons
  const [userCode, setUserCode] = useState('');
  
  const completeLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };
  
  return { 
    completedLessons, 
    completeLesson,
    userCode,
    setUserCode
  };
};

// Enhanced KeyPrompt Logo Component
const KeyPromptLogo = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg', 
    lg: 'w-16 h-16 text-xl'
  };
  
  return (
    <div className={`${sizeClasses[size]} bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800 rounded-2xl flex items-center justify-center text-green-400 font-mono font-bold shadow-lg border-2 border-slate-500 relative overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-400/10 to-transparent"></div>
      <span className="relative z-10">&gt;_</span>
    </div>
  );
};

// CP and Streak Counter Component
const StatsDisplay = ({ cp, streak }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border border-yellow-200 shadow-sm">
        <Star className="w-4 h-4 text-yellow-600" fill="currentColor" />
        <span className="font-bold text-yellow-800 text-sm">{cp} CP</span>
      </div>
      <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full border border-orange-200 shadow-sm">
        <span className="text-sm">🔥</span>
        <span className="font-bold text-orange-800 text-sm">{streak}-Day Streak</span>
      </div>
    </div>
  );
};

// Progress Bar Component
const ProgressBar = ({ progress, total, className = "" }) => {
  const percentage = Math.min((progress / total) * 100, 100);
  
  return (
    <div className={`w-full bg-gray-300 rounded-full h-4 overflow-hidden shadow-inner ${className}`}>
      <div 
        className="bg-gradient-to-r from-green-500 via-green-400 to-green-500 h-4 rounded-full transition-all duration-700 ease-out shadow-sm"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

// Bottom Navigation Component
const BottomNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
    { id: 'practice', icon: Target, label: 'Practice' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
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
                  ? 'scale-110 bg-green-50' 
                  : 'scale-100 opacity-60 hover:opacity-80'
              }`}
            >
              <tab.icon 
                className={`w-6 h-6 ${
                  isActive 
                    ? 'text-green-600' 
                    : 'text-gray-500'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs font-medium ${
                isActive 
                  ? 'text-green-600' 
                  : 'text-gray-500'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

// Enhanced Lesson Popover
const LessonPopover = ({ lesson, isVisible, position, onClose }) => {
  if (!isVisible || !lesson) return null;

  const gameTypeColors = {
    'fill-in-tag': '#3B82F6',
    'match-tag': '#8B5CF6', 
    'build-prompt': '#10B981',
    'spot-mistake': '#EF4444',
    'missing-tag': '#F59E0B',
    'multiple-choice': '#6366F1',
    'typing-challenge': '#DC2626'
  };

  const gameTypeIcons = {
    'fill-in-tag': <Target className="w-4 h-4" />,
    'match-tag': <CheckCircle className="w-4 h-4" />,
    'build-prompt': <BookOpen className="w-4 h-4" />,
    'spot-mistake': <Eye className="w-4 h-4" />,
    'missing-tag': <HelpCircle className="w-4 h-4" />,
    'multiple-choice': <Star className="w-4 h-4" />,
    'typing-challenge': <Zap className="w-4 h-4" />
  };

  const gameTypeNames = {
    'fill-in-tag': 'Fill in the Tag',
    'match-tag': 'Match the Tag',
    'build-prompt': 'Build a Prompt', 
    'spot-mistake': 'Spot the Mistake',
    'missing-tag': 'Which Tag is Missing?',
    'multiple-choice': 'Multiple Choice',
    'typing-challenge': 'Typing Challenge'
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
          <p className="text-sm text-gray-600 leading-relaxed">{lesson.summary}</p>
        </div>
        <button 
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 p-1 ml-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chapter Badge */}
      <div className="mb-4">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
          lesson.chapter === 1 ? 'bg-blue-100 text-blue-700' :
          lesson.chapter === 2 ? 'bg-green-100 text-green-700' :
          'bg-purple-100 text-purple-700'
        }`}>
          Chapter {lesson.chapter}
        </span>
      </div>

      {/* Game Type */}
      <div className="mb-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <div 
            className="p-2 rounded-lg shadow-sm"
            style={{ backgroundColor: `${gameTypeColors[lesson.gameType]}15`, color: gameTypeColors[lesson.gameType] }}
          >
            {gameTypeIcons[lesson.gameType]}
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-gray-800">{gameTypeNames[lesson.gameType]}</h4>
            <p className="text-xs text-gray-600 mt-1">{lesson.description}</p>
          </div>
        </div>
      </div>

      {/* XML Tags */}
      <div className="mb-4">
        <h4 className="font-bold text-sm text-gray-800 mb-2">XML Tags:</h4>
        <div className="flex flex-wrap gap-2">
          {lesson.tags.map((tag, index) => (
            <span 
              key={index}
              className="px-3 py-1 rounded-lg text-xs font-mono bg-green-50 text-green-700 border border-green-200 shadow-sm"
            >
              &lt;{tag}&gt;
            </span>
          ))}
        </div>
      </div>

      {/* Lesson Stats */}
      <div className="flex items-center justify-between text-xs text-gray-600 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3" />
          <span>{lesson.time} min</span>
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-3 h-3 text-yellow-500" />
          <span>{lesson.xp} XP</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-3 h-3" />
          <span className="capitalize">{lesson.difficulty}</span>
        </div>
      </div>
    </div>
  );
};

// Enhanced Skill Bubble Component
const SkillBubble = ({ lesson, isLocked, isCompleted, isActive, onClick }) => {
  const [showPopover, setShowPopover] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState({ x: 0, y: 0 });
  const bubbleRef = useRef(null);
  
  const handleMouseEnter = (e) => {
    if (bubbleRef.current) {
      const rect = bubbleRef.current.getBoundingClientRect();
      setPopoverPosition({
        x: rect.right + 10,
        y: rect.top
      });
      setShowPopover(true);
    }
  };

  const getStatusIcon = () => {
    if (isCompleted) return <Check className="w-6 h-6 text-white" strokeWidth={3} />;
    if (isLocked) return <Lock className="w-5 h-5 text-gray-500" />;
    if (isActive) return <Play className="w-5 h-5 text-white" fill="currentColor" />;
    return <span className="text-lg font-bold text-gray-600">{lesson.id}</span>;
  };

  const getBubbleStyle = () => {
    if (isCompleted) return 'bg-gradient-to-br from-green-400 to-green-600 border-green-500 shadow-lg shadow-green-500/25';
    if (isActive) return 'bg-gradient-to-br from-green-500 to-green-600 border-green-400 shadow-lg shadow-green-500/30 animate-pulse';
    if (isLocked) return 'bg-gradient-to-br from-gray-300 to-gray-400 border-gray-400 opacity-50';
    return 'bg-gradient-to-br from-gray-200 to-gray-300 border-gray-300';
  };
  
  return (
    <>
      <div className="flex justify-center mb-4">
        <div 
          ref={bubbleRef}
          className={`w-16 h-16 rounded-full border-4 cursor-pointer transition-all duration-300 flex items-center justify-center relative ${getBubbleStyle()} ${
            !isLocked ? 'hover:scale-110 transform' : 'cursor-not-allowed'
          }`}
          onClick={!isLocked ? onClick : undefined}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => setShowPopover(false)}
        >
          {getStatusIcon()}
          
          {isActive && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
              <Zap className="w-3 h-3 text-white" fill="currentColor" />
            </div>
          )}
        </div>
      </div>

      {/* Connection Line */}
      {lesson.id < 17 && (
        <div className="flex justify-center mb-2">
          <div className={`w-1 h-8 ${isCompleted ? 'bg-green-400' : 'bg-gray-300'} rounded-full`}></div>
        </div>
      )}

      <LessonPopover
        lesson={lesson}
        isVisible={showPopover}
        position={popoverPosition}
        onClose={() => setShowPopover(false)}
      />
    </>
  );
};

// Home Screen Component
const HomeScreen = ({ cp, streak, onNavigate, completedLessons }) => {
  const progress = completedLessons.length;
  const total = 17;
  const progressPercentage = Math.round((progress / total) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <KeyPromptLogo size="md" />
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">KEYPROMPT</h1>
          </div>
          <StatsDisplay cp={cp} streak={streak} />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-8 pb-24 max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 leading-tight">
            Master Prompt Engineering,<br />
            <span className="text-green-600">One Tag at a Time</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn the art of AI communication with interactive lessons and hands-on practice
          </p>
        </div>
        
        {/* Progress Card */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Progress: {progressPercentage}% Complete</h3>
            <div className="flex items-center gap-2 text-gray-600">
              <Trophy className="w-6 h-6 text-orange-500" />
              <span className="font-semibold text-lg">{progress} of {total} lessons</span>
            </div>
          </div>
          <ProgressBar progress={progress} total={total} className="mb-6" />
          
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full">
              <Check className="w-4 h-4" />
              <span className="font-medium">Learned: &lt;system_purpose&gt;, &lt;user&gt;</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
              <Play className="w-4 h-4" />
              <span className="font-medium">Next: &lt;instructions&gt;</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <button 
            onClick={() => onNavigate('learn')}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-8 rounded-2xl text-left transition-all group shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Continue Learning</h3>
                <p className="text-green-100 text-lg">Pick up where you left off</p>
              </div>
              <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
          
          <button 
            onClick={() => onNavigate('practice')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white p-8 rounded-2xl text-left transition-all group shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Practice Mode</h3>
                <p className="text-orange-100 text-lg">Test your skills</p>
              </div>
              <Target className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </div>
          </button>
        </div>

        {/* Recent Achievements */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-green-800">Completed Chapter 1!</p>
                <p className="text-sm text-green-600">You've mastered the basics of prompt engineering</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl border border-orange-200">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-orange-800">5-Day Streak!</p>
                <p className="text-sm text-orange-600">Keep learning to maintain your streak</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Learn Screen (Skill Tree)
const LearnScreen = ({ completedLessons, onNavigate }) => {
  const lessons = [
    // Chapter 1: Prompt Foundations
    { id: 1, title: 'System Purpose Basics', description: 'Learn <system_purpose> tag fundamentals', summary: 'Understand the role of <system_purpose> in prompt engineering.', chapter: 1, tags: ['system_purpose'], gameType: 'fill-in-tag', xp: 15, time: 10, difficulty: 'beginner' },
    { id: 2, title: 'User Intent Clarity', description: 'Practice <user> tag usage', summary: 'Practice specifying user requests using the <user> tag.', chapter: 1, tags: ['user'], gameType: 'match-tag', xp: 12, time: 8, difficulty: 'beginner' },
    { id: 3, title: 'Instruction Essentials', description: 'Master <instructions> for AI guidance', summary: 'Guide AI effectively using the <instructions> tag.', chapter: 1, tags: ['instructions'], gameType: 'fill-in-tag', xp: 18, time: 12, difficulty: 'beginner' },
    { id: 4, title: 'Output Format Focus', description: 'Control output with <output_format>', summary: 'Control AI output using the <output_format> tag.', chapter: 1, tags: ['output_format'], gameType: 'missing-tag', xp: 15, time: 10, difficulty: 'beginner' },
    { id: 5, title: 'Mini Challenge', description: 'Combine all basic tags', summary: 'Combine basic tags to create a functional prompt.', chapter: 1, tags: ['system_purpose', 'user', 'instructions', 'output_format'], gameType: 'typing-challenge', xp: 30, time: 20, difficulty: 'intermediate' },
    
    // Chapter 2: Apply XML Tags
    { id: 6, title: 'Grammar Genie', description: 'Structure correction prompts', summary: 'Structure simple correction prompts with basic tags.', chapter: 2, tags: ['user', 'instructions', 'output_format'], gameType: 'fill-in-tag', xp: 20, time: 10, difficulty: 'beginner' },
    { id: 7, title: 'Culinary Creator', description: 'Build recipe prompts', summary: 'Build vegan recipe prompts using essential tags.', chapter: 2, tags: ['system_purpose', 'tone', 'output_format'], gameType: 'build-prompt', xp: 25, time: 15, difficulty: 'beginner' },
    { id: 8, title: 'Emoji Encoder', description: 'Fix text-to-emoji prompts', summary: 'Identify and correct mistakes in text-to-emoji prompts.', chapter: 2, tags: ['system_purpose', 'user', 'instructions', 'output_format'], gameType: 'spot-mistake', xp: 22, time: 12, difficulty: 'beginner' },
    { id: 9, title: 'Motivational Muse', description: 'Support prompts for students', summary: 'Detect missing tags in student mental support prompts.', chapter: 2, tags: ['system_purpose', 'user', 'instructions', 'tone'], gameType: 'missing-tag', xp: 18, time: 10, difficulty: 'beginner' },
    { id: 10, title: 'Interview Crafter', description: 'Master interview prompts', summary: 'Master the structure of interview question prompts.', chapter: 2, tags: ['system_purpose', 'user', 'instructions', 'output_format'], gameType: 'match-tag', xp: 20, time: 14, difficulty: 'intermediate' },
    { id: 11, title: 'Solo Challenge', description: 'Build complete prompts', summary: 'Independently build a complete prompt for feedback.', chapter: 2, tags: ['system_purpose', 'user', 'instructions', 'output_format', 'tone'], gameType: 'typing-challenge', xp: 35, time: 25, difficulty: 'intermediate' },
    
    // Chapter 3: Advanced Prompting
    { id: 12, title: 'Excel Expert', description: 'Create Excel formula prompts', summary: 'Create prompts to generate Excel formulas.', chapter: 3, tags: ['instructions', 'output_format'], gameType: 'fill-in-tag', xp: 20, time: 12, difficulty: 'intermediate' },
    { id: 13, title: 'Story Sidekick', description: 'Build story prompts', summary: 'Develop children\'s story opening prompts using tone and examples.', chapter: 3, tags: ['system_purpose', 'instructions', 'tone', 'examples'], gameType: 'build-prompt', xp: 28, time: 18, difficulty: 'intermediate' },
    { id: 14, title: 'SQL Sorcerer', description: 'Fix SQL prompt mistakes', summary: 'Detect and fix logical mistakes in SQL prompts.', chapter: 3, tags: ['system_purpose', 'user', 'instructions', 'output_format'], gameType: 'spot-mistake', xp: 25, time: 15, difficulty: 'intermediate' },
    { id: 15, title: 'Brand Builder', description: 'Improve brand prompts', summary: 'Improve prompts for brand-building scenarios.', chapter: 3, tags: ['system_purpose', 'instructions', 'output_format', 'tone'], gameType: 'missing-tag', xp: 22, time: 12, difficulty: 'intermediate' },
    { id: 16, title: 'Code Clarifier', description: 'Choose optimal AI responses', summary: 'Choose optimal AI responses for code explanations.', chapter: 3, tags: ['system_purpose', 'user', 'instructions', 'output_format'], gameType: 'multiple-choice', xp: 18, time: 10, difficulty: 'intermediate' },
    { id: 17, title: 'Advanced Lab', description: 'Write multi-tag prompts', summary: 'Write comprehensive multi-tag prompts with user feedback integration.', chapter: 3, tags: ['system_purpose', 'user', 'instructions', 'output_format', 'tone', 'feedback'], gameType: 'typing-challenge', xp: 40, time: 30, difficulty: 'advanced' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-gray-800 transition-colors p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Your Learning Path</h1>
          </div>
          <StatsDisplay cp={145} streak={5} />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-6 pb-24 max-w-2xl mx-auto">
        {/* Info Card */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
          <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
            <Target className="w-5 h-5" />
            Your Learning Journey
          </h3>
          <p className="text-blue-700 text-sm leading-relaxed">
            Master 17 lessons across 3 chapters. Each lesson teaches specific XML tags for building powerful prompts. 
            <strong className="block mt-2">Hover over any lesson</strong> to see detailed information!
          </p>
        </div>

        {/* Chapters */}
        {[1, 2, 3].map(chapterNum => {
          const chapterLessons = lessons.filter(l => l.chapter === chapterNum);
          const chapterColors = {
            1: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', accent: 'text-blue-600', icon: '📘' },
            2: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', accent: 'text-green-600', icon: '📗' },
            3: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', accent: 'text-purple-600', icon: '📙' }
          };
          const colors = chapterColors[chapterNum];
          
          const chapterTitles = {
            1: 'Prompt Foundations',
            2: 'Apply XML Tags to Simple Prompts',
            3: 'Structured Prompting with Outputs'
          };
          
          return (
            <div key={chapterNum} className="mb-12">
              {/* Chapter Header */}
              <div className={`mb-6 p-6 rounded-2xl border-l-4 ${colors.bg} ${colors.border} shadow-sm`}>
                <h2 className={`text-xl font-bold ${colors.text} mb-2 flex items-center gap-2`}>
                  <span className="text-2xl">{colors.icon}</span>
                  Chapter {chapterNum}: {chapterTitles[chapterNum]}
                </h2>
                <p className={`text-sm ${colors.accent} font-medium`}>
                  {chapterLessons.length} lessons • {chapterLessons.reduce((sum, l) => sum + l.xp, 0)} XP total
                </p>
              </div>

              {/* Chapter Lessons */}
              <div className="space-y-2">
                {chapterLessons.map(lesson => {
                  const isCompleted = completedLessons.includes(lesson.id);
                  const isLocked = lesson.id > Math.max(...completedLessons, 0) + 1;
                  const isActive = lesson.id === Math.max(...completedLessons, 0) + 1;
                  
                  return (
                    <SkillBubble
                      key={lesson.id}
                      lesson={lesson}
                      isCompleted={isCompleted}
                      isLocked={isLocked}
                      isActive={isActive}
                      onClick={() => console.log(`Starting lesson ${lesson.id}`)}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Practice Screen Component
const PracticeScreen = ({ onNavigate, completedLessons }) => {
  const practiceTypes = [
    {
      id: 'quick-review',
      title: 'Quick Review',
      description: 'Review tags you\'ve learned in 5 minutes',
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      duration: '5 min',
      difficulty: 'Easy'
    },
    {
      id: 'mixed-tags',
      title: 'Mixed Tags', 
      description: '10 random questions from tags you\'ve learned',
      icon: <Target className="w-6 h-6" />,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600',
      duration: '10 min',
      difficulty: 'Medium'
    },
    {
      id: 'speed-challenge',
      title: 'Speed Challenge',
      description: 'How many tags can you identify in 3 minutes?',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600',
      duration: '3 min',
      difficulty: 'Hard'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-gray-800 transition-colors p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Practice Mode</h1>
          </div>
          <StatsDisplay cp={145} streak={5} />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-8 pb-24 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Choose Your Practice Type</h2>
          <p className="text-lg text-gray-600">Strengthen your skills with tailored practice sessions</p>
        </div>

        {/* Practice Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {practiceTypes.map(practice => (
            <div key={practice.id} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-200 transform hover:scale-105">
              <div className={`w-12 h-12 ${practice.color} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
                {practice.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{practice.title}</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{practice.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {practice.duration}
                </span>
                <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                  {practice.difficulty}
                </span>
              </div>
              
              <button className={`w-full ${practice.color} ${practice.hoverColor} text-white py-3 rounded-xl font-bold transition-colors shadow-lg`}>
                Start Practice
              </button>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Your Statistics</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="text-2xl font-bold text-green-600">{completedLessons.length}</div>
              <div className="text-sm text-green-600 font-medium">Lessons Completed</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <div className="text-2xl font-bold text-yellow-600">145</div>
              <div className="text-sm text-yellow-600 font-medium">CP Earned</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">5</div>
              <div className="text-sm text-blue-600 font-medium">Day Streak</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Profile Screen Component
const ProfileScreen = ({ onNavigate, cp, streak, completedLessons }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-gray-800 transition-colors p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Profile</h1>
          </div>
          <StatsDisplay cp={cp} streak={streak} />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-8 pb-24 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
            {/* User Avatar Placeholder */}
            <User className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Prompt Engineer</h2>
          <p className="text-gray-600">Learning since today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Learning Progress</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Lessons Completed</span>
                <span className="font-bold text-green-600">{completedLessons.length}/17</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Current Chapter</span>
                <span className="font-bold text-blue-600">Chapter 1</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Next Lesson</span>
                <span className="font-bold text-orange-600">Instructions</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Achievements</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total CP</span>
                <span className="font-bold text-yellow-600">{cp}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Current Streak</span>
                <span className="font-bold text-orange-600">{streak} days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Best Streak</span>
                <span className="font-bold text-red-600">5 days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">More Features Coming Soon</h3>
          <p className="text-gray-600 mb-4">
            We're working on adding more profile features, badges, and detailed analytics to help you track your learning journey.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500">
            <div className="p-3 bg-gray-50 rounded-lg">🏆 Badges</div>
            <div className="p-3 bg-gray-50 rounded-lg">📊 Analytics</div>
            <div className="p-3 bg-gray-50 rounded-lg">🎯 Goals</div>
            <div className="p-3 bg-gray-50 rounded-lg">👥 Friends</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const KeyPromptApp = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { cp, streak, awardCP } = useCP();
  const { completedLessons, completeLesson, userCode, setUserCode } = useProgress();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen cp={cp} streak={streak} onNavigate={setActiveTab} completedLessons={completedLessons} />;
      case 'learn':
        return <LearnScreen completedLessons={completedLessons} onNavigate={setActiveTab} />;
      case 'practice':
        return <PracticeScreen onNavigate={setActiveTab} completedLessons={completedLessons} />;
      case 'profile':
        return <ProfileScreen onNavigate={setActiveTab} cp={cp} streak={streak} completedLessons={completedLessons} />;
      default:
        return <HomeScreen cp={cp} streak={streak} onNavigate={setActiveTab} completedLessons={completedLessons} />;
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderScreen()}
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
};

export default KeyPromptApp;
