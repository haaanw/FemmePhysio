import React, { useState } from 'react';
import { UserProfile, Language, PlanTemplate } from '../types';
import { getTemplates } from '../data';
import { AICoach } from './AICoach';

interface AdviceSectionProps {
  language: Language;
}

export const AdviceSection: React.FC<AdviceSectionProps> = ({ language }) => {
  const [step, setStep] = useState<'form' | 'plan'>('form');
  const [profile, setProfile] = useState<UserProfile>({ ageRange: 'under40', goal: 'health' });
  
  const templates = getTemplates(language);
  const selectedTemplate = profile.ageRange === 'under40' 
    ? templates.find(t => t.id === 'young-muscle') 
    : templates.find(t => t.id === 'older-strength');

  const text = {
    title: language === 'en' ? 'Get Your Protocol' : '获取您的专属方案',
    subtitle: language === 'en' ? 'Tell us a bit about yourself to generate a baseline template.' : '告诉我们您的信息以生成基准方案。',
    ageLabel: language === 'en' ? 'Age Range' : '年龄范围',
    under40: language === 'en' ? 'Under 40 (Reproductive Years)' : '40岁以下 (育龄期)',
    over40: language === 'en' ? '40+ (Peri/Post Menopause)' : '40岁以上 (围绝经期/绝经后)',
    goalLabel: language === 'en' ? 'Primary Goal' : '主要目标',
    health: language === 'en' ? 'General Health & Longevity' : '整体健康与长寿',
    strength: language === 'en' ? 'Strength & Muscle' : '力量与肌肉',
    comp: language === 'en' ? 'Body Composition (Fat Loss)' : '身体成分 (减脂)',
    generate: language === 'en' ? 'Generate Template' : '生成方案',
    reset: language === 'en' ? 'Start Over' : '重新开始',
    workoutFocus: language === 'en' ? 'Workout Focus' : '训练重点',
    nutritionFocus: language === 'en' ? 'Nutrition Focus' : '营养重点',
    aiTitle: language === 'en' ? 'Ask Your AI Coach' : '咨询您的AI教练',
    aiDesc: language === 'en' ? 'Need customizations? Ask below.' : '需要个性化调整？请在下方提问。',
  };

  const handleGenerate = () => {
    setStep('plan');
  };

  if (step === 'form') {
    return (
      <div className="max-w-2xl mx-auto bg-white p-12 border border-gray-200 shadow-soft relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 border-l border-b border-klint-pink opacity-50"></div>

        <h2 className="text-4xl font-serif text-brandt-dark mb-4">{text.title}</h2>
        <p className="text-gray-500 mb-10 font-light">{text.subtitle}</p>

        <div className="space-y-8">
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.ageLabel}</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setProfile({...profile, ageRange: 'under40'})}
                className={`p-6 border text-left transition-all group ${profile.ageRange === 'under40' ? 'bg-brandt-dark text-white border-brandt-dark' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400'}`}
              >
                <div className={`w-4 h-4 rounded-full border mb-3 ${profile.ageRange === 'under40' ? 'border-white bg-klint-orange' : 'border-gray-300'}`}></div>
                <span className="font-medium tracking-wide">{text.under40}</span>
              </button>
              <button 
                onClick={() => setProfile({...profile, ageRange: 'over40'})}
                className={`p-6 border text-left transition-all group ${profile.ageRange === 'over40' ? 'bg-brandt-dark text-white border-brandt-dark' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-400'}`}
              >
                <div className={`w-4 h-4 rounded-full border mb-3 ${profile.ageRange === 'over40' ? 'border-white bg-klint-orange' : 'border-gray-300'}`}></div>
                <span className="font-medium tracking-wide">{text.over40}</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.goalLabel}</label>
             <select 
               value={profile.goal}
               onChange={(e) => setProfile({...profile, goal: e.target.value as any})}
               className="w-full p-4 bg-paper border border-gray-200 text-brandt-dark focus:outline-none focus:border-brandt-dark rounded-none"
             >
               <option value="health">{text.health}</option>
               <option value="strength">{text.strength}</option>
               <option value="composition">{text.comp}</option>
             </select>
          </div>

          <button 
            onClick={handleGenerate}
            className="w-full py-4 bg-klint-orange text-white font-bold tracking-widest uppercase hover:bg-orange-400 transition-colors shadow-lg"
          >
            {text.generate}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Template Result Card */}
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 shadow-soft">
        <div className="bg-brandt-dark p-8 text-white flex justify-between items-center">
          <h2 className="text-2xl font-serif">{selectedTemplate?.title}</h2>
          <button onClick={() => setStep('form')} className="text-[10px] uppercase tracking-widest border border-white/30 px-3 py-1 hover:bg-white hover:text-brandt-dark transition-all">{text.reset}</button>
        </div>
        
        <div className="p-8 md:p-12">
           <p className="text-xl text-gray-600 mb-10 font-light leading-relaxed">
             {selectedTemplate?.description}
           </p>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-klint-orange"></div>
                <div className="pt-6">
                  <h3 className="font-bold text-brandt-dark uppercase tracking-widest mb-6">{text.workoutFocus}</h3>
                  <ul className="space-y-4">
                    {selectedTemplate?.workoutFocus.map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-sm text-gray-600 font-light">
                        <span className="text-klint-orange text-lg leading-none">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
             </div>

             <div className="relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-klint-blue"></div>
                <div className="pt-6">
                  <h3 className="font-bold text-brandt-dark uppercase tracking-widest mb-6">{text.nutritionFocus}</h3>
                  <ul className="space-y-4">
                    {selectedTemplate?.nutritionFocus.map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-sm text-gray-600 font-light">
                        <span className="text-klint-blue text-lg leading-none">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
             </div>
           </div>
        </div>
      </div>

      {/* AI Coach Section */}
      <div className="max-w-4xl mx-auto mt-16 border-t border-gray-200 pt-16">
        <div className="text-center mb-8">
           <div className="w-16 h-16 mx-auto mb-4 border border-gray-300 rounded-full flex items-center justify-center">
             <div className="w-12 h-12 bg-klint-yellow rounded-full opacity-50"></div>
           </div>
           <h3 className="text-2xl font-serif text-brandt-dark mb-2">{text.aiTitle}</h3>
           <p className="text-gray-400 text-sm font-mono">{text.aiDesc}</p>
        </div>
        <AICoach language={language} />
      </div>
    </div>
  );
};