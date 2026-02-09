'use client';

import { useEffect, useState } from 'react';
import NPCCharacter from './NPCCharacter';

interface StoryDisplayProps {
  storyTitle?: string | null;
  storyChapter?: number | null;
  storyContext?: string | null;
  storyNarrative?: string | null;
  storyProgress?: {
    currentChapter: number;
    totalChapters: number;
  } | null;
  npcName?: string | null;
  npcAvatar?: string | null;
  npcRole?: string | null;
  npcDialogue?: string | null;
  locationName?: string | null;
  locationIcon?: string | null;
  questObjective?: string | null;
}

export default function StoryDisplay({
  storyTitle,
  storyChapter,
  storyContext,
  storyNarrative,
  storyProgress,
  npcName,
  npcAvatar,
  npcRole,
  npcDialogue,
  locationName,
  locationIcon,
  questObjective,
}: StoryDisplayProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [iconBounce, setIconBounce] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setIconBounce(true);
    const timer = setTimeout(() => setIconBounce(false), 1000);
    return () => clearTimeout(timer);
  }, [storyChapter]);

  if (!storyTitle) return null;

  const progressPercentage = storyProgress
    ? Math.round((storyProgress.currentChapter / storyProgress.totalChapters) * 100)
    : 0;

  const icons = ['📖', '🔍', '🕵️', '📚', '🎯'];
  const randomIcon = icons[storyChapter ? (storyChapter - 1) % icons.length : 0];

  return (
    <div
      className={`bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white p-6 rounded-lg mb-6 shadow-lg border-2 border-purple-500 transform transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
      }`}
    >
      {/* Location Header */}
      {locationName && (
        <div className="mb-4 bg-black/20 p-3 rounded-lg border border-purple-400 flex items-center gap-3">
          <span className="text-3xl">{locationIcon || '📍'}</span>
          <div>
            <p className="text-purple-200 text-xs">Current Location</p>
            <p className="font-bold text-lg">{locationName}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <span
          className={`text-5xl transition-transform duration-300 ${
            iconBounce ? 'animate-bounce' : ''
          }`}
        >
          {randomIcon}
        </span>
        <div className="flex-1">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            {storyTitle}
            <span className="text-yellow-400 animate-pulse">✨</span>
          </h2>
          {storyChapter && (
            <p className="text-purple-200 text-sm mt-1 flex items-center gap-1">
              <span>📑</span> Chapter {storyChapter}
            </p>
          )}
        </div>
      </div>

      {/* NPC Character */}
      {npcName && npcDialogue && (
        <div className="mb-4">
          <NPCCharacter
            name={npcName}
            role={npcRole || 'Character'}
            avatar={npcAvatar || '👤'}
            dialogue={npcDialogue}
            mood="excited"
          />
        </div>
      )}

      {/* Quest Objective */}
      {questObjective && (
        <div className="mb-4 bg-yellow-900/50 p-4 rounded-lg border-2 border-yellow-400">
          <p className="text-yellow-200 text-sm font-semibold mb-2 flex items-center gap-2">
            <span className="text-xl">🎯</span> Your Quest:
          </p>
          <p className="text-white font-medium">{questObjective}</p>
        </div>
      )}

      {storyProgress && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-purple-200 flex items-center gap-1">
              <span>📊</span> Story Progress
            </span>
            <span className="text-purple-200">
              Chapter {storyProgress.currentChapter} of {storyProgress.totalChapters}
            </span>
          </div>
          <div className="w-full bg-purple-800 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-to-r from-yellow-400 to-yellow-300 h-3 rounded-full transition-all duration-500 ease-out shadow-lg flex items-center justify-end pr-1"
              style={{ width: `${progressPercentage}%` }}
            >
              {progressPercentage > 10 && (
                <span className="text-xs text-purple-900 font-bold">⭐</span>
              )}
            </div>
          </div>
        </div>
      )}

      {storyContext && (
        <div className="bg-black/30 p-4 rounded mb-4 border-l-4 border-yellow-400 transform hover:scale-[1.02] transition-transform duration-200">
          <p className="text-sm text-purple-200 mb-2 font-semibold flex items-center gap-2">
            <span className="text-xl animate-pulse">📍</span> Location:
          </p>
          <p className="italic text-white">{storyContext}</p>
        </div>
      )}

      {storyNarrative && (
        <div className="bg-black/20 p-4 rounded border border-purple-700 transform hover:scale-[1.01] transition-transform duration-200">
          <div className="flex items-start gap-2 mb-2">
            <span className="text-2xl">💬</span>
            <p className="leading-relaxed text-white">{storyNarrative}</p>
          </div>
        </div>
      )}
    </div>
  );
}
