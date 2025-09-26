// Movie interfaces
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  original_title: string;
  original_language: string;
  genre_ids: number[];
}

// Genre interface
export interface Genre {
  id: number;
  name: string;
}

// Movie Details (extended version of Movie)
export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number | null;
  budget: number;
  revenue: number;
  homepage: string | null;
  imdb_id: string | null;
  status: string;
  tagline: string | null;
  videos?: {
    results: Video[];
  };
}

// Video interface for trailers
export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
}

// API Response interfaces
export interface APIResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MoviesResponse extends APIResponse<Movie> {}

// Navigation types
export type RootStackParamList = {
  MainTabs: undefined;
  MovieDetails: { movieId: number };
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
};

// Redux State interfaces
export interface MoviesState {
  popularMovies: Movie[];
  searchResults: Movie[];
  movieDetails: { [key: number]: MovieDetails };
  loading: {
    popular: boolean;
    search: boolean;
    details: boolean;
  };
  error: {
    popular: string | null;
    search: string | null;
    details: string | null;
  };
  searchQuery: string;
  currentPage: number;
  totalPages: number;
}

export interface FavoritesState {
  favoriteIds: number[];
  favoriteMovies: Movie[];
}

export interface AppState {
  theme: 'light' | 'dark';
}

// Utility types
export interface APIError {
  status_code: number;
  status_message: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Component prop interfaces
export interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
  showFavoriteButton?: boolean;
}

export interface SearchBarProps {
  onSearchTextChange: (text: string) => void;
  placeholder?: string;
  value: string;
}

export interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
}

export interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: string;
}