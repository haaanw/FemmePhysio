import React, { useState, useEffect } from 'react';
import { getCyclePhases } from '../data';
import { Language } from '../types';

interface CycleTrackerProps {
  language: Language;
}

const HormoneGraph: React.FC<{ day: number; language: Language }> = ({ day, language }) => {
  // SVG Dimensions
  const width = 100;
  const height = 60;
  const padding = 5;

  // Generate path data for 28 days
  // Estrogen: Peaks at 12-14, dips, smaller peak at 21
  const getEstrogenY = (d: number) => {
    if (d <= 14) return 50 - (Math.sin((d / 14) * Math.PI - 0.5) * 40); // Peak at 14
    return 50 - (Math.sin(((d - 14) / 14) * Math.PI) * 25); // Lower peak at luteal
  };

  // Progesterone: Flat until 14, peak at 21
  const getProgesteroneY = (d: number) => {
    if (d < 14) return 55;
    return 55 - (Math.sin(((d - 14) / 14) * Math.PI) * 45);
  };

  // Testosterone: Flat, small spike at 13-14
  const getTestosteroneY = (d: number) => {
    if (d >= 12 && d <= 15) return 55 - 15;
    return 55;
  };

  // Intensity: High 6-15, Low 1-5 & 24-28
  const getIntensityHeight = (d: number) => {
    if (d <= 5) return 20; // Menstruation
    if (d <= 12) return 70; // Follicular
    if (d <= 15) return 90; // Ovulation
    if (d <= 23) return 50; // Luteal Maintain
    return 20; // Late Luteal
  };

  const createPath = (getY: (d: number) => number) => {
    let d = `M ${padding} ${getY(1)}`;
    for (let i = 2; i <= 28; i++) {
      const x = padding + ((i - 1) / 27) * (width - 2 * padding);
      d += ` L ${x} ${getY(i)}`;
    }
    return d;
  };

  const estPath = createPath(getEstrogenY);
  const progPath = createPath(getProgesteroneY);
  const testPath = createPath(getTestosteroneY);

  const currentX = padding + ((day - 1) / 27) * (width - 2 * padding);

  return (
    <div className="bg-white p-4 rounded border border-gray-100 mt-6 relative overflow-hidden">
      <h4 className="font-bold text-[10px] uppercase tracking-widest text-gray-400 mb-4 flex flex-wrap justify-between gap-2">
        <span>{language === 'en' ? 'Hormones & Intensity' : '荷尔蒙趋势与训练强度'}</span>
        <div className="flex gap-3 text-[9px] sm:text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-klint-blue"></span> {language === 'en' ? 'Estrogen' : '雌激素'}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-klint-pink"></span> {language === 'en' ? 'Progesterone' : '孕酮'}</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 bg-gray-100 rounded-sm"></span> {language === 'en' ? 'Intensity' : '强度'}</span>
        </div>
      </h4>
      
      <div className="relative w-full aspect-[2/1] touch-none">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          {/* Intensity Bars Background */}
          {[...Array(28)].map((_, i) => {
            const d = i + 1;
            const h = getIntensityHeight(d);
            const x = padding + (i / 27) * (width - 2 * padding);
            const barWidth = (width - 2 * padding) / 27 * 0.6;
            const isCurrent = d === day;
            
            return (
              <rect 
                key={i}
                x={x - barWidth/2}
                y={height - (h * 0.5)} // Scale height to fit
                width={barWidth}
                height={h * 0.5}
                fill={isCurrent ? '#E89B6C' : '#F3F4F6'}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Lines */}
          <path d={estPath} fill="none" stroke="#8FBcd4" strokeWidth="0.8" className="opacity-80" />
          <path d={progPath} fill="none" stroke="#E6AACE" strokeWidth="0.8" className="opacity-80" />
          <path d={testPath} fill="none" stroke="#A0A0A0" strokeWidth="0.5" strokeDasharray="1 1" className="opacity-50" />

          {/* Current Day Indicator Line */}
          <line x1={currentX} y1="0" x2={currentX} y2={height} stroke="#1A1A1A" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.5" />
          
          {/* Current Day Dot on Estrogen */}
          <circle cx={currentX} cy={getEstrogenY(day)} r="1.5" fill="#8FBcd4" stroke="white" strokeWidth="0.5" />
           {/* Current Day Dot on Progesterone */}
           <circle cx={currentX} cy={getProgesteroneY(day)} r="1.5" fill="#E6AACE" stroke="white" strokeWidth="0.5" />

        </svg>
      </div>
    </div>
  );
};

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

  // Map phases to specific theme colors
  const getPhaseTheme = (phaseName: string) => {
    // Check English or Chinese names
    if (phaseName.includes('Menstruation') || phaseName.includes('月经')) {
      return {
        bg: 'bg-klint-lilac',
        text: 'text-klint-lilac',
        border: 'border-klint-lilac',
        light: 'bg-klint-lilac/10',
        track: '#C4B7D7'
      };
    }
    if (phaseName.includes('Follicular') || phaseName.includes('卵泡')) {
      return {
        bg: 'bg-klint-blue',
        text: 'text-klint-blue',
        border: 'border-klint-blue',
        light: 'bg-klint-blue/10',
        track: '#8FBcd4'
      };
    }
    if (phaseName.includes('Ovulation') || phaseName.includes('排卵')) {
      return {
        bg: 'bg-klint-orange',
        text: 'text-klint-orange',
        border: 'border-klint-orange',
        light: 'bg-klint-orange/10',
        track: '#E89B6C'
      };
    }
    // Luteal
    return {
      bg: 'bg-klint-pink',
      text: 'text-klint-pink',
      border: 'border-klint-pink',
      light: 'bg-klint-pink/10',
      track: '#E6AACE'
    };
  };

  const theme = getPhaseTheme(currentPhase.name);

  // Dynamic Intensity Logic
  const getIntensityData = (phaseName: string) => {
    if (phaseName.includes('Menstruation') || phaseName.includes('月经')) {
      return { level: 1, label: language === 'en' ? 'Low / Recovery' : '低 / 恢复' };
    }
    if (phaseName.includes('Follicular') || phaseName.includes('卵泡')) {
      return { level: 3, label: language === 'en' ? 'High Intensity' : '高强度' };
    }
    if (phaseName.includes('Ovulation') || phaseName.includes('排卵')) {
      return { level: 4, label: language === 'en' ? 'Peak / Max Effort' : '峰值 / 极限' };
    }
    // Luteal
    return { level: 2, label: language === 'en' ? 'Maintenance' : '中等 / 维持' };
  };

  const intensity = getIntensityData(currentPhase.name);

  // Dynamic Nutrition Logic (Visuals)
  const getNutritionVisuals = (phaseName: string) => {
    // Default balanced
    let data = { leftLabel: 'Carbs', rightLabel: 'Protein/Fats', position: 50, color: 'bg-gray-400' };
    
    if (phaseName.includes('Follicular') || phaseName.includes('卵泡')) {
       // High Carb focus
       data = { 
         leftLabel: language === 'en' ? 'High Carbs' : '高碳水', 
         rightLabel: language === 'en' ? 'Protein' : '蛋白质', 
         position: 20, 
         color: 'bg-klint-blue' 
       };
    } else if (phaseName.includes('Luteal') || phaseName.includes('黄体')) {
       // High Protein/Fat focus
       data = { 
         leftLabel: language === 'en' ? 'Carbs' : '碳水', 
         rightLabel: language === 'en' ? 'Protein ++' : '高蛋白', 
         position: 80, 
         color: 'bg-klint-pink' 
       };
    } else if (phaseName.includes('Ovulation') || phaseName.includes('排卵')) {
       // Balanced but high energy
       data = { 
         leftLabel: language === 'en' ? 'Fuel' : '供能', 
         rightLabel: language === 'en' ? 'Recover' : '恢复', 
         position: 40, 
         color: 'bg-klint-orange' 
       };
    } else {
       // Menstruation - Comfort/Iron
       data = { 
         leftLabel: language === 'en' ? 'Comfort' : '暖身', 
         rightLabel: language === 'en' ? 'Iron' : '补铁', 
         position: 50, 
         color: 'bg-klint-lilac' 
       };
    }
    return data;
  };
  
  const nutVisual = getNutritionVisuals(currentPhase.name);

  const labels = {
    title: language === 'en' ? 'Cycle Syncing' : '生理期同步',
    dayOfCycle: language === 'en' ? 'Day' : '第',
    daySuffix: language === 'en' ? '' : '天',
    phase: language === 'en' ? 'Current Phase' : '当前阶段',
    hormones: language === 'en' ? 'Hormones' : '荷尔蒙环境',
    training: language === 'en' ? 'Training Focus' : '训练重点',
    nutrition: language === 'en' ? 'Nutrition Strategy' : '营养策略',
    energy: language === 'en' ? 'Energy' : '能量值',
    symptoms: language === 'en' ? 'Symptoms' : '典型症状',
    intensity: language === 'en' ? 'Recommended Intensity' : '推荐强度',
    fuelMix: language === 'en' ? 'Fuel Mix' : '餐盘配比'
  };

  // Helper to determine if a specific day belongs to the current phase range
  const isDayInCurrentPhase = (d: number) => {
    const digits = currentPhase.days.match(/(\d+)/g);
    if (digits && digits.length >= 2) {
      const start = parseInt(digits[0]);
      const end = parseInt(digits[1]);
      return d >= start && d <= end;
    }
    return false;
  };

  return (
    <div className="bg-white border border-gray-200 shadow-soft relative overflow-hidden transition-all duration-500 hover:shadow-hover">
      {/* Dynamic Background Accent */}
      <div className={`absolute top-0 left-0 w-2 h-full ${theme.bg} transition-colors duration-500`}></div>
      <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-10 blur-3xl ${theme.bg} transition-colors duration-500 pointer-events-none`}></div>

      <div className="flex flex-col lg:flex-row">
        
        {/* Left Panel: Controls */}
        <div className="w-full lg:w-1/3 p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-center relative">
          <h3 className="text-xl font-serif text-brandt-dark mb-8 lg:mb-10 flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${theme.bg} animate-pulse`}></span>
            {labels.title}
          </h3>
          
          <div className="relative pt-6 pb-2 text-center">
            {/* Day Display */}
            <div className="relative inline-block mb-8">
               <div key={day} className={`text-6xl font-serif mb-2 transition-all duration-300 animate-scaleIn ${theme.text}`}>
                 {day}
               </div>
               <div className="text-[10px] uppercase font-bold text-gray-400 tracking-[0.3em]">
                 {labels.dayOfCycle} {language === 'zh' && labels.daySuffix}
               </div>
            </div>
            
            {/* Slider - Optimized for Touch */}
            <div className="relative h-12 flex items-center">
              <input 
                type="range" 
                min="1" 
                max="28" 
                value={day} 
                onChange={(e) => setDay(parseInt(e.target.value))}
                className={`
                  w-full h-2 rounded-full bg-gray-200 appearance-none cursor-pointer 
                  transition-all duration-300 relative z-20 touch-manipulation
                  focus:outline-none
                `}
                style={{ 
                  accentColor: theme.track
                }} 
              />
            </div>

            {/* Visual Cycle Bar */}
            <div className="flex h-2 mt-2 rounded-full overflow-hidden w-full gap-0.5 opacity-80">
              {[...Array(28)].map((_, i) => {
                const d = i + 1;
                // Determine color for this segment based on standard 28 day cycle for visualization
                let segColor = 'bg-gray-200';
                if (d <= 5) segColor = 'bg-klint-lilac'; // Menstruation
                else if (d <= 12) segColor = 'bg-klint-blue'; // Follicular
                else if (d <= 15) segColor = 'bg-klint-orange'; // Ovulation
                else segColor = 'bg-klint-pink'; // Luteal

                // Opacity based on active day OR active phase
                const inPhase = isDayInCurrentPhase(d);
                const opacity = d === day 
                  ? 'opacity-100 scale-y-150' 
                  : (inPhase ? 'opacity-80 scale-y-100' : 'opacity-30');
                
                return (
                  <div 
                    key={i} 
                    className={`flex-1 transition-all duration-300 ${segColor} ${opacity}`}
                  ></div>
                );
              })}
            </div>
            
            <div className="flex justify-between text-[10px] text-gray-300 mt-2 font-mono">
              <span>01</span>
              <span>14</span>
              <span>28</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Content */}
        {/* Key matches phase name to trigger animation on phase change */}
        <div 
          key={currentPhase.name}
          className="flex-1 w-full p-6 lg:p-10 animate-slideUp bg-white"
        >
          {/* Header: Phase Name */}
          <div className="mb-8 pb-6 border-b border-gray-100 flex justify-between items-end">
             <div>
               <span className={`text-xs font-bold uppercase tracking-widest mb-2 block ${theme.text}`}>{labels.phase}</span>
               <h2 className="text-3xl lg:text-4xl font-serif text-brandt-dark leading-tight flex items-center gap-3">
                 {currentPhase.name}
                 <span className={`w-3 h-3 lg:w-4 lg:h-4 rounded-full ${theme.bg} shadow-sm inline-block`}></span>
               </h2>
               <p className="text-xs text-gray-400 font-mono mt-1 tracking-wide">{currentPhase.days}</p>
             </div>
             <div className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-lg text-[10px] lg:text-xs font-bold uppercase tracking-widest ${theme.light} ${theme.text}`}>
               {currentPhase.energy} {labels.energy}
             </div>
          </div>

          {/* Primary Info: Focus & Nutrition (Prominent) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
             {/* Training Focus with Intensity Meter */}
             <div className={`p-5 lg:p-6 border-l-4 ${theme.border} bg-gray-50 transition-all hover:bg-white hover:shadow-sm flex flex-col`}>
                <div className="flex items-center gap-3 mb-4">
                   <div className={`w-8 h-8 rounded-full ${theme.bg} text-white flex items-center justify-center`}>
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                   </div>
                   <h4 className="font-bold text-sm uppercase tracking-widest text-brandt-dark">{labels.training}</h4>
                </div>

                {/* Intensity Visualizer */}
                <div className="mb-4 bg-white p-3 rounded border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{labels.intensity}</span>
                    <span className={`text-[10px] font-bold uppercase ${theme.text}`}>{intensity.label}</span>
                  </div>
                  <div className="flex gap-1 h-1.5">
                     {[1, 2, 3, 4].map(lvl => (
                       <div 
                         key={lvl} 
                         className={`flex-1 rounded-full transition-all duration-500 ${lvl <= intensity.level ? theme.bg : 'bg-gray-100'}`}
                       ></div>
                     ))}
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-medium flex-1">
                  {currentPhase.focus}
                </p>
             </div>

             {/* Nutrition */}
             <div className={`p-5 lg:p-6 border-l-4 ${theme.border} bg-gray-50 transition-all hover:bg-white hover:shadow-sm`}>
                <div className="flex items-center gap-3 mb-3">
                   <div className={`w-8 h-8 rounded-full ${theme.bg} text-white flex items-center justify-center`}>
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                   </div>
                   <h4 className="font-bold text-sm uppercase tracking-widest text-brandt-dark">{labels.nutrition}</h4>
                </div>
                
                {/* Nutrition Visualizer */}
                <div className="mb-4 bg-white p-3 rounded border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">{labels.fuelMix}</span>
                  </div>
                  <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                     {/* Background Gradient */}
                     <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-gray-200 to-gray-200"></div>
                     {/* Marker */}
                     <div 
                       className={`absolute top-0 bottom-0 w-1/3 rounded-full transition-all duration-500 ${nutVisual.color} opacity-50`}
                       style={{ left: `${nutVisual.position - 16}%` }} 
                     ></div>
                     {/* Center line */}
                     <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white"></div>
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className={`text-[8px] uppercase font-bold tracking-wider ${nutVisual.position < 50 ? nutVisual.color.replace('bg-', 'text-') : 'text-gray-300'}`}>{nutVisual.leftLabel}</span>
                    <span className={`text-[8px] uppercase font-bold tracking-wider ${nutVisual.position > 50 ? nutVisual.color.replace('bg-', 'text-') : 'text-gray-300'}`}>{nutVisual.rightLabel}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                  {currentPhase.nutrition}
                </p>
             </div>
          </div>

          {/* Secondary Info: Hormones & Symptoms with Graph */}
          <div className="grid grid-cols-1 gap-6 pt-6 border-t border-gray-100">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">{labels.hormones}</span>
                   <p className="text-sm text-gray-500 font-light">{currentPhase.hormones}</p>
                </div>
                <div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">{labels.symptoms}</span>
                   <p className="text-sm text-gray-500 font-light">{currentPhase.symptoms}</p>
                </div>
             </div>
             
             {/* New Hormone Graph */}
             <HormoneGraph day={day} language={language} />
          </div>

        </div>
      </div>
    </div>
  );
};