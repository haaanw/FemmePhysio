import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { ContentCard } from './components/ContentCard';
import { CycleTracker } from './components/CycleTracker';
import { AdviceSection } from './components/AdviceSection';
import { FoodGuide } from './components/FoodGuide';
import { getContentData } from './data';
import { Category, Language } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.PHYSIOLOGY);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');

  const contentData = getContentData(language);

  const filteredContent = activeCategory === Category.ADVICE
    ? [] 
    : contentData.filter(item => item.category === activeCategory);

  const getHeaderInfo = () => {
    if (language === 'en') {
      return {
        title: activeCategory === Category.ADVICE ? 'Personal Guide' : activeCategory,
        subtitle: 
          activeCategory === Category.PHYSIOLOGY ? "Understanding the fundamental differences in female biology." :
          activeCategory === Category.TRAINING ? "Polarized protocols: Heavy lifting and true HIIT, no grey zones." :
          activeCategory === Category.NUTRITION ? "Fueling for performance, hormone balance, and recovery." :
          activeCategory === Category.WELLNESS ? "Recovery strategies tailored to your hormonal cycle." :
          activeCategory === Category.LIFESPAN ? "Adapting your lifestyle from reproductive years through menopause." :
          "Get a tailored protocol and chat with the AI."
      };
    } else {
      const cnTitleMap: Record<string, string> = {
        [Category.PHYSIOLOGY]: '生理学',
        [Category.TRAINING]: '训练',
        [Category.NUTRITION]: '营养',
        [Category.WELLNESS]: '健康与恢复',
        [Category.LIFESPAN]: '生命周期',
        [Category.ADVICE]: '您的专属指南'
      };
      
      const cnSubtitleMap: Record<string, string> = {
        [Category.PHYSIOLOGY]: "了解女性生物学的根本差异。",
        [Category.TRAINING]: "极化训练：大重量和真正的HIIT，拒绝垃圾跑量。",
        [Category.NUTRITION]: "为表现、荷尔蒙平衡和恢复而进食。",
        [Category.WELLNESS]: "根据您的荷尔蒙周期量身定制的恢复策略。",
        [Category.LIFESPAN]: "适应从育龄期到更年期的生活方式变化。",
        [Category.ADVICE]: "获取定制方案并与AI对话。"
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
        <div className="md:hidden p-4 border-b border-gray-200 bg-paper flex justify-between items-center z-30 shadow-sm">
          <span className="font-bold text-lg font-serif animate-fadeIn">FemmePhysio</span>
          <button onClick={() => setIsMobileOpen(true)} className="p-2 active:scale-95 transition-transform">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 relative scroll-smooth">
           
           {/* Header Area */}
           <header key={`header-${activeCategory}`} className="mb-16 max-w-4xl relative animate-slideUp">
             {/* Klint Spiral Decoration */}
             <div className="absolute -top-20 -left-10 w-64 h-64 border border-klint-yellow rounded-full opacity-30 animate-spin-slow pointer-events-none"></div>
             <div className="absolute -top-10 -left-4 w-48 h-48 border border-klint-blue rounded-full opacity-20 pointer-events-none animate-float"></div>

             <h1 className="text-5xl md:text-6xl font-serif mb-6 relative z-10 text-brandt-dark">
               {headerInfo.title}
             </h1>
             <div className="h-1 w-24 bg-klint-orange mb-6 origin-left animate-scaleIn"></div>
             <p className="text-lg text-gray-500 font-light max-w-xl relative z-10 leading-relaxed">
               {headerInfo.subtitle}
             </p>
           </header>

           {/* Dynamic Content Wrapper with Key for Animation Reset */}
           <div key={activeCategory} className="animate-fadeIn">
             {activeCategory === Category.ADVICE ? (
               <div className="max-w-4xl mx-auto pb-12">
                 <AdviceSection language={language} />
               </div>
             ) : (
               <div className="space-y-16 max-w-7xl pb-12">
                 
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

                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-min">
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
                   <p className="font-serif text-2xl text-gray-400">
                     {language === 'en' ? '"Women are not small men."' : '"女性不是缩小版的男人。"'}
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