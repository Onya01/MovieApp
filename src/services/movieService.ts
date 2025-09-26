import axios, { AxiosResponse } from 'axios';
import {
  Movie,
  MovieDetails,
  MoviesResponse,
  APIError,
} from '../types';
import {
  API_KEY,
  BASE_URL,
  ENDPOINTS,
  DEFAULT_PARAMS,
  REQUEST_TIMEOUT,
} from '../constants/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT,
  params: {
    api_key: API_KEY,
    ...DEFAULT_PARAMS,
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const apiError: APIError = {
        status_code: error.response.status,
        status_message: error.response.data?.status_message || error.message,
      };
      throw apiError;
    } else if (error.request) {
      // Network error
      throw new Error('Network error. Please check your connection.');
    } else {
      // Other error
      throw new Error('An unexpected error occurred.');
    }
  }
);

// Movie service functions
export const movieService = {
  /**
   * Get popular movies
   * @param page - Page number (default: 1)
   * @returns Promise<MoviesResponse>
   */
  getPopularMovies: async (page: number = 1): Promise<MoviesResponse> => {
    try {
      const response = await apiClient.get<MoviesResponse>(ENDPOINTS.popular, {
        params: { page },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      throw error;
    }
  },

  /**
   * Search movies by query
   * @param query - Search query string
   * @param page - Page number (default: 1)
   * @returns Promise<MoviesResponse>
   */
  searchMovies: async (query: string, page: number = 1): Promise<MoviesResponse> => {
    try {
      if (!query.trim()) {
        return {
          page: 1,
          results: [],
          total_pages: 0,
          total_results: 0,
        };
      }

      const response = await apiClient.get<MoviesResponse>(ENDPOINTS.search, {
        params: {
          query: query.trim(),
          page,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  },

  /**
   * Get movie details by ID
   * @param movieId - Movie ID
   * @returns Promise<MovieDetails>
   */
  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    try {
      const response = await apiClient.get<MovieDetails>(
        ENDPOINTS.movieDetails(movieId),
        {
          params: {
            append_to_response: 'videos', // Include videos in response
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching movie details for ID ${movieId}:`, error);
      throw error;
    }
  },

  /**
   * Get movie videos (trailers, teasers, etc.)
   * @param movieId - Movie ID
   * @returns Promise<{ results: Video[] }>
   */
  getMovieVideos: async (movieId: number) => {
    try {
      const response = await apiClient.get(ENDPOINTS.movieVideos(movieId));
      return response.data;
    } catch (error) {
      console.error(`Error fetching movie videos for ID ${movieId}:`, error);
      throw error;
    }
  },
};

/**
 * Utility function to get full image URL
 * @param path - Image path from API
 * @param size - Image size (w154, w342, w500, original)
 * @param type - Image type (poster or backdrop)
 * @returns Full image URL
 */
export const getImageUrl = (
  path: string | null,
  size: string = 'w342',
  type: 'poster' | 'backdrop' = 'poster'
): string | null => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

/**
 * Utility function to format movie rating
 * @param rating - Vote average from API
 * @returns Formatted rating string
 */
export const formatRating = (rating: number): string => {
  return rating.toFixed(1);
};

/**
 * Utility function to format release date
 * @param dateString - Date string from API
 * @returns Formatted date string
 */
export const formatReleaseDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch (error) {
    return dateString;
  }
};

/**
 * Utility function to get YouTube trailer URL
 * @param videoKey - YouTube video key
 * @returns Full YouTube URL
 */
export const getYouTubeUrl = (videoKey: string): string => {
  return `https://www.youtube.com/watch?v=${videoKey}`;
};