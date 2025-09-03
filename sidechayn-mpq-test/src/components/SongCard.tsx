import React from 'react';
import type { Song } from '../types';

interface SongCardProps {
  song: Song;
  variant?: 'default' | 'current' | 'next' | 'history';
  showActions?: boolean;
  isFirstInQueue?: boolean;
  onSkip?: () => void;
  onRemove?: () => void;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  variant = 'default',
  showActions = false,
  isFirstInQueue = false,
  onSkip,
  onRemove
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'current':
        return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-lg';
      case 'next':
        return 'bg-blue-50 border-blue-200 shadow-md';
      case 'history':
        return 'bg-gray-50 border-gray-200';
      default:
        return 'bg-white border-gray-200 hover:shadow-md';
    }
  };

  const getImageSize = () => {
    switch (variant) {
      case 'current':
        return 'w-32 h-32';
      case 'history':
        return 'w-full h-32';
      default:
        return 'w-16 h-16';
    }
  };

  const getLayout = () => {
    switch (variant) {
      case 'current':
        return 'flex items-center space-x-6';
      case 'history':
        return 'block';
      default:
        return 'flex items-center space-x-4';
    }
  };

  return (
    <div className={`${getLayout()} p-4 rounded-lg border transition-all duration-200 ${getVariantClasses()}`}>
      <img 
        src={song.coverImage} 
        alt={song.title}
        className={`${getImageSize()} rounded-lg object-cover ${variant === 'history' ? 'mb-3' : ''}`}
      />
      <div className="flex-1">
        <h4 className={`font-semibold text-gray-900 mb-1 ${variant === 'current' ? 'text-2xl' : ''}`}>
          {song.title}
        </h4>
        <p className={`text-gray-700 mb-1 ${variant === 'current' ? 'text-lg' : 'text-sm'}`}>
          {song.artist}
        </p>
        <p className={`text-gray-600 mb-2 ${variant === 'current' ? 'text-base' : 'text-sm'}`}>
          {song.album}
        </p>
        <span className={`inline-block bg-gray-100 text-gray-700 font-medium px-2 py-1 rounded-full ${
          variant === 'current' ? 'bg-blue-100 text-blue-800 text-sm' : 'text-xs'
        }`}>
          {song.genre}
        </span>
      </div>
      
      {showActions && (
        <div className="flex space-x-2">
          {!isFirstInQueue && onSkip && (
            <button 
              className="p-2 text-blue-600 cursor-pointer hover:bg-blue-100 rounded-lg transition-colors duration-200"
              onClick={onSkip}
              title="Skip to this song"
            >
              ⏭️
            </button>
          )}
          {onRemove && (
            <button 
              className="p-2 text-red-600 hover:bg-red-100 cursor-pointer rounded-lg transition-colors duration-200"
              onClick={onRemove}
              title="Remove from queue"
            >
              ❌
            </button>
          )}
        </div>
      )}
    </div>
  );
};
