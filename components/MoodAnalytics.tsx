import React, { useMemo } from 'react';
import { JournalEntry } from '../types';
import { MOODS } from '../constants';

interface MoodAnalyticsProps {
  entries: JournalEntry[];
}

const COLORS: { [key: string]: string } = {
  Happy: '#34D399', // Emerald 400
  Neutral: '#60A5FA', // Blue 400
  Sad: '#FBBF24', // Amber 400
  Angry: '#F87171', // Red 400
  Tired: '#A78BFA', // Violet 400
};

const MoodAnalytics: React.FC<MoodAnalyticsProps> = ({ entries }) => {
  const Recharts = (window as any).Recharts;

  if (!Recharts) {
    return (
      <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
          Your Emotional Overview 💫
        </h2>
        <div className="text-center py-10">
          <p className="text-gray-500">Loading chart component...</p>
        </div>
      </section>
    );
  }

  const { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } = Recharts;

  const moodData = useMemo(() => {
    const counts = MOODS.reduce((acc, mood) => {
      acc[mood.value] = 0;
      return acc;
    }, {} as Record<string, number>);

    entries.forEach(entry => {
      if (counts.hasOwnProperty(entry.mood)) {
        counts[entry.mood]++;
      }
    });

    return MOODS.map(mood => ({
      name: mood.label,
      value: counts[mood.value],
      emoji: mood.emoji,
    })).filter(item => item.value > 0);
  }, [entries]);

  if (entries.length === 0) {
    return (
      <div className="w-full text-center py-10">
        <p className="text-gray-500">Start journaling to see your emotional overview.</p>
      </div>
    );
  }

  return (
    <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        Your Emotional Overview 💫
      </h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={moodData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {moodData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name, props) => [`${value} ${value === 1 ? 'day' : 'days'}`, `${props.payload.emoji} ${name}`]}
              contentStyle={{ background: 'white', borderRadius: '0.75rem', border: '1px solid #e5e7eb' }}
            />
            <Legend iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default MoodAnalytics;