
import React from 'react';
import { Message, Sender } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isCompass = message.sender === Sender.Compass;

  return (
    <div className={`flex w-full mb-6 ${isCompass ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isCompass ? 'flex-row' : 'flex-row-reverse'}`}>
        {isCompass && (
          <div className="w-8 h-8 rounded-full bg-rose-100 flex-shrink-0 flex items-center justify-center mr-3 mt-1 shadow-sm border border-rose-200">
            <span className="text-rose-500 text-xs font-bold">C</span>
          </div>
        )}
        <div 
          className={`px-5 py-3 rounded-2xl shadow-sm text-slate-800 leading-relaxed ${
            isCompass 
              ? 'bg-white rounded-tl-none border border-slate-100' 
              : 'bg-rose-500 text-white rounded-tr-none'
          }`}
        >
          {message.text.split('\n').map((line, i) => (
            <p key={i} className={i > 0 ? 'mt-2' : ''}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
