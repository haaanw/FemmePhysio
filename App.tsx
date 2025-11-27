import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { ContentCard } from './components/ContentCard';
import { CycleTracker } from './components/CycleTracker';
import { AdviceSection } from './components/AdviceSection';
import { SettingsSection } from './components/SettingsSection';
import { FoodGuide } from './components/FoodGuide';
import { getContentData } from './data';
import { Category, Language, UserProfile } from './types';

const defaultProfile: UserProfile = { 
  ageRange: 'under40', 
  cycleStatus: 'regular',
  currentPhase: 'follicular',
  goals: ['health'],
  fitnessLevel: 'intermediate',
  diet: 'omnivore',
  cuisine: [],
  height: 165, // Default average height
  weight: 60,  // Default average weight
  bodyFat: undefined
};

const App: React.FC = () => {
  // --- Persistent State Initialization ---
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('fp_language');
    return (saved === 'en' || saved === 'zh') ? saved : 'en';
  });

  const [activeCategory, setActiveCategory] = useState<Category>(() => {
    const saved = localStorage.getItem('fp_category');
    // Validate that saved category exists in Enum
    if (saved && Object.values(Category).includes(saved as Category)) {
      return saved as Category;
    }
    return Category.PHYSIOLOGY;
  });

  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fp_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migration check: Ensure 'goals' array exists if old profile had single 'goal'
        if (!parsed.goals && parsed.goal) {
          parsed.goals = [parsed.goal];
        } else if (!parsed.goals) {
          parsed.goals = ['health'];
        }
        return parsed;
      } catch (e) {
        console.error("Failed to parse profile", e);
      }
    }
    return defaultProfile;
  });

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // --- Persistence Effects ---
  useEffect(() => {
    localStorage.setItem('fp_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('fp_category', activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    localStorage.setItem('fp_profile', JSON.stringify(profile));
  }, [profile]);


  const contentData = getContentData(language);

  const filteredContent = (activeCategory === Category.ADVICE || activeCategory === Category.SETTINGS)
    ? [] 
    : contentData.filter(item => item.category === activeCategory);

  const getHeaderInfo = () => {
    if (language === 'en') {
      return {
        title: activeCategory === Category.ADVICE ? 'Personal Guide' : activeCategory,
        subtitle: 
          activeCategory === Category.PHYSIOLOGY ? "Understanding the fundamental differences in female biology across the lifespan." :
          activeCategory === Category.AESTHETICS ? "Structural alignment and posture correction for natural beauty." :
          activeCategory === Category.TRAINING ? "Polarized protocols: Heavy lifting and true HIIT, no grey zones." :
          activeCategory === Category.NUTRITION ? "Fueling for performance, hormone balance, and recovery." :
          activeCategory === Category.WELLNESS ? "Recovery strategies tailored to your hormonal cycle." :
          activeCategory === Category.SETTINGS ? "Manage your profile and preferences." :
          "Get a tailored protocol and chat with the AI."
      };
    } else {
      const cnTitleMap: Record<string, string> = {
        [Category.PHYSIOLOGY]: '女性生理学',
        [Category.AESTHETICS]: '体态美学',
        [Category.TRAINING]: '科学训练',
        [Category.NUTRITION]: '精准营养',
        [Category.WELLNESS]: '身心健康',
        [Category.ADVICE]: 'AI 私教',
        [Category.SETTINGS]: '档案设置'
      };
      
      const cnSubtitleMap: Record<string, string> = {
        [Category.PHYSIOLOGY]: "深度解析女性独特的生理构造与生命周期变化。",
        [Category.AESTHETICS]: "通过结构矫正与姿态调整，重塑自然体态美。",
        [Category.TRAINING]: "极化训练法则：拥抱大重量与极限冲刺，告别无效努力。",
        [Category.NUTRITION]: "为表现供能，为荷尔蒙平衡护航，而非单纯计算热量。",
        [Category.WELLNESS]: "顺应生理周期的恢复策略，实现身心合一。",
        [Category.ADVICE]: "基于您的个人档案，生成专属的科学训练方案。",
        [Category.SETTINGS]: "管理您的个人数据与偏好设置。"
      };

      return {
        title: cnTitleMap[activeCategory] || activeCategory,
        subtitle: cnSubtitleMap[activeCategory] || ""
      };
    }
  };

  const headerInfo = getHeaderInfo();

  return (
    <div className="flex min-h-screen bg-paper font-sans text-brandt-dark selection:bg-klint-pink selection:text-white">
      
      {/* Sidebar */}
      <Navigation 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden p-4 border-b border-gray-200 bg-paper flex justify-between items-center z-30 shadow-sm sticky top-0">
          <span className="font-bold text-lg font-serif animate-fadeIn tracking-tight">FemmePhysio</span>
          <button onClick={() => setIsMobileOpen(true)} className="p-2 active:scale-95 transition-transform">
            <svg className="w-6 h-6 text-brandt-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-12 relative scroll-smooth custom-scrollbar">
           
           {/* Header Area */}
           <header key={`header-${activeCategory}`} className="mb-12 md:mb-16 max-w-4xl relative animate-slideUp">
             {/* Klint Spiral Decoration */}
             <div className="absolute -top-20 -left-10 w-64 h-64 border border-klint-yellow rounded-full opacity-30 animate-spin-slow pointer-events-none"></div>
             <div className="absolute -top-10 -left-4 w-48 h-48 border border-klint-blue rounded-full opacity-20 pointer-events-none animate-float"></div>

             <h1 className="text-4xl md:text-6xl font-serif mb-6 relative z-10 text-brandt-dark leading-tight">
               {headerInfo.title}
             </h1>
             <div className="h-1 w-20 md:w-24 bg-klint-orange mb-6 origin-left animate-scaleIn"></div>
             <p className="text-base md:text-lg text-gray-500 font-light max-w-xl relative z-10 leading-relaxed">
               {headerInfo.subtitle}
             </p>
           </header>

           {/* Dynamic Content Wrapper with Key for Animation Reset */}
           <div key={activeCategory} className="animate-fadeIn">
             {activeCategory === Category.ADVICE ? (
               <div className="max-w-4xl mx-auto pb-12">
                 <AdviceSection 
                    language={language} 
                    profile={profile}
                    setProfile={setProfile}
                 />
               </div>
             ) : activeCategory === Category.SETTINGS ? (
               <div className="max-w-4xl mx-auto pb-12">
                 <SettingsSection 
                   language={language} 
                   profile={profile} 
                   setProfile={setProfile} 
                 />
               </div>
             ) : (
               <div className="space-y-12 md:space-y-16 max-w-7xl pb-12">
                 
                 {/* Show Cycle Tracker mainly on Wellness or Training */}
                 {(activeCategory === Category.TRAINING || activeCategory === Category.WELLNESS) && (
                   <div className="mb-12 animate-slideUp" style={{animationDelay: '0.1s'}}>
                     <CycleTracker language={language} />
                   </div>
                 )}

                 {/* Show Food Guide on Nutrition */}
                 {activeCategory === Category.NUTRITION && (
                   <div className="mb-12 max-w-4xl mx-auto animate-slideUp" style={{animationDelay: '0.1s'}}>
                     <FoodGuide language={language} />
                   </div>
                 )}

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-min">
                   {filteredContent.map((item, index) => (
                     <div key={item.id} className="animate-slideUp" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
                       <ContentCard data={item} language={language} />
                     </div>
                   ))}
                   
                   {filteredContent.length === 0 && (
                     <div className="col-span-full py-12 text-center text-gray-400 font-serif animate-fadeIn">
                       {language === 'en' ? 'Select a category to view specific protocols.' : '请选择一个类别查看具体方案。'}
                     </div>
                   )}
                 </div>

                 {/* Footer Quote */}
                 <div className="pt-20 border-t border-gray-200 mt-12 text-center opacity-0 animate-fadeIn" style={{animationDelay: '0.8s'}}>
                   <div className="inline-block w-8 h-8 rounded-full bg-brandt-dark mb-4"></div>
                   <p className="font-serif text-2xl text-gray-400 italic">
                     {language === 'en' ? '"Women are not small men."' : '"女性并非‘小号男人’。"'}
                   </p>
                   <p className="text-xs font-bold mt-4 text-gray-400 uppercase tracking-widest">
                     Dr. Stacy Sims
                   </p>
                 </div>
               </div>
             )}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;