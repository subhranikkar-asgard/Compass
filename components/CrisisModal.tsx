
import React from 'react';
import { CRISIS_RESOURCES } from '../constants';

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CrisisModal: React.FC<CrisisModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden transform transition-all">
        <div className="bg-rose-500 p-6 text-white">
          <h2 className="text-2xl font-bold font-outfit">You are not alone.</h2>
          <p className="mt-2 text-rose-100">Help is available right now. Please reach out to someone who can support you.</p>
        </div>
        
        <div className="p-6 space-y-6">
          {CRISIS_RESOURCES.map((resource, idx) => (
            <div key={idx} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
              <h3 className="font-bold text-slate-800 text-lg">{resource.name}</h3>
              <p className="text-rose-600 font-semibold mt-1">{resource.contact}</p>
              <p className="text-sm text-slate-500 mt-1">{resource.description}</p>
            </div>
          ))}
        </div>
        
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-slate-800 text-white rounded-full font-medium hover:bg-slate-700 transition-colors"
          >
            I understand
          </button>
        </div>
      </div>
    </div>
  );
};

export default CrisisModal;
