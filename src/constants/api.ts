// TMDb API Configuration
// NOTE: In a production app, this should be stored in environment variables
// IMPORTANT: You need to sign up at https://www.themoviedb.org/settings/api to get a free API key
export const API_KEY = '0dbd6b8d3a6f3c15173d4443b8c27c26'; // Replace with your actual TMDb API key
export const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
export const YOUTUBE_BASE_URL = 'https://www.youtube.com/watch?v=';

// Image sizes available from TMDb
export const IMAGE_SIZES = {
  poster: {
    small: '/w154',
    medium: '/w342',
    large: '/w500',
    original: '/original',
  },
  backdrop: {
    small: '/w300',
    medium: '/w780',
    large: '/w1280',
    original: '/original',
  },
} as const;

// API endpoints
export const ENDPOINTS = {
  popular: '/movie/popular',
  search: '/search/movie',
  movieDetails: (movieId: number) => `/movie/${movieId}`,
  movieVideos: (movieId: number) => `/movie/${movieId}/videos`,
} as const;

// Default parameters for API requests
export const DEFAULT_PARAMS = {
  include_adult: false,
  include_video: false,
  language: 'en-US',
  page: 1,
} as const;

// Request timeout (in milliseconds)
export const REQUEST_TIMEOUT = 10000;

// Pagination
export const ITEMS_PER_PAGE = 20;