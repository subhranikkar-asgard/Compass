
import React, { useState, useRef, useEffect } from 'react';
import { Message, Sender } from './types';
import { compassService } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import PulseAnimation from './components/PulseAnimation';
import CrisisModal from './components/CrisisModal';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isCrisisModalOpen, setIsCrisisModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initial Greeting
  useEffect(() => {
    const greeting: Message = {
      id: 'greeting',
      sender: Sender.Compass,
      text: "Hi there. I'm Compass. I'm here to sit with you through whatever you're feeling right now. Whether you're feeling lonely or navigating the weight of a breakup, you don't have to carry it alone.\n\nTake a deep breath. What's on your mind?",
      timestamp: Date.now()
    };
    setMessages([greeting]);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userText = inputValue.trim();
    setInputValue('');

    // Check for crisis keywords
    const crisisKeywords = ['suicide', 'kill myself', 'end it', 'self harm', 'hurt myself', 'don\'t want to live', 'bad steps'];
    if (crisisKeywords.some(keyword => userText.toLowerCase().includes(keyword))) {
      setIsCrisisModalOpen(true);
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: Sender.User,
      text: userText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    let compassText = '';
    const compassMessageId = (Date.now() + 1).toString();

    // Create a temporary message placeholder for streaming
    setMessages(prev => [...prev, {
      id: compassMessageId,
      sender: Sender.Compass,
      text: '',
      timestamp: Date.now()
    }]);

    await compassService.sendMessageStream(userText, (chunk) => {
      compassText += chunk;
      setMessages(prev => prev.map(msg => 
        msg.id === compassMessageId ? { ...msg, text: compassText } : msg
      ));
    });

    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-white/50 backdrop-blur-md shadow-2xl relative overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white/80 z-20 sticky top-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 font-outfit tracking-tight">Compass</h1>
            <div className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
              <span className="text-xs text-slate-500 font-medium">Always here for you</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setIsCrisisModalOpen(true)}
          className="text-xs font-bold text-rose-500 border border-rose-200 px-3 py-1.5 rounded-full hover:bg-rose-50 transition-colors uppercase tracking-wider"
        >
          Need Help Now?
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        {/* Breathing Guide Backdrop */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
           <PulseAnimation />
        </div>

        {/* Chat Feed */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-8 md:px-8 space-y-4"
        >
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isTyping && messages[messages.length-1].text === '' && (
            <div className="flex justify-start mb-6">
              <div className="w-8 h-8 rounded-full bg-rose-100 flex-shrink-0 flex items-center justify-center mr-3 shadow-sm border border-rose-200">
                <span className="text-rose-500 text-xs font-bold">C</span>
              </div>
              <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-1">
                <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 md:p-6 bg-white border-t border-slate-100">
          <div className="relative flex items-center max-w-3xl mx-auto">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Tell me what's on your heart..."
              className="w-full bg-slate-50 border-0 focus:ring-2 focus:ring-rose-200 rounded-2xl px-5 py-3.5 pr-14 text-slate-700 placeholder-slate-400 resize-none min-h-[56px] max-h-32 transition-all shadow-inner"
              rows={1}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              className={`absolute right-2 p-2.5 rounded-xl transition-all ${
                inputValue.trim() && !isTyping 
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-100 hover:bg-rose-600 scale-100' 
                  : 'bg-slate-200 text-slate-400 scale-95 cursor-not-allowed'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-semibold">
            Compass is an AI companion, not a replacement for professional help.
          </p>
        </div>
      </main>

      {/* Safety Modal */}
      <CrisisModal isOpen={isCrisisModalOpen} onClose={() => setIsCrisisModalOpen(false)} />
    </div>
  );
};

export default App;
