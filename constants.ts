import { Mood } from './types';

export const MOODS: { value: Mood; label: string; emoji: string }[] = [
  { value: Mood.Happy, label: 'Happy', emoji: '😊' },
  { value: Mood.Neutral, label: 'Neutral', emoji: '😐' },
  { value: Mood.Sad, label: 'Sad', emoji: '😞' },
  { value: Mood.Angry, label: 'Angry', emoji: '😡' },
  { value: Mood.Tired, label: 'Tired', emoji: '😴' },
];

export const QUOTES: string[] = [
  'The best way to get started is to quit talking and begin doing.',
  'The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.',
  "Don't let yesterday take up too much of today.",
  "It's not whether you get knocked down, it's whether you get up.",
  'You are stronger than you think.',
  'Progress, not perfection.',
  'It’s okay to not be okay.',
  'The sun is a daily reminder that we too can rise again from the darkness.',
];
