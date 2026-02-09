'use client';

import { useState } from 'react';

interface NPCCharacterProps {
  name: string;
  role: string;
  avatar: string;
  dialogue: string;
  mood?: 'happy' | 'neutral' | 'worried' | 'excited';
  onContinue?: () => void;
}

export default function NPCCharacter({
  name,
  role,
  avatar,
  dialogue,
  mood = 'neutral',
  onContinue,
}: NPCCharacterProps) {
  const [isTalking, setIsTalking] = useState(true);

  const moodColors = {
    happy: 'bg-green-100 border-green-400',
    neutral: 'bg-blue-100 border-blue-400',
    worried: 'bg-yellow-100 border-yellow-400',
    excited: 'bg-purple-100 border-purple-400',
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 mb-6 border-2 ${moodColors[mood]} transform transition-all duration-300 ${isTalking ? 'scale-100' : 'scale-95'}`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="text-6xl animate-bounce">{avatar}</div>
          <div className="text-center mt-2">
            <p className="font-bold text-sm">{name}</p>
            <p className="text-xs text-gray-600">{role}</p>
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-white p-4 rounded-lg shadow-inner border-l-4 border-gray-400 relative">
            <div className="absolute -left-3 top-6 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-gray-400"></div>
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{dialogue}</p>
          </div>
          {onContinue && (
            <button
              onClick={() => {
                setIsTalking(false);
                onContinue();
              }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Continue →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
