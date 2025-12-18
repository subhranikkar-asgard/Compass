
import React from 'react';

const PulseAnimation: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-24 h-24 bg-rose-200 rounded-full animate-ping opacity-25"></div>
        <div className="absolute w-20 h-20 bg-rose-300 rounded-full animate-pulse opacity-40"></div>
        <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center text-white z-10 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
      </div>
      <p className="mt-6 text-sm text-slate-500 font-medium italic">Breathe in... Breathe out...</p>
    </div>
  );
};

export default PulseAnimation;
