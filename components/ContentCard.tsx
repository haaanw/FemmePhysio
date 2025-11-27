
import React, { useState } from 'react';
import { ContentSection, Language, Category } from '../types';

interface ContentCardProps {
  data: ContentSection;
  language: Language;
}

const SleepInfographic: React.FC<{ language: Language }> = ({ language }) => {
  const isEn = language === 'en';
  const steps = [
    { hours: '10H', label: isEn ? 'No Caffeine' : '无咖啡因', icon: '☕️', forbidden: true },
    { hours: '3H', label: isEn ? 'No Food/Alcohol' : '无食物/酒精', icon: '🍷', forbidden: true },
    { hours: '2H', label: isEn ? 'No Work' : '无工作', icon: '💻', forbidden: true },
    { hours: '1H', label: isEn ? 'No Screens' : '无屏幕', icon: '📱', forbidden: true },
    { hours: '0H', label: isEn ? 'Sleep' : '睡眠', icon: '🌙', forbidden: false },
  ];

  return (
    <div className="bg-paper-dark/50 p-6 rounded-lg mb-8 border border-gray-100">
      <h4 className="text-xs font-bold uppercase tracking-widest text-brandt-dark mb-6 text-center">
        {isEn ? 'The 10-3-2-1 Formula' : '10-3-2-1 睡眠公式'}
      </h4>
      
      {/* Timeline */}
      <div className="flex justify-between items-start relative px-2">
        {/* Connecting Line */}
        <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
        
        {steps.map((step, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs mb-2 bg-white border-2 relative z-10 ${step.forbidden ? 'border-klint-orange text-gray-400' : 'border-klint-blue bg-klint-blue text-white'}`}>
               {step.forbidden && <div className="absolute w-full h-0.5 bg-klint-orange rotate-45"></div>}
               <span>{step.icon}</span>
            </div>
            <span className="font-mono text-[10px] font-bold text-brandt-dark mb-1">{step.hours}</span>
            <span className="text-[10px] text-gray-500 text-center w-16 leading-tight">{step.label}</span>
          </div>
        ))}
      </div>

      {/* Environment Tips */}
      <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200/50">
         <div className="flex items-center gap-3 bg-white p-3 rounded shadow-sm">
            <div className="text-xl">🌡️</div>
            <div>
               <div className="text-[10px] uppercase font-bold text-gray-400">{isEn ? 'Temperature' : '温度'}</div>
               <div className="text-sm font-bold text-brandt-dark">18°C / 65°F</div>
            </div>
         </div>
         <div className="flex items-center gap-3 bg-brandt-dark p-3 rounded shadow-sm">
            <div className="text-xl">🌑</div>
            <div>
               <div className="text-[10px] uppercase font-bold text-gray-500">{isEn ? 'Light' : '光线'}</div>
               <div className="text-sm font-bold text-white">{isEn ? 'Pitch Black' : '全黑'}</div>
            </div>
         </div>
      </div>
    </div>
  );
};

export const ContentCard: React.FC<ContentCardProps> = ({ data, language }) => {
  const [expanded, setExpanded] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);

  const labels = {
    guidelines: language === 'en' ? 'General Guidelines' : '核心指南',
    keyDetails: language === 'en' ? 'Key Details' : '关键细节',
    actionable: language === 'en' ? 'Actionable Advice' : '行动建议',
    readMore: language === 'en' ? 'Read More' : '阅读更多',
    less: language === 'en' ? 'Less' : '收起',
    deepDive: language === 'en' ? 'Deep Dive' : '深度科学',
    references: language === 'en' ? 'References' : '参考资料',
    mythLabel: language === 'en' ? 'Popular Opinion' : '流行观点',
    realityLabel: language === 'en' ? 'Female Reality' : '女性事实',
  };

  // Determine decoration style based on color
  // Using pure geometric shapes (Circles, Arcs)
  const renderDecoration = () => {
    const colorClass = data.color.replace('bg-', 'text-');
    return (
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none opacity-20 transition-transform duration-700 group-hover:scale-105">
        {data.color.includes('blue') && (
           <>
             <div className={`absolute -top-10 -right-10 w-40 h-40 border-[20px] ${data.color} rounded-full opacity-30`}></div>
             <div className={`absolute top-10 right-20 w-10 h-10 ${data.color} rounded-full`}></div>
           </>
        )}
        {data.color.includes('orange') && (
           <div className={`absolute top-0 right-0 w-32 h-32 border-l-[30px] border-b-[30px] border-transparent ${colorClass.replace('text-', 'border-l-')} opacity-40 rounded-bl-full`}></div>
        )}
        {data.color.includes('pink') && (
           <div className="absolute top-4 right-4 flex gap-2">
             <div className={`w-4 h-16 ${data.color} rounded-full opacity-60`}></div>
             <div className={`w-4 h-12 ${data.color} rounded-full opacity-40`}></div>
             <div className={`w-4 h-8 ${data.color} rounded-full opacity-20`}></div>
           </div>
        )}
        {data.color.includes('yellow') && (
           <div className={`absolute -top-10 -right-10 w-48 h-48 border border-dashed border-gray-400 rounded-full animate-spin-slow`}></div>
        )}
        {data.color.includes('lilac') && (
           <div className={`absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-transparent to-klint-lilac`}></div>
        )}
        {data.color.includes('steel') && (
           <div className="absolute top-6 right-6 w-12 h-12 border-2 border-brandt-steel rotate-45"></div>
        )}
      </div>
    );
  };

  return (
    <div className={`relative transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${expanded ? 'col-span-1 md:col-span-2 row-span-2' : ''}`}>
      
      {/* Main Card */}
      <div className={`
        relative bg-white p-8 h-full flex flex-col justify-between overflow-hidden
        border border-gray-100 hover:border-gray-300 hover:shadow-hover transition-all duration-300 ease-out
        hover:-translate-y-1
        group
      `}>
        {renderDecoration()}
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-3 h-3 rounded-full ${data.color} transition-transform group-hover:scale-125 duration-300`}></div>
            <span className="text-xs font-bold tracking-widest uppercase text-gray-400">
              {data.category}
            </span>
          </div>
          
          <h3 className="text-2xl font-serif text-brandt-dark mb-4 leading-tight group-hover:text-black transition-colors">
            {data.title}
          </h3>

          {/* General Guidelines Box - Always Visible */}
          {data.guidelines && (
            <div className="mb-8 p-6 bg-paper border border-gray-200 relative transition-colors group-hover:bg-paper-dark/50">
               <div className="absolute top-0 left-0 w-1 h-full bg-brandt-dark transition-all duration-300 group-hover:h-full group-hover:w-1.5"></div>
               <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-4">{labels.guidelines}</h4>
               
               <div className="space-y-3">
                 {data.guidelines.map((g, i) => {
                   // Parse for "Title: Description" format
                   const separator = g.includes('：') ? '：' : ':';
                   const parts = g.split(separator);
                   const isStructured = parts.length > 1 && parts[0].length < 60;

                   if (isStructured) {
                     const title = parts[0];
                     const content = parts.slice(1).join(separator).trim();
                     const borderColor = data.color.replace('bg-', 'border-');
                     const textColor = data.color.replace('bg-', 'text-');
                     
                     return (
                        <div key={i} className={`relative pl-4 pr-3 py-3 bg-white/60 rounded-r-sm border-l-2 ${borderColor} hover:bg-white hover:shadow-sm transition-all duration-300 group/item`}>
                          <span className={`block text-xs font-bold uppercase tracking-wider mb-1 ${textColor}`}>
                            {title}
                          </span>
                          <span className="text-sm text-gray-600 font-medium leading-relaxed block group-hover/item:text-brandt-dark transition-colors">
                            {content}
                          </span>
                        </div>
                     );
                   }
                   
                   return (
                     <div key={i} className="text-sm font-medium text-brandt-dark flex items-start gap-3 p-1">
                       <span className="text-xs mt-1 text-gray-400 font-mono flex-shrink-0">{i + 1}.</span>
                       <span className="leading-relaxed">{g}</span>
                     </div>
                   );
                 })}
               </div>
            </div>
          )}
          
          <p className="text-gray-600 mb-8 font-light leading-relaxed">
            {data.summary}
          </p>

          {expanded && (
            <div className="space-y-8 animate-slideUp">
              
              {/* Infographic Insertion */}
              {data.infographic === 'sleep-protocol' && (
                <SleepInfographic language={language} />
              )}

              {/* Myth vs Reality Section - Brandt Inspired Split */}
              {data.myth && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200">
                  <div className="bg-paper p-5 relative overflow-hidden group/myth">
                     <div className="absolute top-0 right-0 w-8 h-8 bg-gray-200 rounded-bl-full transition-transform group-hover/myth:scale-110 origin-top-right"></div>
                     <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">{labels.mythLabel}</h4>
                     <p className="text-sm text-gray-500 font-serif relative z-10">"{data.myth.common}"</p>
                  </div>
                  <div className={`bg-white p-5 relative overflow-hidden border-l-4 ${data.color.replace('bg-', 'border-')}`}>
                     <h4 className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${data.color.replace('bg-', 'text-')}`}>{labels.realityLabel}</h4>
                     <p className="text-sm text-brandt-dark font-medium leading-relaxed relative z-10">{data.myth.reality}</p>
                  </div>
                </div>
              )}

              {/* Basic Details */}
              {!showDeepDive && (
                <div className="animate-fadeIn">
                  <div className="space-y-4 mb-8">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-2">{labels.keyDetails}</h4>
                    <ul className="space-y-3">
                      {data.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-4 text-gray-700 text-sm font-light">
                          <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${data.color}`}></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className={`p-6 bg-paper rounded-none border-l-2 ${data.color.replace('bg-', 'border-')}`}>
                    <h4 className="font-bold text-sm text-brandt-dark mb-2">{labels.actionable}</h4>
                    <p className="text-sm text-gray-600 font-serif">"{data.actionable}"</p>
                  </div>
                </div>
              )}

              {/* Deep Dive Content */}
              {showDeepDive && (
                <div className="space-y-6 bg-paper-dark p-6 rounded-sm animate-fadeIn relative overflow-hidden border-t-2 border-brandt-dark">
                   {/* Abstract diagram background */}
                   <div className="absolute top-0 right-0 w-32 h-32 border border-gray-300 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 animate-spin-slow"></div>
                   <div className="absolute top-0 right-0 w-24 h-24 border border-gray-300 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20 animate-spin-slow" style={{animationDirection: 'reverse'}}></div>

                   <div className="flex items-center gap-3 mb-2 relative z-10">
                     <span className="text-lg">🔬</span>
                     <h4 className="font-bold text-brandt-dark">{labels.deepDive}</h4>
                   </div>
                   <p className="text-sm leading-relaxed text-gray-700 font-light relative z-10 text-justify">
                     {data.deepDive}
                   </p>
                   
                   <div className="pt-6 mt-4 border-t border-gray-200 relative z-10">
                     <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">{labels.references}</h5>
                     <ul className="space-y-2">
                       {data.references.map((ref, idx) => {
                         // Parse URL
                         const urlMatch = ref.match(/(https?:\/\/[^\s]+)/g);
                         const url = urlMatch ? urlMatch[0] : null;
                         const displayText = ref.replace(/\(https?:\/\/[^\s]+\)/, '').trim();

                         return (
                           <li key={idx} className="text-[10px] text-gray-500 font-mono flex items-center gap-2">
                             <span className="w-px h-2 bg-gray-400"></span>
                             {url ? (
                               <a 
                                 href={url} 
                                 target="_blank" 
                                 rel="noopener noreferrer" 
                                 className="hover:text-brandt-dark hover:underline transition-colors"
                               >
                                 {displayText || url} ↗
                               </a>
                             ) : (
                               <span>{ref}</span>
                             )}
                           </li>
                         );
                       })}
                     </ul>
                   </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between relative z-10">
          <button 
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brandt-dark hover:gap-4 transition-all active:scale-95"
          >
            {expanded ? labels.less : labels.readMore}
            <span className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}>↓</span>
          </button>
          
          {expanded && (
            <button
              onClick={() => setShowDeepDive(!showDeepDive)}
              className={`
                px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-full border transition-all active:scale-95
                ${showDeepDive ? 'bg-brandt-dark text-white border-brandt-dark shadow-md' : 'bg-white text-brandt-dark border-gray-200 hover:border-brandt-dark hover:bg-gray-50'}
              `}
            >
              {showDeepDive ? 'View Summary' : labels.deepDive}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
