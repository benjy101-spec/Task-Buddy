import React, { useState, useRef, useEffect } from 'react';
import { getSmartCleaningRecommendation, RecommendationResult } from '../services/geminiService';
import { ChatMessage, BookingDraft, ViewState } from '../types';
import { SERVICES } from '../constants';

interface SmartAssistantProps {
  onBookingDraft: (draft: BookingDraft) => void;
  onNavigate: (view: ViewState) => void;
}

export const SmartAssistant: React.FC<SmartAssistantProps> = ({ onBookingDraft, onNavigate }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: "Hi! I'm Sparkle AI. Describe what needs cleaning (e.g., 'My 2-bedroom apartment is messy after a party') and I'll set up the perfect service for you." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const recommendation = await getSmartCleaningRecommendation(input);
      
      const matchedService = SERVICES.find(s => s.id === recommendation.serviceId);
      const responseText = `I recommend the **${matchedService?.name || recommendation.serviceId}**. ${recommendation.reasoning} \n\nEstimated Cost: $${recommendation.estimatedCost} \nDuration: ${recommendation.estimatedDurationHours} hours.`;
      
      const modelMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
      setMessages(prev => [...prev, modelMsg]);

      // Add a "Action" button message
      const actionMsg: ChatMessage = { 
        id: (Date.now() + 2).toString(), 
        role: 'system', 
        text: JSON.stringify(recommendation), 
        isFunctionCall: true 
      };
      setMessages(prev => [...prev, actionMsg]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "I'm having trouble connecting to the cleaning database. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptRecommendation = (rec: RecommendationResult) => {
    const matchedService = SERVICES.find(s => s.id === rec.serviceId);
    if (matchedService) {
      onBookingDraft({
        serviceId: matchedService.id,
        serviceName: matchedService.name,
        estimatedCost: rec.estimatedCost,
        instructions: rec.reasoning
      });
      onNavigate(ViewState.SERVICE_DETAILS);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)] bg-gray-50">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          if (msg.isFunctionCall) {
            const data = JSON.parse(msg.text) as RecommendationResult;
            return (
              <div key={msg.id} className="flex justify-start animate-fade-in-up">
                 <div className="bg-white border border-brand-100 rounded-2xl p-4 shadow-sm max-w-[85%] w-full">
                    <div className="flex items-center gap-2 mb-2 text-brand-600 font-semibold">
                      <i className="fa-solid fa-check-circle"></i>
                      <span>Suggestion Ready</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      Based on your request, I've prepared a {data.estimatedDurationHours}-hour session.
                    </div>
                    <button 
                      onClick={() => handleAcceptRecommendation(data)}
                      className="w-full bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-lg font-medium text-sm transition-colors"
                    >
                      Book Now (${data.estimatedCost})
                    </button>
                 </div>
              </div>
            );
          }

          const isUser = msg.role === 'user';
          return (
            <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                isUser 
                  ? 'bg-brand-600 text-white rounded-br-none' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          );
        })}
        {isLoading && (
           <div className="flex justify-start">
             <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
               <div className="flex gap-1">
                 <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-150"></div>
               </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Explain your mess..."
            className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-3 text-sm focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="w-10 h-10 bg-brand-600 rounded-full text-white flex items-center justify-center hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};