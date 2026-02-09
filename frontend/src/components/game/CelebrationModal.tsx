'use client';

import { useEffect, useState } from 'react';

interface CelebrationModalProps {
  show: boolean;
  message: string;
  points: number;
  onClose: () => void;
  nextChallenge?: {
    id: string;
    title: string;
    chapter: number;
  } | null;
  onNextChallenge?: () => void;
}

export default function CelebrationModal({ show, message, points, onClose, nextChallenge, onNextChallenge }: CelebrationModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      // Don't auto-close if there's a next challenge - let user click the button
      if (!nextChallenge) {
        const timer = setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => {
            onClose();
          }, 300);
        }, 3000);
        return () => clearTimeout(timer);
      }
    }
  }, [show, onClose, nextChallenge]);

  if (!show && !isVisible) return null;

  return (
    <div
      className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      <div
        className={`bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 p-8 rounded-2xl shadow-2xl border-4 border-yellow-300 transform transition-all duration-500 ${
          isVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div className="text-8xl mb-4 animate-bounce">🎉</div>
          <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
            Challenge Complete!
          </h2>
          <p className="text-xl text-white mb-6 font-semibold">{message}</p>
          <div className="bg-white/90 p-4 rounded-lg mb-4">
            <div className="text-3xl font-bold text-orange-600 flex items-center justify-center gap-2">
              <span>🏆</span>
              <span>+{points} Points!</span>
            </div>
          </div>
          <div className="flex justify-center gap-4 text-4xl">
            <span className="animate-bounce delay-75">⭐</span>
            <span className="animate-bounce delay-150">✨</span>
            <span className="animate-bounce delay-200">🎊</span>
          </div>
          {nextChallenge && (
            <div className="mt-6 bg-white/90 p-4 rounded-lg border-2 border-yellow-300">
              <p className="text-gray-700 font-semibold mb-2">🎮 Next Challenge Ready!</p>
              <p className="text-sm text-gray-600 mb-4">Chapter {nextChallenge.chapter}: {nextChallenge.title}</p>
              <button
                onClick={() => {
                  if (onNextChallenge) {
                    onNextChallenge();
                  }
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              >
                <span>➡️</span> Go to Next Challenge
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
