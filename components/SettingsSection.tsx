
import React from 'react';
import { UserProfile, Language, FitnessGoal } from '../types';

interface SettingsSectionProps {
  language: Language;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ language, profile, setProfile }) => {
  const isEn = language === 'en';

  const tOption = (key: string) => {
    const dict: Record<string, { en: string, zh: string }> = {
      'under40': { en: '< 40 Years', zh: '< 40岁' },
      'over40': { en: '40+ Years', zh: '40岁+' },
      'regular': { en: 'Regular Cycle', zh: '规律周期' },
      'irregular': { en: 'Irregular', zh: '不规律' },
      'pcos': { en: 'PCOS', zh: '多囊综合征' },
      'menopause': { en: 'Menopause', zh: '更年期' },
      'pregnancy': { en: 'Pregnancy', zh: '孕期' },
      'menstruation': { en: 'Menstruation', zh: '月经期' },
      'follicular': { en: 'Follicular', zh: '卵泡期' },
      'ovulation': { en: 'Ovulation', zh: '排卵期' },
      'luteal': { en: 'Luteal', zh: '黄体期' },
      'health': { en: 'Health', zh: '整体健康' },
      'strength': { en: 'Strength', zh: '力量' },
      'composition': { en: 'Composition', zh: '体成分' },
      'endurance': { en: 'Endurance', zh: '耐力' },
      'flexibility': { en: 'Flexibility', zh: '柔韧性' },
      'beginner': { en: 'Beginner', zh: '初学者' },
      'intermediate': { en: 'Intermediate', zh: '进阶者' },
      'advanced': { en: 'Advanced', zh: '高阶者' },
      'omnivore': { en: 'Omnivore', zh: '杂食' },
      'vegetarian': { en: 'Vegetarian', zh: '素食 (含蛋奶)' },
      'vegan': { en: 'Vegan', zh: '纯素食' },
    };
    return dict[key]?.[language === 'en' ? 'en' : 'zh'] || key;
  };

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

  const toggleGoal = (goal: FitnessGoal) => {
    if (profile.goals.includes(goal)) {
      setProfile({ ...profile, goals: profile.goals.filter(g => g !== goal) });
    } else {
      setProfile({ ...profile, goals: [...profile.goals, goal] });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn pb-12">
      <div className="bg-white border border-gray-200 shadow-soft p-8">
        <h2 className="text-3xl font-serif text-brandt-dark mb-2">
          {isEn ? 'Settings & Profile' : '设置与个人档案'}
        </h2>
        <p className="text-gray-500 text-sm">
          {isEn ? 'Update your information to get better recommendations.' : '更新您的信息以获取更精准的建议。'}
        </p>

        {/* Section 1: Physiology */}
        <div className="mt-10 pt-10 border-t border-gray-100">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
            {isEn ? 'Physiology' : '生理状况'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Age Range' : '年龄范围'}</label>
               <div className="flex gap-2">
                 {['under40', 'over40'].map((opt) => (
                   <button 
                     key={opt}
                     onClick={() => setProfile({...profile, ageRange: opt as any})}
                     className={`flex-1 py-2 px-4 border text-xs font-bold uppercase tracking-wide transition-all ${profile.ageRange === opt ? 'bg-brandt-dark text-white border-brandt-dark' : 'bg-white text-gray-500 border-gray-200'}`}
                   >
                     {tOption(opt)}
                   </button>
                 ))}
               </div>
             </div>

             <div>
                <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Cycle Status' : '周期状态'}</label>
                <select 
                  value={profile.cycleStatus}
                  onChange={(e) => setProfile({...profile, cycleStatus: e.target.value as any})}
                  className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-blue"
                >
                  {['regular', 'irregular', 'pcos', 'menopause', 'pregnancy'].map(opt => (
                    <option key={opt} value={opt}>{tOption(opt)}</option>
                  ))}
                </select>
             </div>
          </div>

          {(profile.cycleStatus === 'regular' || profile.cycleStatus === 'irregular' || profile.cycleStatus === 'pcos') && (
            <div className="mt-6">
              <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Current Phase' : '当前阶段'}</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {['menstruation', 'follicular', 'ovulation', 'luteal'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProfile({...profile, currentPhase: p as any})}
                    className={`py-2 border text-xs font-medium transition-all ${profile.currentPhase === p ? 'bg-klint-blue text-white border-klint-blue' : 'bg-white text-gray-500 border-gray-200'}`}
                  >
                    {tOption(p)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Metrics */}
        <div className="mt-10 pt-10 border-t border-gray-100">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
            {isEn ? 'Body Metrics' : '身体数据'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Height (cm)' : '身高 (cm)'}</label>
               <input
                  type="number"
                  value={profile.height ?? ''}
                  onChange={(e) => setProfile({...profile, height: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                  className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-lilac"
                  placeholder="165"
                />
             </div>
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Weight (kg)' : '体重 (kg)'}</label>
               <input
                  type="number"
                  value={profile.weight ?? ''}
                  onChange={(e) => setProfile({...profile, weight: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                  className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-lilac"
                  placeholder="60"
                />
             </div>
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Body Fat %' : '体脂率 %'}</label>
               <input
                type="number"
                placeholder="Optional"
                value={profile.bodyFat ?? ''}
                onChange={(e) => setProfile({...profile, bodyFat: e.target.value === '' ? undefined : parseFloat(e.target.value)})}
                className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-lilac"
              />
             </div>
          </div>
        </div>

        {/* Section 3: Lifestyle */}
        <div className="mt-10 pt-10 border-t border-gray-100">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
            {isEn ? 'Lifestyle & Goals' : '生活方式与目标'}
          </h3>

          <div className="mb-6">
             <label className="block text-sm font-bold text-brandt-dark mb-3">
               {isEn ? 'Fitness Goals (Select Multiple)' : '健身目标 (多选)'}
             </label>
             <div className="flex flex-wrap gap-3">
               {['health', 'strength', 'composition', 'endurance', 'flexibility'].map((g) => (
                 <button 
                   key={g}
                   onClick={() => toggleGoal(g as FitnessGoal)}
                   className={`
                     px-4 py-2 border text-xs font-bold uppercase tracking-widest transition-all duration-300
                     ${profile.goals.includes(g as FitnessGoal) 
                       ? 'bg-klint-orange text-white border-klint-orange shadow-sm' 
                       : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}
                   `}
                 >
                   {tOption(g)} {profile.goals.includes(g as FitnessGoal) && '✓'}
                 </button>
               ))}
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Fitness Level' : '健身水平'}</label>
               <select 
                 value={profile.fitnessLevel}
                 onChange={(e) => setProfile({...profile, fitnessLevel: e.target.value as any})}
                 className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-orange"
               >
                 {['beginner', 'intermediate', 'advanced'].map(opt => (
                   <option key={opt} value={opt}>{tOption(opt)}</option>
                 ))}
               </select>
             </div>
             <div>
               <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Diet' : '饮食'}</label>
               <select 
                   value={profile.diet}
                   onChange={(e) => setProfile({...profile, diet: e.target.value as any})}
                   className="w-full p-3 bg-paper border border-gray-200 text-sm focus:outline-none focus:border-klint-orange"
                 >
                   {['omnivore', 'vegetarian', 'vegan'].map(opt => (
                     <option key={opt} value={opt}>{tOption(opt)}</option>
                   ))}
                 </select>
             </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-brandt-dark mb-3">{isEn ? 'Preferred Cuisines' : '喜欢的菜系'}</label>
            <div className="flex flex-wrap gap-2">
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
                    px-3 py-1.5 border text-xs font-bold uppercase tracking-wider transition-all
                    ${profile.cuisine.includes(c.id) 
                      ? 'bg-brandt-dark text-white border-brandt-dark' 
                      : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}
                  `}
                >
                  {isEn ? c.en : c.zh}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
