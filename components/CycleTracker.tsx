import React, { useState } from 'react';
import { getCyclePhases } from '../data';
import { Language } from '../types';

interface CycleTrackerProps {
  language: Language;
}

export const CycleTracker: React.FC<CycleTrackerProps> = ({ language }) => {
  const [day, setDay] = useState(1);
  const cyclePhases = getCyclePhases(language);

  const currentPhase = cyclePhases.find(p => {
    const digits = p.days.match(/(\d+)/g);
    if (digits && digits.length >= 2) {
      const start = parseInt(digits[0]);
      const end = parseInt(digits[1]);
      return day >= start && day <= end;
    }
    return false;
  }) || cyclePhases[0];

  const labels = {
    title: language === 'en' ? 'Cycle Syncing' : '生理期同步',
    dayOfCycle: language === 'en' ? 'Day of Cycle' : '周期天数',
    day1: language === 'en' ? 'Day 1' : '第1天',
    day14: language === 'en' ? 'Day 14' : '第14天',
    day28: language === 'en' ? 'Day 28' : '第28天',
    phase: language === 'en' ? 'Phase' : '阶段',
    hormones: language === 'en' ? 'Hormones' : '荷尔蒙',
    training: language === 'en' ? 'Training Focus' : '训练重点',
    nutrition: language === 'en' ? 'Nutrition Note' : '营养提示',
  };

  return (
    <div className="bg-white border border-gray-200 p-8 shadow-soft relative overflow-hidden">
      {/* Decorative Circles (Klint) */}
      <div className="absolute top-1/2 left-8 w-64 h-64 border border-klint-pink rounded-full -translate-y-1/2 opacity-20 pointer-events-none"></div>
      <div className="absolute top-1/2 left-8 w-48 h-48 border border-klint-orange rounded-full -translate-y-1/2 opacity-20 pointer-events-none"></div>

      <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
        {/* Slider Control */}
        <div className="w-full md:w-1/3 text-center">
          <h3 className="text-2xl font-serif text-brandt-dark mb-8">{labels.title}</h3>
          
          <div className="relative pt-6 pb-2">
            <div className="text-4xl font-light text-klint-orange mb-4 font-serif">{day}</div>
            <label className="block text-[10px] uppercase font-bold text-gray-400 mb-4 tracking-widest">
              {labels.dayOfCycle}
            </label>
            
            <input 
              type="range" 
              min="1" 
              max="28" 
              value={day} 
              onChange={(e) => setDay(parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 appearance-none cursor-pointer accent-brandt-dark"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-3 font-mono">
              <span>01</span>
              <span>14</span>
              <span>28</span>
            </div>
          </div>
        </div>

        {/* Info Display - Structured Grid (Brandt) */}
        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200">
          <div className="bg-white p-6">
            <span className="text-[10px] font-bold text-klint-blue uppercase tracking-widest block mb-2">{labels.phase}</span>
            <div className="text-lg font-medium text-brandt-dark">{currentPhase.name}</div>
            <div className="text-xs text-gray-400 mt-1 font-mono">{currentPhase.days}</div>
          </div>

          <div className="bg-white p-6">
            <span className="text-[10px] font-bold text-klint-orange uppercase tracking-widest block mb-2">{labels.hormones}</span>
            <div className="text-sm font-medium text-gray-600 leading-relaxed">{currentPhase.hormones}</div>
          </div>

          <div className="bg-white p-6 md:col-span-2">
            <div className="flex items-start gap-4">
               <div className="w-8 h-8 rounded-full border border-brandt-steel flex items-center justify-center text-xs text-brandt-steel">T</div>
               <div>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">{labels.training}</span>
                 <div className="text-sm text-gray-700">{currentPhase.focus}</div>
               </div>
            </div>
          </div>
          
           <div className="bg-white p-6 md:col-span-2">
             <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full border border-brandt-steel flex items-center justify-center text-xs text-brandt-steel">N</div>
                <div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">{labels.nutrition}</span>
                   <div className="text-sm text-gray-700">{currentPhase.nutrition}</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};