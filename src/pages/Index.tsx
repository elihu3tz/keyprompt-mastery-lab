
import React, { useState, useEffect } from 'react';
import { Trophy, Star, ChevronRight, Home, Book, Target, Settings, Play, ArrowLeft, Check, RotateCcw } from 'lucide-react';

// Custom Hook for CP Management
const useCP = () => {
  const [cp, setCP] = useState(145);
  const [streak, setStreak] = useState(5);
  
  const awardCP = (amount, reason) => {
    setCP(prev => prev + amount);
    // In real app, we'd show a nice animation here
    console.log(`+${amount} CP for ${reason}`);
  };
  
  return { cp, streak, awardCP };
};

// Custom Hook for Progress Management
const useProgress = () => {
  const [currentLesson, setCurrentLesson] = useState(1);
  const [completedLessons, setCompletedLessons] = useState([1]); // Start with lesson 1 completed for demo
  const [userCode, setUserCode] = useState('');
  
  const completeLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };
  
  return { 
    currentLesson, 
    setCurrentLesson, 
    completedLessons, 
    completeLesson,
    userCode,
    setUserCode
  };
};

// Logo Component
const KeyPromptLogo = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-12 h-12 text-xl', 
    lg: 'w-16 h-16 text-2xl'
  };
  
  return (
    <div className={`${sizeClasses[size]} bg-gray-700 rounded-lg flex items-center justify-center text-green-400 font-mono font-bold shadow-lg`}>
      &gt;_
    </div>
  );
};

// CP Counter Component
const CPCounter = ({ cp, streak }) => {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 bg-orange-100 px-3 py-2 rounded-lg">
        <Star className="w-4 h-4 text-orange-500" fill="currentColor" />
        <span className="font-semibold text-orange-700">{cp} CP</span>
      </div>
      <div className="flex items-center gap-2 bg-red-100 px-3 py-2 rounded-lg">
        <span className="text-orange-500">🔥</span>
        <span className="font-semibold text-red-700">{streak} day streak</span>
      </div>
    </div>
  );
};

