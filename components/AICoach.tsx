
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Language, UserProfile } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface AICoachProps {
  language: Language;
  profile?: UserProfile;
}

export const AICoach: React.FC<AICoachProps> = ({ language, profile }) => {
  const translateProfileValue = (val: string) => {
     if (language === 'en') return val;
     
     const dict: Record<string, string> = {
        'beginner': '初学者',
        'intermediate': '进阶者',
        'advanced': '高阶者',
        'menstruation': '月经期',
        'follicular': '卵泡期',
        'ovulation': '排卵期',
        'luteal': '黄体期',
        'unknown': '未知阶段',
        'under40': '<40岁',
        'over40': '40岁+',
        'health': '整体健康',
        'strength': '力量',
        'composition': '体成分',
        'endurance': '耐力',
        'flexibility': '柔韧性',
     };
     return dict[val] || val;
  };

  const getGoalsString = () => {
    if (!profile || !profile.goals) return '';
    return profile.goals.map(g => translateProfileValue(g)).join(language === 'en' ? ' and ' : ' 和 ');
  };

  const initialMsg = language === 'en' 
    ? (profile 
        ? `Hi there! I'm so glad you're here. We're going to work together to reach your goals: ${getGoalsString()}. Given that you're in the ${profile.currentPhase} phase, how is your energy level feeling today?`
        : "Hello! I'm your FemmePhysio coach. I'm here to support you on this journey. How can I help adapt this protocol to your needs today?")
    : (profile
        ? `你好！很高兴能在这里见到你。我们将一起努力实现你的目标：${getGoalsString()}。考虑到你现在处于${translateProfileValue(profile.currentPhase)}，你今天的精力感觉如何？`
        : "您好！我是您的FemmePhysio教练，我会一直在这里支持你。今天我该如何帮助您调整方案？");

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: initialMsg }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset chat when language changes
  useEffect(() => {
    setMessages([{ role: 'model', text: initialMsg }]);
  }, [language, profile]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await sendMessageToGemini(messages.concat(userMsg), input, language, profile);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: language === 'en' ? "I'm having trouble connecting right now, but I'm still here for you. Please try again." : "我现在连接有点问题，但我仍在这里支持你。请重试。" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-white border border-gray-200 shadow-soft overflow-hidden relative transition-all duration-500 hover:shadow-hover">
      {/* Header */}
      <div className="bg-paper p-4 flex items-center justify-between border-b border-gray-100">
        <h3 className="text-brandt-dark font-bold text-sm tracking-widest uppercase flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-klint-orange animate-pulse"></span>
          FemmePhysio Coach
        </h3>
        <span className="text-[10px] text-gray-400 font-mono">POWERED BY GEMINI</span>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slideUp`}
          >
            <div 
              className={`
                max-w-[80%] p-5 text-sm leading-relaxed
                ${msg.role === 'user' 
                  ? 'bg-brandt-dark text-white rounded-none shadow-md' 
                  : 'bg-paper text-brandt-dark border border-gray-100 rounded-none'}
              `}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-paper border border-gray-100 p-4 flex gap-2">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={language === 'en' ? "Ask me anything... I'm here to help." : "有些什么想问的...？我就在这里。"}
            className="flex-1 bg-paper border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brandt-dark transition-colors font-light"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-brandt-dark text-white px-6 py-3 hover:bg-black disabled:opacity-50 transition-all uppercase text-xs font-bold tracking-widest active:scale-95"
          >
            {language === 'en' ? 'SEND' : '发送'}
          </button>
        </div>
      </div>
    </div>
  );
};
