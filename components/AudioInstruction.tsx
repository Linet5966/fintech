
import React, { useState } from 'react';
import { playTextAsAudio } from '../services/geminiService';
import { Language } from '../types';

interface AudioInstructionProps {
  text: string;
  language: Language;
}

const AudioInstruction: React.FC<AudioInstructionProps> = ({ text, language }) => {
  const [playing, setPlaying] = useState(false);

  const handlePlay = async () => {
    setPlaying(true);
    try {
      await playTextAsAudio(text, language);
    } finally {
      setPlaying(false);
    }
  };

  return (
    <button 
      onClick={handlePlay}
      disabled={playing}
      className={`p-2 rounded-full transition-all ${playing ? 'bg-indigo-100 text-indigo-400' : 'bg-indigo-600 text-white hover:scale-110 shadow-md'}`}
      title="Listen to instruction"
    >
      {playing ? (
        <div className="flex gap-1">
          <div className="w-1 h-4 bg-indigo-400 animate-pulse"></div>
          <div className="w-1 h-4 bg-indigo-400 animate-pulse delay-75"></div>
          <div className="w-1 h-4 bg-indigo-400 animate-pulse delay-150"></div>
        </div>
      ) : (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )}
    </button>
  );
};

export default AudioInstruction;