// Progress Bar Component
const ProgressBar = ({ progress, total }) => {
  const percentage = (progress / total) * 100;
  
  return (
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div 
        className="bg-gradient-to-r from-teal-500 to-green-500 h-3 rounded-full transition-all duration-300"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

// Lesson Card Component
const LessonCard = ({ lesson, isLocked, isCompleted, isActive, onClick }) => {
  const getStatusIcon = () => {
    if (isCompleted) return <Check className="w-5 h-5 text-green-500" />;
    if (isLocked) return <span className="text-gray-400">🔒</span>;
    if (isActive) return <Play className="w-5 h-5 text-teal-500" />;
    return null;
  };
  
  return (
    <div 
      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
        isLocked 
          ? 'bg-gray-100 border-gray-200 cursor-not-allowed opacity-60' 
          : isCompleted 
            ? 'bg-green-50 border-green-200 hover:bg-green-100'
            : isActive
              ? 'bg-teal-50 border-teal-300 hover:bg-teal-100'
              : 'bg-white border-gray-200 hover:border-teal-300'
      }`}
      onClick={!isLocked ? onClick : undefined}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center text-white font-mono text-sm">
            {lesson.id}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{lesson.title}</h3>
            <p className="text-sm text-gray-600">{lesson.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {getStatusIcon()}
          {!isLocked && <ChevronRight className="w-4 h-4 text-gray-400" />}
        </div>
      </div>
    </div>
  );
};

// XML Code Editor Component
const XMLEditor = ({ value, onChange, placeholder }) => {
  return (
    <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 font-mono text-sm">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-48 bg-transparent border-none outline-none resize-none"
        style={{ fontFamily: '"Fira Code", "Courier New", monospace' }}
      />
    </div>
  );
};

// AI Response Simulator
const AIResponseSimulator = ({ promptCode, lessonType }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  
  const generateResponse = () => {
    if (!promptCode.trim()) return "Enter a prompt to see the AI response...";
    
    if (promptCode.includes('<system_purpose>')) {
      if (promptCode.toLowerCase().includes('cooking') || promptCode.toLowerCase().includes('chef')) {
        return "🤖 Hi! I'm your friendly cooking assistant! I'm here to help you create delicious meals, suggest recipes, and guide you through cooking techniques. What would you like to cook today?";
      }
      if (promptCode.toLowerCase().includes('teacher') || promptCode.toLowerCase().includes('tutor')) {
        return "🤖 Hello! I'm your dedicated learning companion. I'll help you understand complex topics by breaking them down into simple, digestible pieces. What subject would you like to explore today?";
      }
      return "🤖 I understand my role and purpose. I'm ready to help you according to the system instructions provided. What would you like me to do?";
    }
    
    if (promptCode.includes('<instructions>')) {
      const hasSteps = promptCode.match(/\d+\./g);
      if (hasSteps && hasSteps.length >= 3) {
        return "🤖 Perfect! I can see clear step-by-step instructions with multiple steps. I'll follow each step carefully:\n\n1. First, I'll analyze the data you provide\n2. Then I'll summarize the key points\n3. Finally, I'll give you actionable recommendations\n\nPlease provide the data and I'll get started!";
      } else if (hasSteps && hasSteps.length >= 2) {
        return "🤖 Great! I can see step-by-step instructions. I'll follow each step carefully:\n\n1. First, I'll analyze what you provide\n2. Then I'll give you my response\n\nReady when you are!";
      }
      return "🤖 I see you've included instructions. To give you the best results, try breaking down what you want me to do into numbered steps!";
    }
    
    return "🤖 Processing your prompt... (This is a simulated response based on your XML structure)";
  };

  useEffect(() => {
    if (promptCode.trim()) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [promptCode]);
  
  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-6 h-6 bg-blue-500 rounded text-white text-xs flex items-center justify-center ${isAnimating ? 'animate-pulse' : ''}`}>
          AI
        </div>
        <span className="text-sm font-semibold text-blue-700">Simulated Response</span>
        {promptCode.includes('<') && (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
            ✓ XML detected
          </span>
        )}
      </div>
      <p className="text-gray-700 whitespace-pre-line">{generateResponse()}</p>
    </div>
  );
};

