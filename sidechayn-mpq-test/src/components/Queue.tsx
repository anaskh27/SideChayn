import React from 'react';
import type { Song } from '../types';
import { SongCard } from './SongCard';

interface QueueProps {
  queue: Song[];
  onRemoveSong: (song: Song) => void;
  onSkipToSong: (song: Song) => void;
}

export const Queue: React.FC<QueueProps> = ({
  queue,
  onRemoveSong,
  onSkipToSong
}) => {
  return (
    <section className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Queue ({queue.length} songs)</h2>
      <div className="space-y-4">
        {queue.map((song, index) => (
          <SongCard
            key={song.id}
            song={song}
            variant={index === 0 ? 'next' : 'default'}
            showActions={true}
            isFirstInQueue={index === 0}
            onSkip={index > 0 ? () => onSkipToSong(song) : undefined}
            onRemove={() => onRemoveSong(song)}
          />
        ))}
      </div>
    </section>
  );
};
