
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, Language, FitnessGoal } from '../types';
import { getTemplates } from '../data';
import { AICoach } from './AICoach';
import { generatePersonalizedInsight } from '../services/geminiService';
import { marked } from 'marked';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

interface AdviceSectionProps {
  language: Language;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

const ProgressBar: React.FC<{ step: number; total: number }> = ({ step, total }) => {
  const progress = (step / total) * 100;
  return (
    <div className="w-full bg-gray-100 h-1.5 mb-8 rounded-full overflow-hidden">
      <div 
        className="h-full bg-brandt-dark transition-all duration-500 ease-out" 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export const AdviceSection: React.FC<AdviceSectionProps> = ({ language, profile, setProfile }) => {
  const [step, setStep] = useState<'physio' | 'metrics' | 'lifestyle' | 'results'>('physio');
  const [loading, setLoading] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<{ en: string; zh: string } | null>(null);
  const [resultLanguage, setResultLanguage] = useState<Language>(language);
  const [copied, setCopied] = useState(false);
  const blueprintRef = useRef<HTMLDivElement>(null);
  
  // Local state for custom cuisine input toggle
  const [showOtherCuisine, setShowOtherCuisine] = useState(!!profile.otherCuisine);
  
  // Sync result language with app language initially, but allow toggle
  useEffect(() => {
    setResultLanguage(language);
  }, [language]);
  
  const templates = getTemplates(language);
  const selectedTemplate = profile.ageRange === 'under40' 
    ? templates.find(t => t.id === 'young-muscle') 
    : templates.find(t => t.id === 'older-strength');

  const cuisines = [
    { id: 'italian', en: 'Italian', zh: '意大利餐' },
    { id: 'japanese', en: 'Japanese', zh: '日本料理' },
    { id: 'chinese', en: 'Chinese', zh: '中餐' },
    { id: 'mexican', en: 'Mexican', zh: '墨西哥餐' },
    { id: 'mediterranean', en: 'Mediterranean', zh: '地中海' },
    { id: 'indian', en: 'Indian', zh: '印度菜' },
    { id: 'american', en: 'American', zh: '美式' },
    { id: 'french', en: 'French', zh: '法餐' }
  ];

  // Translation Helper
  const tOption = (key: string) => {
    const dict: Record<string, { en: string, zh: string }> = {
      // Age
      'under40': { en: '< 40', zh: '< 40岁' },
      'over40': { en: '40+', zh: '40岁+' },
      
      // Cycle
      'regular': { en: 'Regular Cycle', zh: '规律周期' },
      'irregular': { en: 'Irregular', zh: '不规律' },
      'pcos': { en: 'PCOS', zh: '多囊综合征' },
      'menopause': { en: 'Menopause', zh: '更年期' },
      'pregnancy': { en: 'Pregnancy', zh: '孕期' },
      
      // Phase
      'menstruation': { en: 'Menstruation', zh: '月经期' },
      'follicular': { en: 'Follicular', zh: '卵泡期' },
      'ovulation': { en: 'Ovulation', zh: '排卵期' },
      'luteal': { en: 'Luteal', zh: '黄体期' },
      
      // Goal
      'health': { en: 'Health', zh: '整体健康' },
      'strength': { en: 'Strength', zh: '力量' },
      'composition': { en: 'Composition', zh: '体成分' },
      'endurance': { en: 'Endurance', zh: '耐力' },
      'flexibility': { en: 'Flexibility', zh: '柔韧性' },
      
      // Level
      'beginner': { en: 'Beginner', zh: '初学者' },
      'intermediate': { en: 'Intermediate', zh: '进阶者' },
      'advanced': { en: 'Advanced', zh: '高阶者' },
      
      // Diet
      'omnivore': { en: 'Omnivore', zh: '杂食' },
      'vegetarian': { en: 'Vegetarian', zh: '素食 (含蛋奶)' },
      'vegan': { en: 'Vegan', zh: '纯素食' },
    };
    return dict[key]?.[language === 'en' ? 'en' : 'zh'] || key;
  };

  const text = {
    // Headers
    step1Title: language === 'en' ? 'Step 1: Physiology' : '第一步：生理状况',
    step2Title: language === 'en' ? 'Step 2: Body Metrics' : '第二步：身体数据',
    step3Title: language === 'en' ? 'Step 3: Lifestyle' : '第三步：生活方式',
    resultsTitle: language === 'en' ? 'Your Custom Protocol' : '您的专属方案',
    
    // Labels
    ageLabel: language === 'en' ? 'Age Range' : '年龄范围',
    cycleLabel: language === 'en' ? 'Cycle Status' : '周期状态',
    phaseLabel: language === 'en' ? 'Current Phase' : '当前阶段',
    goalLabel: language === 'en' ? 'Fitness Goals (Select Multiple)' : '健身目标 (多选)',
    levelLabel: language === 'en' ? 'Fitness Level' : '健身水平',
    dietLabel: language === 'en' ? 'Dietary Preference' : '饮食偏好',
    cuisineLabel: language === 'en' ? 'Favorite Cuisines' : '喜欢的菜系',
    cuisineOther: language === 'en' ? 'Other / Custom' : '其他 / 自定义',
    heightLabel: language === 'en' ? 'Height' : '身高',
    weightLabel: language === 'en' ? 'Weight' : '体重',
    bodyFatLabel: language === 'en' ? 'Body Fat %' : '体脂率 %',

    // Helpers
    heightHelper: language === 'en' ? 'Used to estimate caloric baseline.' : '用于估算基础热量消耗。',
    weightHelper: language === 'en' ? 'Crucial for calculating protein intake (2.2g/kg).' : '计算每日蛋白质目标的关键 (2.2克/公斤)。',
    bodyFatHelper: language === 'en' ? 'Optional, but highly recommended. It allows us to calculate "Lean Body Mass" for more precise protein/calorie targets, as fat tissue is metabolically different from muscle.' : '选填，但强烈推荐。它允许我们计算“瘦体重”，从而制定更精确的蛋白质/热量目标，因为脂肪组织的代谢与肌肉完全不同。',
    cuisineHelper: language === 'en' ? 'Enter any specific cuisine.' : '输入任何特定菜系。',
    
    // Buttons
    next: language === 'en' ? 'Next Step' : '下一步',
    back: language === 'en' ? 'Back' : '返回',
    generate: language === 'en' ? 'Generate Protocol' : '生成方案',
    reset: language === 'en' ? 'Reset' : '重置',
    copy: language === 'en' ? 'Copy Text' : '复制文本',
    copied: language === 'en' ? 'Copied!' : '已复制!',
    download: language === 'en' ? 'Download PDF' : '下载 PDF',
    
    // Results
    basePlan: language === 'en' ? 'Scientific Baseline' : '科学基准',
    aiInsight: language === 'en' ? 'Personalized Blueprint' : 'AI 个性化蓝图',
    loading: language === 'en' ? 'Calculating Plan...' : '正在计算方案...',
    coachTitle: language === 'en' ? 'Context-Aware Coach' : '情境感知教练',
    
    trainingFocus: language === 'en' ? 'Training Focus' : '训练重点',
    nutritionFocus: language === 'en' ? 'Nutrition Focus' : '营养重点',
  };

  const handleGenerate = async () => {
    setLoading(true);
    setStep('results');
    const insight = await generatePersonalizedInsight(profile);
    setAiAdvice(insight);
    setLoading(false);
  };

  const handleCopy = async () => {
    if (!aiAdvice) return;
    const content = aiAdvice[resultLanguage];
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownloadPDF = async () => {
    if (!blueprintRef.current) return;
    
    // Use html2canvas to capture the exact rendered element, preserving Chinese fonts and layout
    try {
      const canvas = await html2canvas(blueprintRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        backgroundColor: '#1A1A1A' // Match the bg color
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // A4 Size
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 10;
      const contentWidth = pageWidth - (margin * 2);

      const imgProps = pdf.getImageProperties(imgData);
      
      // Calculate height maintaining aspect ratio based on available content width
      const pdfHeight = (imgProps.height * contentWidth) / imgProps.width;
      
      // Add Title
      pdf.setFontSize(18);
      pdf.text("FemmePhysio Personalized Blueprint", margin, 15);
      
      // Add Image with margins
      // If image height exceeds page, we might need multiple pages, 
      // but for this snippet we assume it fits or scales. 
      // Since it's a blueprint, we'll just place it.
      
      pdf.addImage(imgData, 'PNG', margin, 25, contentWidth, pdfHeight);
      
      pdf.save('FemmePhysio_Blueprint.pdf');
    } catch (err) {
      console.error("PDF Generation failed:", err);
    }
  };

  const toggleGoal = (goal: FitnessGoal) => {
    if (profile.goals.includes(goal)) {
      setProfile({ ...profile, goals: profile.goals.filter(g => g !== goal) });
    } else {
      setProfile({ ...profile, goals: [...profile.goals, goal] });
    }
  };

  const renderMarkdown = (content: string) => {
    try {
      return { __html: marked.parse(content) as string };
    } catch (e) {
      return { __html: content };
    }
  };

  const getCurrentStepIndex = () => {
    switch (step) {
      case 'physio': return 1;
      case 'metrics': return 2;
      case 'lifestyle': return 3;
      case 'results': return 4;
      default: return 1;
    }
  };

  // --- WIZARD STEP 1: PHYSIOLOGY ---
  if (step === 'physio') {
    return (
      <div key="step1" className="max-w-3xl mx-auto bg-white border border-gray-200 shadow-soft p-12 relative overflow-hidden animate-slideUp">
        <ProgressBar step={1} total={3} />
        <div className="absolute top-0 left-0 w-2 h-full bg-klint-blue"></div>
        <div className="absolute top-8 right-8 text-6xl text-gray-100 font-serif font-bold pointer-events-none">01</div>
        
        <h2 className="text-3xl font-serif text-brandt-dark mb-8">{text.step1Title}</h2>
        
        <div className="space-y-8">
          {/* Age Selection */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.ageLabel}</label>
            <div className="flex gap-4">
               {['under40', 'over40'].map((opt) => (
                 <button 
                   key={opt}
                   onClick={() => setProfile({...profile, ageRange: opt as any})}
                   className={`flex-1 py-4 border text-sm font-bold uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 duration-300 ${profile.ageRange === opt ? 'bg-brandt-dark text-white border-brandt-dark shadow-md' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}
                 >
                   {tOption(opt)}
                 </button>
               ))}
            </div>
          </div>

          {/* Cycle Status */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.cycleLabel}</label>
            <div className="relative">
              <select 
                value={profile.cycleStatus}
                onChange={(e) => setProfile({...profile, cycleStatus: e.target.value as any})}
                className="w-full p-4 bg-paper border border-gray-200 text-brandt-dark focus:outline-none focus:border-klint-blue rounded-none appearance-none cursor-pointer transition-colors hover:bg-paper-dark"
              >
                {['regular', 'irregular', 'pcos', 'menopause', 'pregnancy'].map(opt => (
                  <option key={opt} value={opt}>{tOption(opt)}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
            </div>
          </div>

          {/* Current Phase (Conditional) */}
          {(profile.cycleStatus === 'regular' || profile.cycleStatus === 'irregular' || profile.cycleStatus === 'pcos') && (
            <div className="animate-fadeIn">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.phaseLabel}</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {['menstruation', 'follicular', 'ovulation', 'luteal'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProfile({...profile, currentPhase: p as any})}
                    className={`py-3 border text-xs font-medium transition-all active:scale-95 duration-300 ${profile.currentPhase === p ? 'bg-klint-blue text-white border-klint-blue shadow-sm scale-105' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}
                  >
                    {tOption(p)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 flex justify-end">
            <button 
              onClick={() => setStep('metrics')}
              className="px-8 py-3 bg-brandt-dark text-white font-bold uppercase tracking-widest hover:bg-black transition-all active:scale-95 hover:shadow-lg"
            >
              {text.next} →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- WIZARD STEP 2: METRICS ---
  if (step === 'metrics') {
    return (
      <div key="step2" className="max-w-3xl mx-auto bg-white border border-gray-200 shadow-soft p-12 relative overflow-hidden animate-slideUp">
        <ProgressBar step={2} total={3} />
        <div className="absolute top-0 left-0 w-2 h-full bg-klint-lilac"></div>
        <div className="absolute top-8 right-8 text-6xl text-gray-100 font-serif font-bold pointer-events-none">02</div>
        
        <h2 className="text-3xl font-serif text-brandt-dark mb-8">{text.step2Title}</h2>
        
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Height */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.heightLabel}</label>
              <div className="relative group">
                <input
                  type="number"
                  value={profile.height ?? ''}
                  onChange={(e) => setProfile({...profile, height: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                  className="w-full p-4 bg-paper border border-gray-200 text-brandt-dark focus:outline-none focus:border-klint-lilac transition-colors focus:bg-white pr-12 font-mono"
                  placeholder="165"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs pointer-events-none">cm</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-mono tracking-wide">{text.heightHelper}</p>
            </div>

            {/* Weight */}
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.weightLabel}</label>
              <div className="relative group">
                <input
                  type="number"
                  value={profile.weight ?? ''}
                  onChange={(e) => setProfile({...profile, weight: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                  className="w-full p-4 bg-paper border border-gray-200 text-brandt-dark focus:outline-none focus:border-klint-lilac transition-colors focus:bg-white pr-12 font-mono"
                  placeholder="60"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs pointer-events-none">kg</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-mono tracking-wide">{text.weightHelper}</p>
            </div>
          </div>

          {/* Body Fat (Optional) */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              {text.bodyFatLabel} <span className="text-gray-300 font-light lowercase">({language === 'en' ? 'optional' : '选填'})</span>
            </label>
            <div className="relative group">
              <input
                type="number"
                placeholder="e.g. 24"
                value={profile.bodyFat ?? ''}
                onChange={(e) => setProfile({...profile, bodyFat: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                className="w-full p-4 bg-paper border border-gray-200 text-brandt-dark focus:outline-none focus:border-klint-lilac transition-colors focus:bg-white pr-12 font-mono"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs pointer-events-none">%</span>
            </div>
            {/* UPDATED: Detailed explanation about importance */}
            <p className="text-[10px] text-gray-400 mt-2 font-mono tracking-wide leading-relaxed">{text.bodyFatHelper}</p>
          </div>

          <div className="pt-6 flex justify-between items-center border-t border-gray-100 mt-8">
            <button 
              onClick={() => setStep('physio')}
              className="text-gray-400 hover:text-brandt-dark font-medium text-sm transition-colors hover:underline"
            >
              ← {text.back}
            </button>
            <button 
              onClick={() => setStep('lifestyle')}
              className="px-8 py-3 bg-brandt-dark text-white font-bold uppercase tracking-widest hover:bg-black transition-all active:scale-95 hover:shadow-lg"
            >
              {text.next} →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- WIZARD STEP 3: LIFESTYLE ---
  if (step === 'lifestyle') {
    return (
      <div key="step3" className="max-w-3xl mx-auto bg-white border border-gray-200 shadow-soft p-12 relative overflow-hidden animate-slideUp">
        <ProgressBar step={3} total={3} />
        <div className="absolute top-0 left-0 w-2 h-full bg-klint-orange"></div>
        <div className="absolute top-8 right-8 text-6xl text-gray-100 font-serif font-bold pointer-events-none">03</div>
        
        <h2 className="text-3xl font-serif text-brandt-dark mb-8">{text.step3Title}</h2>
        
        <div className="space-y-8">
           {/* Goal */}
           <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.goalLabel}</label>
            <div className="flex flex-wrap gap-4">
               {['health', 'strength', 'composition', 'endurance', 'flexibility'].map((g) => (
                 <button 
                   key={g}
                   onClick={() => toggleGoal(g as FitnessGoal)}
                   className={`
                     flex-1 min-w-[120px] p-4 border text-left transition-all duration-300 hover:scale-[1.02] active:scale-95 
                     ${profile.goals.includes(g as FitnessGoal) 
                        ? 'border-klint-orange bg-paper-dark shadow-sm' 
                        : 'border-gray-200 bg-white hover:border-gray-300'}
                   `}
                 >
                   <div className={`w-3 h-3 rounded-full mb-2 transition-colors ${profile.goals.includes(g as FitnessGoal) ? 'bg-klint-orange' : 'bg-gray-300'}`}></div>
                   <span className="text-sm font-medium uppercase tracking-wide">{tOption(g)}</span>
                 </button>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Fitness Level */}
            <div>
               <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.levelLabel}</label>
               <div className="relative">
                 <select 
                   value={profile.fitnessLevel}
                   onChange={(e) => setProfile({...profile, fitnessLevel: e.target.value as any})}
                   className="w-full p-3 bg-paper border border-gray-200 text-brandt-dark focus:outline-none appearance-none cursor-pointer hover:bg-paper-dark transition-colors"
                 >
                   {['beginner', 'intermediate', 'advanced'].map(opt => (
                     <option key={opt} value={opt}>{tOption(opt)}</option>
                   ))}
                 </select>
                 <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
               </div>
            </div>

            {/* Diet */}
            <div>
               <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{text.dietLabel}</label>
               <div className="relative">
                 <select 
                   value={profile.diet}
                   onChange={(e) => setProfile({...profile, diet: e.target.value as any})}
                   className="w-full p-3 bg-paper border border-gray-200 text-brandt-dark focus:outline-none appearance-none cursor-pointer hover:bg-paper-dark transition-colors"
                 >
                   {['omnivore', 'vegetarian', 'vegan'].map(opt => (
                     <option key={opt} value={opt}>{tOption(opt)}</option>
                   ))}
                 </select>
                 <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
               </div>
            </div>
          </div>

          {/* Cuisines */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
              {text.cuisineLabel}
            </label>
            <div className="flex flex-wrap gap-3">
              {cuisines.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    const newCuisines = profile.cuisine.includes(c.id)
                      ? profile.cuisine.filter(x => x !== c.id)
                      : [...profile.cuisine, c.id];
                    setProfile({...profile, cuisine: newCuisines});
                  }}
                  className={`
                    px-4 py-2 border text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95
                    ${profile.cuisine.includes(c.id) 
                      ? 'bg-brandt-dark text-white border-brandt-dark shadow-sm' 
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:scale-105'}
                  `}
                >
                  {language === 'en' ? c.en : c.zh}
                </button>
              ))}
              {/* Other/Custom Cuisine Toggle */}
               <button
                  onClick={() => setShowOtherCuisine(!showOtherCuisine)}
                  className={`
                    px-4 py-2 border text-xs font-bold uppercase tracking-widest transition-all duration-300 active:scale-95
                    ${showOtherCuisine || profile.otherCuisine
                      ? 'bg-klint-orange text-white border-klint-orange shadow-sm' 
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:scale-105'}
                  `}
                >
                  {text.cuisineOther}
                </button>
            </div>
            
            {/* Custom Cuisine Input */}
            {(showOtherCuisine || profile.otherCuisine) && (
              <div className="mt-4 animate-slideUp">
                 <input 
                   type="text"
                   value={profile.otherCuisine || ''}
                   onChange={(e) => setProfile({...profile, otherCuisine: e.target.value})}
                   placeholder={text.cuisineHelper}
                   className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-orange transition-colors"
                 />
              </div>
            )}
          </div>

          <div className="pt-6 flex justify-between items-center border-t border-gray-100 mt-8">
            <button 
              onClick={() => setStep('metrics')}
              className="text-gray-400 hover:text-brandt-dark font-medium text-sm transition-colors hover:underline"
            >
              ← {text.back}
            </button>
            <button 
              onClick={handleGenerate}
              className="px-8 py-3 bg-klint-orange text-white font-bold uppercase tracking-widest hover:bg-orange-400 transition-all active:scale-95 shadow-lg hover:shadow-xl"
            >
              {text.generate}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- WIZARD RESULT ---
  return (
    <div key="results" className="space-y-12 animate-fadeIn">
      
      {/* 1. Header & Reset */}
      <div className="flex justify-between items-end border-b border-gray-200 pb-6 animate-slideUp">
        <div>
           <span className="text-klint-orange font-bold text-xs uppercase tracking-widest mb-2 block">{text.resultsTitle}</span>
           <h2 className="text-4xl font-serif text-brandt-dark">
             {profile.fitnessLevel === 'advanced' && language === 'en' ? 'Elite ' : ''}
             {profile.fitnessLevel === 'advanced' && language === 'zh' ? '精英版 ' : ''}
             {selectedTemplate?.title}
           </h2>
        </div>
        <button 
          onClick={() => setStep('physio')}
          className="text-xs font-bold underline text-gray-400 hover:text-brandt-dark transition-colors"
        >
          {text.reset}
        </button>
      </div>

      {/* 2. Split View: AI Insights (Primary) vs Scientific Baseline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: AI Personalized Insights (Expanded to 2 cols) */}
        <div className="lg:col-span-2 animate-slideUp" style={{animationDelay: '0.1s'}}>
          {/* Blueprint Card Wrapper for capture */}
          <div ref={blueprintRef} className="bg-brandt-dark text-white p-8 h-full relative overflow-hidden shadow-lg flex flex-col transition-all duration-500 hover:shadow-hover min-h-[500px]">
             {/* Decorative background elements */}
             <div className="absolute top-0 right-0 w-64 h-64 border-[30px] border-white/5 rounded-full -translate-y-1/2 translate-x-1/2 animate-spin-slow"></div>
             <div className="absolute bottom-0 left-0 w-48 h-48 bg-klint-blue rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
             
             <div className="flex items-center justify-between mb-8 relative z-10 border-b border-white/10 pb-4">
               <div className="flex items-center gap-2">
                 <span className="animate-pulse text-klint-yellow">★</span>
                 <h3 className="font-bold text-sm uppercase tracking-widest text-white/70">{text.aiInsight}</h3>
               </div>
               
               {/* Language Toggle for Blueprint */}
               {!loading && aiAdvice && (
                 <div className="flex bg-white/10 rounded overflow-hidden">
                    <button 
                      onClick={() => setResultLanguage('en')}
                      className={`px-3 py-1 text-[10px] font-bold transition-colors ${resultLanguage === 'en' ? 'bg-white text-brandt-dark' : 'text-white/50 hover:text-white'}`}
                    >
                      EN
                    </button>
                    <button 
                      onClick={() => setResultLanguage('zh')}
                      className={`px-3 py-1 text-[10px] font-bold transition-colors ${resultLanguage === 'zh' ? 'bg-white text-brandt-dark' : 'text-white/50 hover:text-white'}`}
                    >
                      中文
                    </button>
                 </div>
               )}
             </div>

             {loading ? (
               <div className="flex flex-col items-center justify-center h-full space-y-6 flex-1">
                 <div className="relative">
                   <div className="w-12 h-12 border-2 border-white/10 rounded-full"></div>
                   <div className="absolute top-0 left-0 w-12 h-12 border-2 border-transparent border-t-klint-yellow rounded-full animate-spin"></div>
                 </div>
                 <p className="text-xs font-mono text-white/40 tracking-[0.2em] uppercase animate-pulse">{text.loading}</p>
               </div>
             ) : (
               <div className="flex-1 animate-fadeIn overflow-y-auto pr-2 custom-scrollbar relative z-10">
                 {/* Prose Container for Markdown */}
                 {aiAdvice && (
                   <div 
                     className="
                       prose prose-invert max-w-none 
                       text-gray-300 font-light leading-relaxed
                       
                       prose-headings:font-serif prose-headings:text-white
                       prose-h1:text-3xl prose-h1:leading-tight prose-h1:font-medium prose-h1:mb-8
                       
                       prose-h3:font-sans prose-h3:text-[11px] prose-h3:font-bold prose-h3:uppercase prose-h3:tracking-[0.2em] prose-h3:text-klint-yellow prose-h3:mt-10 prose-h3:mb-4
                       
                       prose-p:text-sm md:prose-p:text-base prose-p:leading-7 prose-p:my-4
                       
                       prose-strong:text-klint-pink prose-strong:font-semibold
                       prose-em:text-klint-blue prose-em:not-italic
                       
                       prose-ul:my-6 prose-ul:list-none prose-ul:pl-0
                       prose-li:relative prose-li:pl-4 prose-li:my-2
                       prose-li:before:content-[''] prose-li:before:absolute prose-li:before:left-0 prose-li:before:top-[0.6em] prose-li:before:w-1 prose-li:before:h-1 prose-li:before:bg-gray-500 prose-li:before:rounded-full
                     "
                     dangerouslySetInnerHTML={renderMarkdown(aiAdvice[resultLanguage] || "Content unavailable.")}
                   />
                 )}
               </div>
             )}
             
             {!loading && aiAdvice && (
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between animate-slideUp">
                   <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-white/10 rounded text-[10px] uppercase tracking-wider">{tOption(profile.cycleStatus)}</span>
                      <span className="px-2 py-1 bg-white/10 rounded text-[10px] uppercase tracking-wider">{tOption(profile.currentPhase)}</span>
                      <span className="px-2 py-1 bg-white/10 rounded text-[10px] uppercase tracking-wider">{profile.weight}kg</span>
                   </div>
                   
                   {/* Action Buttons */}
                   <div className="flex gap-2">
                      <button 
                        onClick={handleCopy}
                        data-html2canvas-ignore="true"
                        className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest transition-all rounded flex items-center gap-2 active:scale-95"
                      >
                         {copied ? (
                           <>
                             <span className="text-green-400">✓</span> {text.copied}
                           </>
                         ) : (
                           text.copy
                         )}
                      </button>
                      <button 
                        onClick={handleDownloadPDF}
                        data-html2canvas-ignore="true"
                        className="px-4 py-2 bg-klint-blue hover:bg-blue-400 text-white text-[10px] font-bold uppercase tracking-widest transition-all rounded flex items-center gap-2 active:scale-95"
                      >
                         <span>↓</span> {text.download}
                      </button>
                   </div>
                </div>
             )}
          </div>
        </div>

        {/* Right: Scientific Baseline (Static - Compact) */}
        <div className="lg:col-span-1 space-y-8 animate-slideUp" style={{animationDelay: '0.2s'}}>
          <div className="bg-white border border-gray-200 p-8 shadow-sm h-full hover:shadow-hover transition-shadow duration-300">
             <div className="flex items-center gap-2 mb-6">
               <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
               <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500">{text.basePlan}</h3>
             </div>
             
             <p className="text-sm text-gray-600 font-light mb-8">{selectedTemplate?.description}</p>
             
             <div className="space-y-6">
                <div>
                   <h4 className="font-bold text-brandt-dark text-xs uppercase mb-4 border-b border-gray-100 pb-2">{text.trainingFocus}</h4>
                   <ul className="space-y-3">
                     {selectedTemplate?.workoutFocus.map((item, i) => (
                       <li key={i} className="text-xs text-gray-600 flex items-start gap-3">
                         <span className="text-klint-blue">•</span> {item}
                       </li>
                     ))}
                   </ul>
                </div>
                <div>
                   <h4 className="font-bold text-brandt-dark text-xs uppercase mb-4 border-b border-gray-100 pb-2">{text.nutritionFocus}</h4>
                   <ul className="space-y-3">
                     {selectedTemplate?.nutritionFocus.map((item, i) => (
                       <li key={i} className="text-xs text-gray-600 flex items-start gap-3">
                         <span className="text-klint-orange">•</span> {item}
                       </li>
                     ))}
                   </ul>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 3. AI Coach (Context Aware) */}
      <div className="max-w-4xl mx-auto pt-12 border-t border-gray-200 animate-slideUp" style={{animationDelay: '0.3s'}}>
        <div className="text-center mb-8">
           <h3 className="text-2xl font-serif text-brandt-dark mb-2">{text.coachTitle}</h3>
           <p className="text-gray-400 text-sm font-mono">
             {language === 'en' ? 'Ask about specific exercises or meals for your profile.' : '询问适合您档案的具体运动或膳食。'}
           </p>
        </div>
        <AICoach language={language} profile={profile} />
      </div>
    </div>
  );
};
