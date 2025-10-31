import React from 'react';
import { JournalEntry } from '../types';
import { MOODS } from '../constants';
import { TrashIcon } from './icons';

interface JournalCardProps {
  entry: JournalEntry;
  onDelete: (id: string) => void;
  onView: (entry: JournalEntry) => void;
}

const JournalCard: React.FC<JournalCardProps> = ({ entry, onDelete, onView }) => {
  const moodInfo = MOODS.find((m) => m.value === entry.mood);
  const preview = entry.content.substring(0, 100) + (entry.content.length > 100 ? '...' : '');

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 animate-slide-in-up transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center">
            <span className="text-3xl mr-3">{moodInfo?.emoji}</span>
            <div>
              <h3 className="font-bold text-lg text-gray-800">{entry.title}</h3>
              <p className="text-xs text-gray-500">{entry.date}</p>
            </div>
          </div>
        </div>
        <p className="text-gray-600 text-sm mb-4">{preview}</p>
      </div>
      <div className="flex items-center justify-end space-x-2 mt-2">
        <button
          onClick={() => onView(entry)}
          className="text-sm font-semibold text-blue-500 hover:text-blue-700 transition-colors"
        >
          View Full
        </button>
        <button
          onClick={() => onDelete(entry.id)}
          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all duration-200"
          aria-label="Delete entry"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default JournalCard;
