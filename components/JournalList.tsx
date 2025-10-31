import React from 'react';
import { JournalEntry } from '../types';
import JournalCard from './JournalCard';

interface JournalListProps {
  entries: JournalEntry[];
  onDelete: (id: string) => void;
  onView: (entry: JournalEntry) => void;
}

const JournalList: React.FC<JournalListProps> = ({ entries, onDelete, onView }) => {
  const sortedEntries = [...entries].sort((a, b) => new Date(b.id).getTime() - new Date(a.id).getTime());

  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        My Journal 📔
      </h2>
      {sortedEntries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedEntries.map((entry) => (
            <JournalCard key={entry.id} entry={entry} onDelete={onDelete} onView={onView} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-2xl shadow-md">
          <p className="text-gray-500">No entries yet. Start by writing your first journal entry!</p>
        </div>
      )}
    </section>
  );
};

export default JournalList;
