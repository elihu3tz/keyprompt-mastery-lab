
import React, { useState } from 'react';
import { LearningPath } from '../components/LearningPath';
import { NavBar } from '../components/NavBar';
import { KeyPromptLogoGuide } from '../components/KeyPromptLogoGuide';

// Custom Hooks for State Management
const useCP = () => {
  const [cp, setCP] = useState(145);
  const [streak, setStreak] = useState(5);
  
  const awardCP = (amount: number, reason: string) => {
    setCP(prev => prev + amount);
    console.log(`+${amount} CP for ${reason}`);
  };
  
  return { cp, streak, awardCP };
};

const useProgress = () => {
  const [completedLessons, setCompletedLessons] = useState([1, 2]); // Start with 2 completed lessons
  
  const completeLesson = (lessonId: number) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };
  
  return { 
    completedLessons, 
    completeLesson
  };
};

// Home Screen Component
const HomeScreen = ({ cp, streak, onNavigate, completedLessons }: any) => {
  const progress = completedLessons.length;
  const total = 17;
  const progressPercentage = Math.round((progress / total) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 pb-24">
      {/* Hero Section */}
      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="mb-6">
            <KeyPromptLogoGuide 
              size="lg" 
              showSparkles={true}
              message="Let's master prompt engineering together!"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 leading-tight">
            Master Prompt Engineering,<br />
            <span className="text-brand-teal">One Tag at a Time</span>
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
              <span className="text-lg">🏆</span>
              <span className="font-semibold text-lg">{progress} of {total} lessons</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden shadow-inner mb-6">
            <div 
              className="bg-gradient-to-r from-green-500 via-green-400 to-green-500 h-4 rounded-full transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full">
              <span>✓</span>
              <span className="font-medium">Learned: &lt;system_purpose&gt;, &lt;user&gt;</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full">
              <span>▶</span>
              <span className="font-medium">Next: &lt;instructions&gt;</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <button 
            onClick={() => onNavigate('learn')}
            className="bg-gradient-to-r from-brand-teal to-green-500 hover:from-brand-teal/90 hover:to-green-500/90 text-white p-8 rounded-2xl text-left transition-all group shadow-lg hover:shadow-xl transform hover:scale-105 duration-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Continue Learning</h3>
                <p className="text-green-100 text-lg">Pick up where you left off</p>
              </div>
              <span className="text-3xl group-hover:translate-x-1 transition-transform">→</span>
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
              <span className="text-3xl group-hover:scale-110 transition-transform">🎯</span>
            </div>
          </button>
        </div>

        {/* Recent Achievements */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">🏆</span>
              </div>
              <div>
                <p className="font-semibold text-green-800">Completed Chapter 1!</p>
                <p className="text-sm text-green-600">You've mastered the basics of prompt engineering</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl border border-orange-200">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">⚡</span>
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

// Learn Screen with Winding Path
const LearnScreen = ({ completedLessons, onNavigate }: any) => {
  const handleLessonClick = (lesson: any) => {
    console.log(`Starting lesson ${lesson.id}: ${lesson.title}`);
    // Here you would navigate to the actual lesson
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 pb-24">
      {/* Info Card */}
      <div className="px-6 py-6 max-w-2xl mx-auto">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <KeyPromptLogoGuide size="sm" />
            <h3 className="font-bold text-blue-800">Your Learning Journey</h3>
          </div>
          <p className="text-blue-700 text-sm leading-relaxed">
            Master 17 lessons across 3 chapters. Each lesson teaches specific XML tags for building powerful prompts. 
            <strong className="block mt-2">Hover over any lesson</strong> to see detailed information!
          </p>
        </div>
      </div>

      {/* Winding Learning Path */}
      <LearningPath 
        completedLessons={completedLessons} 
        onLessonClick={handleLessonClick} 
      />
    </div>
  );
};

// Practice Screen Component
const PracticeScreen = ({ onNavigate, completedLessons }: any) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 pb-24">
      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <KeyPromptLogoGuide 
            size="md" 
            message="Ready to practice your skills?"
          />
          <h2 className="text-3xl font-bold text-gray-800 mb-3 mt-6">Choose Your Practice Type</h2>
          <p className="text-lg text-gray-600">Strengthen your skills with tailored practice sessions</p>
        </div>

        {/* Practice Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { title: 'Quick Review', desc: 'Review tags in 5 minutes', icon: '⏱️', color: 'blue' },
            { title: 'Mixed Tags', desc: '10 random questions', icon: '🎯', color: 'orange' },
            { title: 'Speed Challenge', desc: '3-minute tag challenge', icon: '⚡', color: 'red' }
          ].map((practice, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-200 transform hover:scale-105 cursor-pointer">
              <div className="text-4xl mb-4">{practice.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{practice.title}</h3>
              <p className="text-gray-600 mb-4">{practice.desc}</p>
              <button className={`w-full bg-${practice.color}-500 hover:bg-${practice.color}-600 text-white py-3 rounded-xl font-bold transition-colors`}>
                Start Practice
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Profile Screen Component
const ProfileScreen = ({ onNavigate, cp, streak, completedLessons }: any) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 pb-24">
      <div className="px-6 py-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
            👤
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
      </div>
    </div>
  );
};

// Main App Component
const KeyPromptApp = () => {
  const [activeTab, setActiveTab] = useState('home');
  const { cp, streak, awardCP } = useCP();
  const { completedLessons, completeLesson } = useProgress();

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
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} cp={cp} streak={streak} />
      {renderScreen()}
    </div>
  );
};

export default KeyPromptApp;