// Feedback Component
const FeedbackBox = ({ type, message, onNext, onRetry }) => {
  const styles = {
    success: 'bg-green-50 border-green-200 text-green-700',
    warning: 'bg-orange-50 border-orange-200 text-orange-700',
    error: 'bg-red-50 border-red-200 text-red-700'
  };
  
  return (
    <div className={`border-2 rounded-lg p-4 ${styles[type]} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <p className="font-semibold mb-3">{message}</p>
      <div className="flex gap-2">
        {type === 'success' && onNext && (
          <button 
            onClick={onNext}
            className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center gap-2"
          >
            Continue <ChevronRight className="w-4 h-4" />
          </button>
        )}
        {(type === 'warning' || type === 'error') && onRetry && (
          <button 
            onClick={onRetry}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>
        )}
      </div>
    </div>
  );
};

// Home/Dashboard Screen
const HomeScreen = ({ cp, streak, onNavigate }) => {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <KeyPromptLogo size="md" />
            <h1 className="text-2xl font-bold text-gray-800">KEYPROMPT</h1>
          </div>
          <CPCounter cp={cp} streak={streak} />
        </div>
      </header>

      {/* Main Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">Your Prompt Engineering Journey</h2>
            <p className="text-xl text-gray-600">Master the art of AI communication, one tag at a time</p>
          </div>
          
          {/* Progress Overview */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">Progress: 20% complete</h3>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-orange-500" />
                <span className="text-gray-600">2 of 10 lessons completed</span>
              </div>
            </div>
            <ProgressBar progress={2} total={10} />
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-green-500" />
                Learned: &lt;system_purpose&gt;
              </span>
              <span className="flex items-center gap-1">
                <Play className="w-4 h-4 text-teal-500" />
                Next: &lt;instructions&gt;
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-6">
            <button 
              onClick={() => onNavigate('skilltree')}
              className="bg-teal-500 hover:bg-teal-600 text-white p-6 rounded-xl text-left transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Continue Learning</h3>
                  <p className="text-teal-100">Pick up where you left off</p>
                </div>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
            
            <button 
              onClick={() => onNavigate('practice')}
              className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-xl text-left transition-colors group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Practice Mode</h3>
                  <p className="text-orange-100">Test your skills</p>
                </div>
                <Target className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex justify-center gap-8">
          <button className="flex flex-col items-center gap-1 text-teal-500">
            <Home className="w-5 h-5" />
            <span className="text-xs font-semibold">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Book className="w-5 h-5" />
            <span className="text-xs">Learn</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Target className="w-5 h-5" />
            <span className="text-xs">Practice</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Settings className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

// Skill Tree Screen
const SkillTreeScreen = ({ completedLessons, onNavigate, onStartLesson }) => {
  const lessons = [
    { id: 1, title: '<system_purpose>', description: 'Define the AI\'s role and identity', tag: 'system_purpose' },
    { id: 2, title: '<user>', description: 'Structure user requests', tag: 'user' },
    { id: 3, title: '<instructions>', description: 'Give step-by-step commands', tag: 'instructions' },
    { id: 4, title: '<output_format>', description: 'Control response structure', tag: 'output_format' },
    { id: 5, title: '<tone>', description: 'Set communication style', tag: 'tone' },
    { id: 6, title: '<examples>', description: 'Provide learning samples', tag: 'examples' },
    { id: 7, title: '<rule_logic>', description: 'Define conditional logic', tag: 'rule_logic' },
    { id: 8, title: '<feedback_instructions>', description: 'Guide self-improvement', tag: 'feedback_instructions' },
    { id: 9, title: '<test_case_generator>', description: 'Create validation tests', tag: 'test_case_generator' },
    { id: 10, title: 'Prompt Builder', description: 'Integrate everything together', tag: 'integration' }
  ];

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-gray-800">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold text-gray-800">Prompt Scaffolding</h1>
          </div>
          <CPCounter cp={145} streak={5} />
        </div>
      </header>

      {/* Lessons List */}
      <div className="px-6 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-800 mb-2">🎯 Your Learning Path</h3>
            <p className="text-blue-700 text-sm">
              Each lesson teaches you a specific XML tag for building powerful prompts. 
              Complete them in order to unlock advanced techniques!
            </p>
          </div>
          
          {lessons.map((lesson) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const isLocked = lesson.id > Math.max(...completedLessons, 0) + 1;
            const isActive = lesson.id === Math.max(...completedLessons, 0) + 1;
            
            return (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                isCompleted={isCompleted}
                isLocked={isLocked}
                isActive={isActive}
                onClick={() => onStartLesson(lesson)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Lesson Screen
const LessonScreen = ({ lesson, userCode, setUserCode, onNavigate, onComplete, awardCP }) => {
  const [feedback, setFeedback] = useState(null);
  
  const checkAnswer = () => {
    if (lesson.id === 1) {
      // Check for system_purpose lesson
      if (userCode.includes('<system_purpose>') && userCode.includes('</system_purpose>')) {
        setFeedback({
          type: 'success',
          message: '🎉 Excellent! You\'ve correctly used the <system_purpose> tag. This tells the AI exactly what role it should play.',
          cpAwarded: 20
        });
        awardCP(20, 'completing system_purpose lesson');
      } else {
        setFeedback({
          type: 'warning',
          message: 'Almost there! Make sure to include both opening <system_purpose> and closing </system_purpose> tags around your content.',
          cpAwarded: 0
        });
      }
    } else if (lesson.id === 2) {
      // Check for instructions lesson
      const hasInstructionsTag = userCode.includes('<instructions>') && userCode.includes('</instructions>');
      const hasNumberedSteps = userCode.match(/\d+\./g);
      
      if (hasInstructionsTag && hasNumberedSteps && hasNumberedSteps.length >= 2) {
        setFeedback({
          type: 'success',
          message: '🎉 Perfect! You\'ve mastered step-by-step instructions. Clear numbered steps help the AI understand exactly what to do!',
          cpAwarded: 20
        });
        awardCP(20, 'completing instructions lesson');
      } else if (hasInstructionsTag) {
        setFeedback({
          type: 'warning',
          message: 'Good start! You have the <instructions> tags, but try adding numbered steps (1., 2., 3.) to make it clearer.',
          cpAwarded: 5
        });
        awardCP(5, 'partial instructions completion');
      } else {
        setFeedback({
          type: 'warning',
          message: 'Make sure to wrap your instructions in <instructions> and </instructions> tags, and use numbered steps!',
          cpAwarded: 0
        });
      }
    }
  };

  const resetCode = () => {
    setUserCode('');
    setFeedback(null);
  };

  if (lesson.id === 1) {
    return (
      <div className="min-h-screen bg-orange-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => onNavigate('skilltree')} className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-semibold text-gray-800">Lesson 1 of 10: &lt;system_purpose&gt;</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-teal-600">+15 CP earned</span>
              <span className="text-sm text-gray-600">🔥 Streak: 5 days</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-6 p-6 h-[calc(100vh-80px-80px)]">
          {/* Left Panel - 40% */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Understanding &lt;system_purpose&gt;</h2>
            
            <div className="space-y-4">
              <p className="text-gray-700">
                The <code className="bg-orange-100 px-2 py-1 rounded text-orange-700">&lt;system_purpose&gt;</code> tag 
                defines the AI's role and identity. Think of it as giving the AI a job description.
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Example:</h4>
                <pre className="text-sm font-mono text-gray-700">
{`<system_purpose>
You are a helpful coding assistant 
specialized in JavaScript. Help users 
write clean, efficient code.
</system_purpose>`}
                </pre>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <h4 className="font-semibold text-blue-800 mb-1">💡 Pro Tip</h4>
                <p className="text-blue-700 text-sm">
                  Be specific! Instead of "helpful assistant," try "patient math tutor" or "creative writing coach."
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - 60% */}
          <div className="lg:col-span-3 space-y-6">
            {/* Code Editor */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🧑‍💻 Try it yourself</h3>
              <p className="text-gray-600 mb-4">
                Write a system purpose that makes the AI act as a friendly cooking assistant:
              </p>
              
              <XMLEditor
                value={userCode}
                onChange={setUserCode}
                placeholder={`<Prompt>
<system_purpose>
Type your system purpose here...
</system_purpose>
</Prompt>`}
              />
            </div>

            {/* AI Response Preview */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🤖 AI Response Preview</h3>
              <AIResponseSimulator promptCode={userCode} />
            </div>

            {/* Feedback */}
            {feedback && (
              <FeedbackBox
                type={feedback.type}
                message={feedback.message}
                onNext={feedback.type === 'success' ? () => onComplete(lesson.id) : undefined}
                onRetry={feedback.type !== 'success' ? resetCode : undefined}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => onNavigate('skilltree')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            <div className="flex gap-3">
              <button 
                onClick={resetCode}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button 
                onClick={checkAnswer}
                className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Submit
              </button>
            </div>
            
            <span className="text-sm text-gray-500">Step 1 / 10</span>
          </div>
        </footer>
      </div>
    );
  }
  
  if (lesson.id === 2) {
    return (
      <div className="min-h-screen bg-orange-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => onNavigate('skilltree')} className="text-gray-600 hover:text-gray-800">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-semibold text-gray-800">Lesson 2 of 10: &lt;instructions&gt;</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-teal-600">+15 CP earned</span>
              <span className="text-sm text-gray-600">🔥 Streak: 5 days</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-6 p-6 h-[calc(100vh-80px-80px)]">
          {/* Left Panel - 40% */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Understanding &lt;instructions&gt;</h2>
            
            <div className="space-y-4">
              <p className="text-gray-700">
                The <code className="bg-teal-100 px-2 py-1 rounded text-teal-700">&lt;instructions&gt;</code> tag 
                gives step-by-step commands to guide the AI on how to complete the task. Be specific and clear.
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Example:</h4>
                <pre className="text-sm font-mono text-gray-700">
{`<instructions>
1. Analyze the data provided.
2. Summarize in three key points.
3. Suggest a final recommendation.
</instructions>`}
                </pre>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                <h4 className="font-semibold text-green-800 mb-1">✨ Best Practice</h4>
                <p className="text-green-700 text-sm">
                  Use numbered steps (1., 2., 3.) to make the sequence crystal clear. The AI loves structure!
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">🎯 Your Task:</h4>
                <p className="text-orange-700 text-sm">
                  Create instructions for analyzing a restaurant review and providing feedback to the restaurant owner.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - 60% */}
          <div className="lg:col-span-3 space-y-6">
            {/* Code Editor */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🧑‍💻 Try it yourself</h3>
              <p className="text-gray-600 mb-4">
                Write step-by-step instructions for analyzing a restaurant review:
              </p>
              
              <XMLEditor
                value={userCode}
                onChange={setUserCode}
                placeholder={`<Prompt>
<instructions>
1. Read the customer review carefully...
2. Identify positive and negative points...
3. Suggest specific improvements...
</instructions>
</Prompt>`}
              />
            </div>

            {/* AI Response Preview */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">🤖 AI Response Preview</h3>
              <AIResponseSimulator promptCode={userCode} lessonType="instructions" />
            </div>

            {/* Feedback */}
            {feedback && (
              <FeedbackBox
                type={feedback.type}
                message={feedback.message}
                onNext={feedback.type === 'success' ? () => onComplete(lesson.id) : undefined}
                onRetry={feedback.type !== 'success' ? resetCode : undefined}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => onNavigate('skilltree')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
            
            <div className="flex gap-3">
              <button 
                onClick={resetCode}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button 
                onClick={checkAnswer}
                className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Submit
              </button>
            </div>
            
            <span className="text-sm text-gray-500">Step 2 / 10</span>
          </div>
        </footer>
      </div>
    );
  }
  
  return <div>Lesson {lesson.id} - Coming Soon!</div>;
};

// Main App Component
const KeyPromptApp = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [currentLesson, setCurrentLesson] = useState(null);
  const { cp, streak, awardCP } = useCP();
  const { completedLessons, completeLesson, userCode, setUserCode } = useProgress();

  const navigate = (screen) => {
    setCurrentScreen(screen);
    setCurrentLesson(null);
  };

  const startLesson = (lesson) => {
    setCurrentLesson(lesson);
    setCurrentScreen('lesson');
  };

  const handleCompleteLesson = (lessonId) => {
    completeLesson(lessonId);
    navigate('skilltree');
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen cp={cp} streak={streak} onNavigate={navigate} />;
      case 'skilltree':
        return <SkillTreeScreen 
          completedLessons={completedLessons} 
          onNavigate={navigate} 
          onStartLesson={startLesson} 
        />;
      case 'lesson':
        return <LessonScreen 
          lesson={currentLesson} 
          userCode={userCode}
          setUserCode={setUserCode}
          onNavigate={navigate} 
          onComplete={handleCompleteLesson}
          awardCP={awardCP}
        />;
      default:
        return <HomeScreen cp={cp} streak={streak} onNavigate={navigate} />;
    }
  };

  return (
    <div className="font-sans">
      {renderScreen()}
    </div>
  );
};

export default KeyPromptApp;
