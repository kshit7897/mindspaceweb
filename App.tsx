import React, { useState, useEffect, useRef, useCallback } from 'react';
import { JournalEntry } from './types';
import { QUOTES } from './constants';
import JournalForm from './components/JournalForm';
import JournalList from './components/JournalList';
import Modal from './components/Modal';
import { GithubIcon, MailIcon } from './components/icons';
import ConfirmationModal from './components/ConfirmationModal';

const App: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [quote, setQuote] = useState<string>('');
  const [entryToDelete, setEntryToDelete] = useState<string | null>(null);

  const journalFormRef = useRef<HTMLDivElement>(null);
  const journalListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedEntries = localStorage.getItem('mindspace-entries');
      if (savedEntries) {
        setEntries(JSON.parse(savedEntries));
      }
    } catch (error) {
      console.error('Failed to load entries from local storage:', error);
    }
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mindspace-entries', JSON.stringify(entries));
    } catch (error) {
      console.error('Failed to save entries to local storage:', error);
    }
  }, [entries]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleAddEntry = (entry: JournalEntry) => {
    setEntries((prevEntries) => [entry, ...prevEntries]);
    showToast('Entry saved successfully ✨');
    journalListRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteEntry = (id: string) => {
    setEntryToDelete(id);
  };

  const handleConfirmDelete = () => {
    if (entryToDelete) {
      setEntries((prevEntries) => prevEntries.filter((entry) => entry.id !== entryToDelete));
      showToast('Entry deleted. 🗑️');
      setEntryToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setEntryToDelete(null);
  };

  const handleViewEntry = (entry: JournalEntry) => {
    setSelectedEntry(entry);
  };

  const handleCloseModal = () => {
    setSelectedEntry(null);
  };
  
  const handleNewQuote = useCallback(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#C4E0E5] to-[#A1C4FD] text-gray-800">
      <main className="max-w-4xl mx-auto p-4 md:p-8 space-y-12">
        {/* Hero Section */}
        <header className="text-center py-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
            Welcome to MindSpace 🌱
          </h1>
          <p className="text-lg text-gray-600">Your Safe Space to Reflect & Grow.</p>
           <div className="mt-8 flex justify-center space-x-4">
             <button 
                onClick={() => journalFormRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2 bg-white text-blue-500 font-semibold rounded-full shadow-md hover:bg-gray-100 transition-colors"
             >
                Start Journaling
             </button>
             <button 
                onClick={() => journalListRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-full shadow-md hover:bg-blue-600 transition-colors"
             >
                View My Entries
             </button>
           </div>
        </header>

        {/* Motivational Quote */}
        <section className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6 text-center animate-fade-in">
            <p className="text-lg italic text-gray-700">"{quote}"</p>
            <button onClick={handleNewQuote} className="mt-4 text-sm text-blue-500 hover:underline">New Quote</button>
        </section>

        {/* Journal Form */}
        <div ref={journalFormRef}>
          <JournalForm onAddEntry={handleAddEntry} />
        </div>
        
        {/* Journal List */}
        <div ref={journalListRef}>
            <JournalList entries={entries} onDelete={handleDeleteEntry} onView={handleViewEntry} />
        </div>

        {/* Footer */}
        <footer className="text-center py-6">
          <p className="text-gray-600">
            © {new Date().getFullYear()} MindSpace | Built with ❤️
          </p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors"><GithubIcon /></a>
            <a href="mailto:email@example.com" className="text-gray-600 hover:text-gray-900 transition-colors"><MailIcon /></a>
          </div>
        </footer>
      </main>

      {/* Modal */}
      {selectedEntry && <Modal entry={selectedEntry} onClose={handleCloseModal} />}
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg animate-slide-in-up">
          {toastMessage}
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal
          isOpen={!!entryToDelete}
          onClose={handleCancelDelete}
          onConfirm={handleConfirmDelete}
          title="Delete Entry"
          message="Are you sure you want to permanently delete this journal entry?"
      />
    </div>
  );
};

export default App;
