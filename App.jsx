import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  DollarSign, 
  Activity, 
  Users, 
  Heart, 
  BookOpen, 
  Smile, 
  Home, 
  Plus, 
  ChevronRight, 
  ChevronLeft, 
  Calendar, 
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

// --- DATA DEFINITIONS ---

const CATEGORIES = [
  { 
    id: 'career', 
    label: 'Career & Business', 
    icon: Briefcase, 
    color: '#3b82f6', // blue-500
    prompts: [
      'Are you fulfilled by your current work?', 
      'Do you feel you are advancing or growing professionally?',
      'Are you passionate about your daily tasks?',
      'Does your career align with your core values?',
      'Do you have a healthy work-life balance?',
      'Are your unique strengths being utilized at work?'
    ], 
    suggestions: [
      'Set one clear, achievable professional goal for this quarter.', 
      'Reach out to a colleague or senior for constructive feedback.', 
      'Dedicate 30 minutes a week to learning a new industry skill.',
      'Update your resume and LinkedIn profile to reflect recent wins.',
      'Ask for a new responsibility or project that excites you.',
      'Identify one recurring task you can automate, delegate, or eliminate.'
    ] 
  },
  { 
    id: 'finance', 
    label: 'Finances', 
    icon: DollarSign, 
    color: '#10b981', // emerald-500
    prompts: [
      'Do you feel financially secure?', 
      'Are you saving and investing for your future?',
      'Are you living within your means comfortably?',
      'Do you have a clear understanding of your monthly budget?',
      'Are you actively reducing any existing debts?',
      'Do you feel confident about your long-term retirement plans?'
    ], 
    suggestions: [
      'Track every single expense for one month to identify leaks.', 
      'Set up an automated monthly transfer to your savings account.', 
      'Review and cancel any unused subscriptions.',
      'Start building or top up an emergency fund (aim for 3-6 months of expenses).',
      'Read a personal finance book or listen to a money management podcast.',
      'Schedule a meeting with a financial advisor or use a planning app.'
    ] 
  },
  { 
    id: 'health', 
    label: 'Health & Fitness', 
    icon: Activity, 
    color: '#ef4444', // red-500
    prompts: [
      'How is your daily energy level?', 
      'Are you eating nutritious meals and exercising regularly?',
      'Do you get enough restful sleep?',
      'Are you effectively managing stress and avoiding burnout?',
      'Do you feel physically strong and capable?',
      'Are you proactive about medical check-ups and preventative care?'
    ], 
    suggestions: [
      'Commit to a 20-minute daily walk, rain or shine.', 
      'Drink an extra glass of water right when you wake up.', 
      'Schedule that health check-up or dental appointment you\'ve delayed.',
      'Aim for at least 7-8 hours of sleep by setting a strict bedtime routine.',
      'Try one new healthy recipe this week using fresh ingredients.',
      'Incorporate 5 minutes of stretching or yoga into your morning.'
    ] 
  },
  { 
    id: 'family', 
    label: 'Family & Friends', 
    icon: Users, 
    color: '#f59e0b', // amber-500
    prompts: [
      'Do you spend quality, focused time with loved ones?', 
      'Do you feel supported by your social circle?',
      'Are you actively nurturing important relationships?',
      'Do you communicate openly and resolve conflicts well?',
      'Are you making an effort to stay in touch with distant relatives or old friends?',
      'Do you feel understood and accepted for who you are?'
    ], 
    suggestions: [
      'Schedule a weekly phone call with a family member or friend.', 
      'Plan a casual get-together, coffee, or dinner this weekend.', 
      'Practice active listening without interrupting in your next conversation.',
      'Send a thoughtful message or handwritten card just to say you\'re thinking of them.',
      'Plan a fun family outing or game night.',
      'Forgive a past grievance and consciously let go of a minor grudge.'
    ] 
  },
  { 
    id: 'romance', 
    label: 'Romance & Partner', 
    icon: Heart, 
    color: '#ec4899', // pink-500
    prompts: [
      'Do you feel loved, respected, and appreciated?', 
      'Are you putting consistent effort into your intimate relationships?',
      'Are you open to giving and receiving affection?',
      'Do you have shared goals and a shared vision for the future?',
      'Are you keeping the "spark" alive with spontaneity?',
      'Do you communicate your needs and boundaries clearly?'
    ], 
    suggestions: [
      'Plan a dedicated date night without any digital distractions.', 
      'Express genuine appreciation for one small thing they do today.', 
      'Read an article or book on healthy relationship communication.',
      'Surprise your partner with their favorite treat or a small, thoughtful gift.',
      'Take 10 minutes to ask about their day and listen deeply.',
      'Discuss and identify each other\'s primary "Love Languages".'
    ] 
  },
  { 
    id: 'growth', 
    label: 'Personal Growth', 
    icon: BookOpen, 
    color: '#8b5cf6', // violet-500
    prompts: [
      'Are you actively trying to better yourself?', 
      'Do you spend time reading, reflecting, or learning?',
      'Are you open to new perspectives and self-discovery?',
      'Are you stepping out of your comfort zone regularly?',
      'Do you have a clear vision of who you want to become?',
      'Are you open to receiving and acting on constructive feedback?'
    ], 
    suggestions: [
      'Read 10 pages of a non-fiction or self-help book daily.', 
      'Start a daily 5-minute journaling habit to reflect on your thoughts.', 
      'Listen to an educational or inspiring podcast during your commute.',
      'Sign up for a workshop, webinar, or online course in a topic that interests you.',
      'Identify a limiting belief and write down three reasons why it\'s not true.',
      'Ask a trusted mentor for honest feedback on your blind spots.'
    ] 
  },
  { 
    id: 'fun', 
    label: 'Fun & Recreation', 
    icon: Smile, 
    color: '#f97316', // orange-500
    prompts: [
      'Do you take time out to relax, play, and enjoy life?', 
      'Do you have engaging hobbies outside of work?',
      'When was the last time you laughed heartily?',
      'Are you making time for spontaneous adventures?',
      'Do you regularly unplug from responsibilities just to have fun?',
      'Are you taking your vacation days to truly disconnect?'
    ], 
    suggestions: [
      'Schedule a 2-hour block this weekend strictly for a hobby.', 
      'Try one completely new, fun activity this month (e.g., painting, a new sport).', 
      'Disconnect from all screens for an hour before bed and do something relaxing.',
      'Plan a small day trip to a nearby town or nature reserve you\'ve never visited.',
      'Invite friends over for a board game or trivia night.',
      'Watch a comedy special or a movie that you know will make you laugh out loud.'
    ] 
  },
  { 
    id: 'environment', 
    label: 'Physical Environment', 
    icon: Home, 
    color: '#64748b', // slate-500
    prompts: [
      'Is your home and workspace organized and comfortable?', 
      'Does your environment inspire you or drain you?',
      'Do you like the city or neighborhood you live in?',
      'Do you feel safe and relaxed in your living space?',
      'Do you spend enough time outdoors or in nature?',
      'Is your environment free from excessive clutter and noise?'
    ], 
    suggestions: [
      'Declutter one small area (like a desk or a drawer) this weekend.', 
      'Add a small houseplant or improve the lighting in your workspace.', 
      'Create a dedicated, quiet relaxation corner in your home.',
      'Spend 30 minutes walking in a local park or nature trail.',
      'Reorganize your closet and donate clothes you haven\'t worn in a year.',
      'Upgrade one small thing you use daily (e.g., a better pillow, a nice mug).'
    ] 
  }
];

