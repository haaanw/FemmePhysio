import React from 'react';
import { Category, Language } from '../types';
import { Logo } from './Logo';

interface NavigationProps {
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  activeCategory, 
  onSelectCategory, 
  isMobileOpen, 
  setIsMobileOpen,
  language,
  setLanguage
}) => {
  const categories = Object.values(Category);

  const getCategoryLabel = (cat: Category) => {
    if (language === 'en') return cat;
    switch (cat) {
      case Category.PHYSIOLOGY: return '生理学';
      case Category.AESTHETICS: return '体态美学';
      case Category.TRAINING: return '训练';
      case Category.NUTRITION: return '营养';
      case Category.WELLNESS: return '健康';
      case Category.ADVICE: return '私教';
      case Category.SETTINGS: return '设置';
      default: return cat;
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-brandt-dark/20 backdrop-blur-sm z-40 md:hidden animate-fadeIn"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav className={`
        fixed top-0 left-0 bottom-0 w-72 md:w-64 bg-paper border-r border-gray-200 z-50
        transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1)
        ${isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
        md:translate-x-0 md:static flex flex-col md:shadow-none
      `}>
        {/* Subtle texture overlay for Brandt material feel */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'6\' height=\'6\' viewBox=\'0 0 6 6\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M5 0h1L0 6V5zM6 5v1H5z\'/%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="p-8 pb-8 relative z-10">
          <Logo />
        </div>

        {/* Language Toggle */}
        <div className="px-6 mb-8 relative z-10">
          <div className="flex bg-white/50 rounded-full p-1 border border-gray-200 backdrop-blur-sm">
            <button 
              onClick={() => setLanguage('en')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all duration-300 ${language === 'en' ? 'bg-brandt-dark text-white shadow-sm scale-100' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('zh')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all duration-300 ${language === 'zh' ? 'bg-brandt-dark text-white shadow-sm scale-100' : 'text-gray-400 hover:text-gray-600'}`}
            >
              中文
            </button>
          </div>
        </div>

        <div className="flex-1 px-6 space-y-2 overflow-y-auto relative z-10 custom-scrollbar">
          {categories.filter(c => c !== Category.SETTINGS).map((cat, idx) => (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                setIsMobileOpen(false);
              }}
              style={{ transitionDelay: `${idx * 50}ms` }}
              className={`
                w-full text-left py-3.5 px-4 rounded-lg transition-all duration-300 ease-out
                flex items-center justify-between group relative overflow-hidden
                active:scale-95
                ${activeCategory === cat 
                  ? 'bg-paper-dark text-brandt-dark shadow-sm translate-x-1 border border-gray-100' 
                  : 'text-gray-500 hover:bg-paper-dark/50 hover:text-brandt-dark hover:translate-x-1'}
              `}
            >
              <span className={`font-medium text-sm tracking-wide relative z-10 ${activeCategory === cat ? 'font-bold' : ''}`}>{getCategoryLabel(cat)}</span>
              {activeCategory === cat && (
                <span className="w-1.5 h-1.5 rounded-full bg-klint-orange animate-scaleIn"></span>
              )}
            </button>
          ))}
        </div>

        {/* Settings at Bottom */}
        <div className="px-6 mb-6 pt-4 relative z-10">
             <button
              onClick={() => {
                onSelectCategory(Category.SETTINGS);
                setIsMobileOpen(false);
              }}
              className={`
                w-full text-left py-3 px-4 rounded-lg transition-all duration-300 ease-out
                flex items-center justify-between group relative overflow-hidden border border-transparent
                active:scale-95
                ${activeCategory === Category.SETTINGS 
                  ? 'bg-paper-dark text-brandt-dark shadow-sm translate-x-1 border-gray-100' 
                  : 'text-gray-500 hover:bg-paper-dark/50 hover:text-brandt-dark hover:translate-x-1'}
              `}
            >
               <span className="font-medium text-sm tracking-wide relative z-10">{getCategoryLabel(Category.SETTINGS)}</span>
               <span className="text-gray-400 opacity-50 group-hover:opacity-100 transition-opacity">⚙️</span>
            </button>
        </div>

        <div className="p-8 pt-0 relative z-10 hidden md:block">
          <div className="flex gap-2 mb-2">
             <div className="w-1.5 h-1.5 bg-klint-blue rounded-full animate-pulse-slow"></div>
             <div className="w-1.5 h-1.5 bg-klint-pink rounded-full animate-pulse-slow delay-75"></div>
             <div className="w-1.5 h-1.5 bg-klint-yellow rounded-full animate-pulse-slow delay-150"></div>
          </div>
          <div className="text-[10px] text-gray-400 font-mono tracking-widest opacity-60">
            EST. {new Date().getFullYear()}
          </div>
        </div>
      </nav>
    </>
  );
};