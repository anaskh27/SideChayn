export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  coverImage: string;
}

export interface QueueState {
  currentSong: Song | null;
  queue: Song[];
  history: Song[];
  selectedGenres: string[];
  availableGenres: string[];
}

export type GenreFilter = string[];
