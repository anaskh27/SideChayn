import React from 'react';

interface GenreFilterProps {
  availableGenres: string[];
  selectedGenres: string[];
  onGenreChange: (genre: string) => void;
}

export const GenreFilter: React.FC<GenreFilterProps> = ({
  availableGenres,
  selectedGenres,
  onGenreChange
}) => {
  return (
    <section className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Genres</h2>
      <div className="flex flex-wrap gap-3 mb-4">
        {availableGenres.map(genre => (
          <button
            key={genre}
            className={`px-4 py-2 cursor-pointer rounded-full font-medium transition-all duration-200 ${
              selectedGenres.includes(genre)
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'
            }`}
            onClick={() => onGenreChange(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-600 italic">
        {selectedGenres.length === 0 
          ? 'All genres selected - random songs' 
          : `Filtering by: ${selectedGenres.join(', ')}`}
      </p>
    </section>
  );
};
