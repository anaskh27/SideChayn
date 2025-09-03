import React from 'react';
import { 
  Header, 
  GenreFilter, 
  CurrentSong, 
  Queue, 
  History 
} from './components';
import { useMusicPlayer } from './hooks/useMusicPlayer';

const App: React.FC = () => {
  const {
    state,
    handleGenreChange,
    playNext,
    playPrevious,
    removeFromQueue,
    skipToSong
  } = useMusicPlayer();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <GenreFilter
          availableGenres={state.availableGenres}
          selectedGenres={state.selectedGenres}
          onGenreChange={handleGenreChange}
        />

        {state.currentSong && (
          <CurrentSong
            currentSong={state.currentSong}
            canGoBack={state.history.length > 0}
            onNext={playNext}
            onPrevious={playPrevious}
          />
        )}

        <Queue
          queue={state.queue}
          onRemoveSong={removeFromQueue}
          onSkipToSong={skipToSong}
        />

        <History history={state.history} />
      </main>
    </div>
  );
};

export default App;
