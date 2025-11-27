import React, { useState } from 'react';
import { getFoodGuideData } from '../data';
import { Language } from '../types';

interface FoodGuideProps {
  language: Language;
}

export const FoodGuide: React.FC<FoodGuideProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'eat' | 'avoid'>('eat');
  const data = getFoodGuideData(language);

  const labels = {
    title: language === 'en' ? 'Nutrition Strategy' : '营养策略',
    eat: language === 'en' ? 'Fuel (Eat This)' : '燃料 (建议摄入)',
    avoid: language === 'en' ? 'Kryptonite (Limit/Avoid)' : '克星 (限制/避免)',
    reason: language === 'en' ? 'Why?' : '为什么？'
  };

  return (
    <div className="bg-white border border-gray-200 p-8 shadow-soft relative overflow-hidden mb-12 transition-all duration-500 hover:shadow-hover">
      {/* Abstract Food Shapes (Klint inspired) */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-klint-yellow rounded-full opacity-20 pointer-events-none animate-float"></div>
      <div className="absolute top-20 -left-10 w-24 h-24 bg-klint-orange rounded-full opacity-20 pointer-events-none animate-float" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-10 right-20 w-16 h-16 border-4 border-klint-blue rounded-full opacity-20 pointer-events-none animate-spin-slow"></div>

      <div className="relative z-10">
        <h3 className="text-2xl font-serif text-brandt-dark mb-8 text-center">{labels.title}</h3>

        {/* Custom Toggle (Brandt Style) */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex border border-gray-300 rounded-full p-1 bg-paper">
            <button
              onClick={() => setActiveTab('eat')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95 ${activeTab === 'eat' ? 'bg-klint-blue text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {labels.eat}
            </button>
            <button
              onClick={() => setActiveTab('avoid')}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95 ${activeTab === 'avoid' ? 'bg-klint-orange text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {labels.avoid}
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div key={activeTab} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {(activeTab === 'eat' ? data.eat : data.avoid).map((item, index) => (
            <div 
              key={index}
              style={{ animationDelay: `${index * 50}ms` }} 
              className={`
                p-6 border-l-4 bg-paper/50 transition-all duration-300 hover:bg-white hover:shadow-md group animate-slideUp
                ${activeTab === 'eat' ? 'border-klint-blue' : 'border-klint-orange'}
                hover:-translate-y-1
              `}
            >
              <h4 className="font-bold text-brandt-dark mb-2 group-hover:text-black transition-colors">
                {item.name}
              </h4>
              <p className="text-xs text-gray-500 font-mono mt-2 flex items-start gap-2">
                <span className="text-gray-300">↳</span>
                {item.reason}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};