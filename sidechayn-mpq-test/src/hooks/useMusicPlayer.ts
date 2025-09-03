import { useState, useEffect, useCallback } from 'react';
import type { Song, QueueState } from '../types';
import songsData from '../../songs.json';

export const useMusicPlayer = () => {
  const [state, setState] = useState<QueueState>({
    currentSong: null,
    queue: [],
    history: [],
    selectedGenres: [],
    availableGenres: []
  });

  // Initialize available genres and queue
  useEffect(() => {
    const genres = [...new Set(songsData.map(song => song.genre))];
    const initialQueue = getRandomSongs(10, genres);
    const initialCurrentSong = initialQueue[0];
    
    setState(prev => ({
      ...prev,
      availableGenres: genres,
      queue: initialQueue,
      currentSong: initialCurrentSong
    }));
  }, []);

  // Get random songs based on genre filter
  const getRandomSongs = useCallback((count: number, genres: string[]): Song[] => {
    let filteredSongs = songsData;
    
    if (genres.length > 0) {
      filteredSongs = songsData.filter(song => genres.includes(song.genre));
    }
    
    const shuffled = [...filteredSongs].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }, []);

  // Refill queue to maintain minimum 10 songs
  const refillQueue = useCallback((excludeSongs: Song[] = []) => {
    const currentQueue = state.queue.filter(song => !excludeSongs.includes(song));
    const needed = Math.max(0, 10 - currentQueue.length);
    
    if (needed > 0) {
      const availableSongs = songsData.filter(song => 
        !currentQueue.includes(song) && 
        !excludeSongs.includes(song) &&
        (state.selectedGenres.length === 0 || state.selectedGenres.includes(song.genre))
      );
      
      const shuffled = [...availableSongs].sort(() => Math.random() - 0.5);
      const newSongs = shuffled.slice(0, needed);
      
      setState(prev => ({
        ...prev,
        queue: [...currentQueue, ...newSongs]
      }));
    }
  }, [state.queue, state.selectedGenres]);

  // Handle genre filter change
  const handleGenreChange = useCallback((genre: string) => {
    const newSelectedGenres = state.selectedGenres.includes(genre)
      ? state.selectedGenres.filter(g => g !== genre)
      : [...state.selectedGenres, genre];

    setState(prev => ({
      ...prev,
      selectedGenres: newSelectedGenres
    }));

    // Rebuild queue with new genre filter
    const newQueue = getRandomSongs(10, newSelectedGenres);
    setState(prev => ({
      ...prev,
      queue: newQueue,
      currentSong: newQueue[0] || prev.currentSong
    }));
  }, [state.selectedGenres, getRandomSongs]);

  // Play next song
  const playNext = useCallback(() => {
    if (state.queue.length > 1 && state.currentSong) {
      const currentSong = state.currentSong;
      const newQueue = state.queue.slice(1);
      
      setState(prev => ({
        ...prev,
        currentSong: newQueue[0],
        queue: newQueue,
        history: [currentSong, ...prev.history.slice(0, 2)]
      }));

      refillQueue([currentSong]);
    }
  }, [state.queue, state.currentSong, refillQueue]);

  // Play previous song
  const playPrevious = useCallback(() => {
    if (state.history.length > 0) {
      const previousSong = state.history[0];
      const newHistory = state.history.slice(1);
      
      setState(prev => ({
        ...prev,
        currentSong: previousSong,
        history: newHistory
      }));
    }
  }, [state.history]);

  // Remove song from queue
  const removeFromQueue = useCallback((songToRemove: Song) => {
    const newQueue = state.queue.filter(song => song !== songToRemove);
    
    setState(prev => ({
      ...prev,
      queue: newQueue
    }));

    refillQueue([songToRemove]);
  }, [state.queue, refillQueue]);

  // Skip to specific song in queue
  const skipToSong = useCallback((song: Song) => {
    const songIndex = state.queue.indexOf(song);
    if (songIndex > 0 && state.currentSong) {
      const currentSong = state.currentSong;
      const newQueue = state.queue.slice(songIndex);
      
      setState(prev => ({
        ...prev,
        currentSong: song,
        queue: newQueue,
        history: [currentSong, ...prev.history.slice(0, 2)]
      }));

      refillQueue([currentSong]);
    }
  }, [state.queue, state.currentSong, refillQueue]);

  return {
    state,
    handleGenreChange,
    playNext,
    playPrevious,
    removeFromQueue,
    skipToSong
  };
};
