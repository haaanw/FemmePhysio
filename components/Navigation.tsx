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
      case Category.TRAINING: return '训练';
      case Category.NUTRITION: return '营养';
      case Category.WELLNESS: return '健康';
      case Category.LIFESPAN: return '生命周期';
      case Category.ADVICE: return '建议与私教';
      default: return cat;
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-brandt-dark/10 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav className={`
        fixed top-0 left-0 bottom-0 w-64 bg-paper border-r border-gray-200 z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static flex flex-col
      `}>
        <div className="p-8 pb-8">
          <Logo />
        </div>

        {/* Language Toggle */}
        <div className="px-6 mb-8">
          <div className="flex bg-paper-dark rounded-full p-1 border border-gray-200">
            <button 
              onClick={() => setLanguage('en')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${language === 'en' ? 'bg-brandt-dark text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('zh')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${language === 'zh' ? 'bg-brandt-dark text-white shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
            >
              中文
            </button>
          </div>
        </div>

        <div className="flex-1 px-6 space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                setIsMobileOpen(false);
              }}
              className={`
                w-full text-left py-3 px-4 rounded-lg transition-all duration-300
                flex items-center justify-between group
                ${activeCategory === cat 
                  ? 'bg-paper-dark text-brandt-dark' 
                  : 'text-gray-500 hover:bg-paper-dark/50 hover:text-brandt-dark'}
              `}
            >
              <span className="font-medium text-sm tracking-wide">{getCategoryLabel(cat)}</span>
              {activeCategory === cat && (
                // Geometric indicator (Circle)
                <span className="w-2 h-2 rounded-full bg-klint-orange"></span>
              )}
            </button>
          ))}
        </div>

        <div className="p-8">
          <div className="flex gap-2 mb-2">
             <div className="w-2 h-2 bg-klint-blue rounded-full"></div>
             <div className="w-2 h-2 bg-klint-pink rounded-full"></div>
             <div className="w-2 h-2 bg-klint-yellow rounded-full"></div>
          </div>
          <div className="text-[10px] text-gray-400 font-mono">
            EST. {new Date().getFullYear()}
          </div>
        </div>
      </nav>
    </>
  );
};