// --- UTILITY COMPONENTS ---

const RadarChart = ({ scores }) => {
  const size = 320;
  const center = size / 2;
  const radius = 120;
  const numAxes = CATEGORIES.length;
  const angleStep = (Math.PI * 2) / numAxes;

  const getPoint = (value, index) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = (value / 10) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  // Generate grid circles/polygons
  const grids = [2, 4, 6, 8, 10].map(level => {
    const points = CATEGORIES.map((_, i) => {
      const pt = getPoint(level, i);
      return `${pt.x},${pt.y}`;
    }).join(' ');
    return <polygon key={level} points={points} fill="none" stroke="#e2e8f0" strokeWidth="1" />;
  });

  // Generate Axes
  const axes = CATEGORIES.map((_, i) => {
    const pt = getPoint(10, i);
    return <line key={i} x1={center} y1={center} x2={pt.x} y2={pt.y} stroke="#e2e8f0" strokeWidth="1" />;
  });

  // Generate Data Polygon
  const dataPoints = CATEGORIES.map((cat, i) => {
    const score = scores[cat.id] || 0;
    const pt = getPoint(score, i);
    return `${pt.x},${pt.y}`;
  }).join(' ');

  // Generate Labels
  const labels = CATEGORIES.map((cat, i) => {
    const pt = getPoint(11.5, i); // Push labels outside
    return (
      <text 
        key={i} 
        x={pt.x} 
        y={pt.y} 
        textAnchor="middle" 
        alignmentBaseline="middle"
        className="text-[10px] font-semibold fill-slate-500"
      >
        {cat.label}
      </text>
    );
  });

  // Generate Data Dots
  const dots = CATEGORIES.map((cat, i) => {
    const score = scores[cat.id] || 0;
    const pt = getPoint(score, i);
    return <circle key={`dot-${i}`} cx={pt.x} cy={pt.y} r="4" fill={cat.color} stroke="#fff" strokeWidth="1.5" />;
  });

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="max-w-md mx-auto drop-shadow-sm">
      {grids}
      {axes}
      <polygon points={dataPoints} fill="rgba(99, 102, 241, 0.2)" stroke="#6366f1" strokeWidth="2" />
      {dots}
      {labels}
    </svg>
  );
};

