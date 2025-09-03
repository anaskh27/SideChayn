import React from 'react';
import type { Song } from '../types';

interface CurrentSongProps {
  currentSong: Song;
  canGoBack: boolean;
  onNext: () => void;
  onPrevious: () => void;
}

export const CurrentSong: React.FC<CurrentSongProps> = ({
  currentSong,
  canGoBack,
  onNext,
  onPrevious
}) => {
  return (
    <section className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Now Playing</h2>
      <div className="flex items-center space-x-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
        <img 
          src={currentSong.coverImage} 
          alt={currentSong.title}
          className="w-32 h-32 rounded-lg shadow-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{currentSong.title}</h3>
          <p className="text-lg text-gray-700 mb-1">{currentSong.artist}</p>
          <p className="text-gray-600 mb-3">{currentSong.album}</p>
          <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
            {currentSong.genre}
          </span>
        </div>
      </div>
      
      <div className="flex justify-center space-x-4 mt-6">
        <button 
          className="btn-secondary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onPrevious}
          disabled={!canGoBack}
        >
          ⏮️ Previous
        </button>
        <button className="btn-primary cursor-pointer" onClick={onNext}>
          ⏭️ Next
        </button>
      </div>
    </section>
  );
};
