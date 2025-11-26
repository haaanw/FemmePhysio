import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Language } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface AICoachProps {
  language: Language;
}

export const AICoach: React.FC<AICoachProps> = ({ language }) => {
  const initialMsg = language === 'en' 
    ? "Hello! I'm your FemmePhysio coach. How can I help adapt this protocol to your needs?"
    : "您好！我是您的FemmePhysio教练。我该如何帮助您调整此方案以适应您的需求？";

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: initialMsg }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset chat when language changes
  useEffect(() => {
    setMessages([{ role: 'model', text: initialMsg }]);
  }, [language]);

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
      const responseText = await sendMessageToGemini(messages.concat(userMsg), input, language);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: language === 'en' ? "I'm having trouble connecting right now." : "我现在无法连接，请稍后再试。" }]);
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
    <div className="flex flex-col h-[500px] bg-white border border-gray-200 shadow-soft overflow-hidden relative">
      {/* Header */}
      <div className="bg-paper p-4 flex items-center justify-between border-b border-gray-100">
        <h3 className="text-brandt-dark font-bold text-sm tracking-widest uppercase flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-klint-orange animate-pulse"></span>
          AI Coach
        </h3>
        <span className="text-[10px] text-gray-400 font-mono">POWERED BY GEMINI</span>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`
                max-w-[80%] p-5 text-sm leading-relaxed
                ${msg.role === 'user' 
                  ? 'bg-brandt-dark text-white rounded-none' 
                  : 'bg-paper text-brandt-dark border border-gray-100 rounded-none'}
              `}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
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
            placeholder={language === 'en' ? "Type your question..." : "输入您的问题..."}
            className="flex-1 bg-paper border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-brandt-dark transition-colors font-light"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-brandt-dark text-white px-6 py-3 hover:bg-black disabled:opacity-50 transition-colors uppercase text-xs font-bold tracking-widest"
          >
            {language === 'en' ? 'SEND' : '发送'}
          </button>
        </div>
      </div>
    </div>
  );
};