// --- MAIN APPLICATION COMPONENT ---

export default function App() {
  const [view, setView] = useState('dashboard'); // 'dashboard', 'assessment'
  const [assessments, setAssessments] = useState([]);
  const [activeId, setActiveId] = useState(null);
  
  // Assessment Form State
  const [currentStep, setCurrentStep] = useState(0);
  const [draftScores, setDraftScores] = useState({});

  // Initialize with dummy data if empty to show functionality immediately
  useEffect(() => {
    if (assessments.length === 0) {
      const initialAssesment = {
        id: Date.now(),
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
        scores: { career: 7, finance: 4, health: 6, family: 8, romance: 7, growth: 5, fun: 3, environment: 7 }
      };
      setAssessments([initialAssesment]);
      setActiveId(initialAssesment.id);
    }
  }, []);

  const activeAssessment = assessments.find(a => a.id === activeId) || assessments[0];

  const startNewAssessment = () => {
    setDraftScores(CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat.id]: 5 }), {}));
    setCurrentStep(0);
    setView('assessment');
  };

  const handleScoreChange = (val) => {
    setDraftScores(prev => ({ ...prev, [CATEGORIES[currentStep].id]: parseFloat(val) }));
  };

  const saveAssessment = () => {
    const newAssessment = {
      id: Date.now(),
      date: new Date().toISOString(),
      scores: draftScores
    };
    setAssessments(prev => [newAssessment, ...prev]);
    setActiveId(newAssessment.id);
    setView('dashboard');
  };

  const getWeakestCategories = (scores) => {
    if (!scores) return [];
    return CATEGORIES
      .map(cat => ({ ...cat, score: scores[cat.id] }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 3); // Get top 3 areas to improve
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Wheel of Life</h1>
          </div>
          {view === 'dashboard' && (
            <button 
              onClick={startNewAssessment}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              New Assessment
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        
        {/* === DASHBOARD VIEW === */}
        {view === 'dashboard' && activeAssessment && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Col: Chart & History */}
            <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  Assessment Timeline
                </h2>
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                  {assessments.map((assessment) => (
                    <button
                      key={assessment.id}
                      onClick={() => setActiveId(assessment.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        activeId === assessment.id 
                          ? 'border-indigo-500 bg-indigo-50 shadow-sm' 
                          : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`font-medium ${activeId === assessment.id ? 'text-indigo-700' : 'text-slate-700'}`}>
                          {formatDate(assessment.date)}
                        </span>
                        {activeId === assessment.id && <CheckCircle className="w-4 h-4 text-indigo-500" />}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Avg Score: {(Object.values(assessment.scores).reduce((a,b)=>a+b,0)/8).toFixed(1)} / 10
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Wheel & Insights */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-800">Your Balance Overview</h2>
                  <span className="text-sm font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    {formatDate(activeAssessment.date)}
                  </span>
                </div>
                
                <div className="w-full aspect-square max-w-[400px]">
                  <RadarChart scores={activeAssessment.scores} />
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-800 mb-2">Growth Opportunities</h2>
                <p className="text-slate-500 text-sm mb-6">
                  Based on your assessment, here are targeted suggestions for the areas that need the most attention right now.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {getWeakestCategories(activeAssessment.scores).map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                      <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2 rounded-lg bg-white shadow-sm" style={{ color: cat.color }}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="font-semibold text-slate-800">{cat.label}</h3>
                        </div>
                        <div className="text-2xl font-bold text-slate-800 mb-3">
                          {Number(cat.score).toFixed(1)}<span className="text-sm text-slate-400 font-normal">/10</span>
                        </div>
                        <ul className="space-y-3">
                          {cat.suggestions.slice(0, 5).map((suggestion, sIdx) => (
                            <li key={sIdx} className="text-sm text-slate-600 flex items-start gap-2">
                              <span className="text-indigo-400 mt-0.5">•</span>
                              <span className="leading-snug">{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* === ASSESSMENT FORM VIEW === */}
        {view === 'assessment' && (
          <div className="max-w-2xl mx-auto">
            <button 
              onClick={() => setView('dashboard')}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-800 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              
              {/* Progress Bar */}
              <div className="w-full bg-slate-100 h-2">
                <div 
                  className="bg-indigo-600 h-2 transition-all duration-300 ease-out"
                  style={{ width: `${((currentStep) / CATEGORIES.length) * 100}%` }}
                />
              </div>

              <div className="p-8">
                <div className="mb-8 text-center">
                  <span className="text-sm font-semibold text-indigo-600 tracking-wider uppercase">
                    Step {currentStep + 1} of {CATEGORIES.length}
                  </span>
                  
                  <div className="flex items-center justify-center gap-3 mt-4 mb-2">
                    {React.createElement(CATEGORIES[currentStep].icon, { className: "w-8 h-8", style: { color: CATEGORIES[currentStep].color } })}
                    <h2 className="text-3xl font-bold text-slate-800">
                      {CATEGORIES[currentStep].label}
                    </h2>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-slate-100">
                  <h3 className="font-semibold text-slate-700 mb-4">Ask yourself:</h3>
                  <ul className="space-y-3">
                    {CATEGORIES[currentStep].prompts.map((prompt, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                        <p>{prompt}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-12">
                  <div className="flex justify-between items-end mb-4">
                    <label className="font-semibold text-slate-800 text-lg">Your Score</label>
                    <span className="text-3xl font-bold text-indigo-600">
                      {Number(draftScores[CATEGORIES[currentStep].id] || 5).toFixed(1)}
                    </span>
                  </div>
                  
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    step="0.1"
                    value={draftScores[CATEGORIES[currentStep].id]} 
                    onChange={(e) => handleScoreChange(e.target.value)}
                    className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                    <span>1 - Needs Work</span>
                    <span>10 - Perfect</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <button
                    onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                    disabled={currentStep === 0}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                      currentStep === 0 
                        ? 'text-slate-300 cursor-not-allowed' 
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </button>

                  {currentStep < CATEGORIES.length - 1 ? (
                    <button
                      onClick={() => setCurrentStep(prev => prev + 1)}
                      className="flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
                    >
                      Next Step
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={saveAssessment}
                      className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-indigo-200"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Complete Assessment
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
