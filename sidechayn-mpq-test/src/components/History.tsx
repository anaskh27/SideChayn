import React from 'react';
import type { Song } from '../types';
import { SongCard } from './SongCard';

interface HistoryProps {
  history: Song[];
}

export const History: React.FC<HistoryProps> = ({ history }) => {
  if (history.length === 0) return null;

  return (
    <section className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Recently Played</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((song, index) => (
          <SongCard
            key={`history-${song.id}-${index}`}
            song={song}
            variant="history"
            showActions={false}
          />
        ))}
      </div>
    </section>
  );
};
