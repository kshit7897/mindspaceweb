import React, { useState } from 'react';
import { JournalEntry, Mood } from '../types';
import { MOODS } from '../constants';

interface JournalFormProps {
  onAddEntry: (entry: JournalEntry) => void;
}

const JournalForm: React.FC<JournalFormProps> = ({ onAddEntry }) => {
  const [mood, setMood] = useState<Mood>(Mood.Happy);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Please fill out all fields.');
      return;
    }

    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      mood,
      title,
      content,
    };

    onAddEntry(newEntry);

    // Reset form
    setMood(Mood.Happy);
    setTitle('');
    setContent('');
  };

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">How are you feeling today?</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="mood" className="block text-sm font-medium text-gray-700 mb-1">
              Your Mood
            </label>
            <select
              id="mood"
              value={mood}
              onChange={(e) => setMood(e.target.value as Mood)}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            >
              {MOODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.emoji} {m.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., A peaceful morning walk"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
            Your Thoughts
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write about your day, your feelings, or anything on your mind..."
            rows={6}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            required
          />
        </div>
        <div className="flex justify-center">
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            Save Entry
          </button>
        </div>
      </form>
    </section>
  );
};

export default JournalForm;
