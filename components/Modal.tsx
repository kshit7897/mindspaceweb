import React from 'react';
import { JournalEntry } from '../types';
import { MOODS } from '../constants';

interface ModalProps {
  entry: JournalEntry;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ entry, onClose }) => {
  const moodInfo = MOODS.find((m) => m.value === entry.mood);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-11/12 md:w-2/3 lg:w-1/2 max-w-2xl p-6 md:p-8 m-4 relative animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div className="flex items-center mb-4">
          <span className="text-4xl mr-4">{moodInfo?.emoji}</span>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{entry.title}</h2>
            <p className="text-sm text-gray-500">{entry.date}</p>
          </div>
        </div>
        <div className="prose prose-lg max-w-none max-h-[60vh] overflow-y-auto text-gray-700">
          <p>{entry.content}</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;
