import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Movie, MovieDetails, MoviesState, APIError } from '../../types';
import { movieService } from '../../services/movieService';

// Initial state
const initialState: MoviesState = {
  popularMovies: [],
  searchResults: [],
  movieDetails: {},
  loading: {
    popular: false,
    search: false,
    details: false,
  },
  error: {
    popular: null,
    search: null,
    details: null,
  },
  searchQuery: '',
  currentPage: 1,
  totalPages: 1,
};

// Async thunks
export const fetchPopularMovies = createAsyncThunk(
  'movies/fetchPopular',
  async (page: number = 1, { rejectWithValue }) => {
    try {
      const response = await movieService.getPopularMovies(page);
      return { movies: response.results, page, totalPages: response.total_pages };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to fetch popular movies');
    }
  }
);

export const searchMovies = createAsyncThunk(
  'movies/search',
  async (
    { query, page = 1 }: { query: string; page?: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await movieService.searchMovies(query, page);
      return {
        movies: response.results,
        page,
        totalPages: response.total_pages,
        query,
      };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to search movies');
    }
  }
);

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchDetails',
  async (movieId: number, { rejectWithValue }) => {
    try {
      const movieDetails = await movieService.getMovieDetails(movieId);
      return movieDetails;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to fetch movie details');
    }
  }
);

export const loadMorePopularMovies = createAsyncThunk(
  'movies/loadMorePopular',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { movies: MoviesState };
      const nextPage = state.movies.currentPage + 1;
      
      if (nextPage > state.movies.totalPages) {
        return rejectWithValue('No more pages available');
      }

      const response = await movieService.getPopularMovies(nextPage);
      return {
        movies: response.results,
        page: nextPage,
        totalPages: response.total_pages,
      };
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue('Failed to load more movies');
    }
  }
);

// Movies slice
const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchQuery = '';
      state.error.search = null;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    clearMovieDetails: (state, action: PayloadAction<number>) => {
      delete state.movieDetails[action.payload];
    },
    clearAllErrors: (state) => {
      state.error = {
        popular: null,
        search: null,
        details: null,
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch popular movies
    builder
      .addCase(fetchPopularMovies.pending, (state) => {
        state.loading.popular = true;
        state.error.popular = null;
      })
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading.popular = false;
        state.popularMovies = action.payload.movies;
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.totalPages;
        state.error.popular = null;
      })
      .addCase(fetchPopularMovies.rejected, (state, action) => {
        state.loading.popular = false;
        state.error.popular = action.payload as string;
      });

    // Search movies
    builder
      .addCase(searchMovies.pending, (state) => {
        state.loading.search = true;
        state.error.search = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading.search = false;
        state.searchResults = action.payload.movies;
        state.searchQuery = action.payload.query;
        state.error.search = null;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading.search = false;
        state.error.search = action.payload as string;
      });

    // Fetch movie details
    builder
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading.details = true;
        state.error.details = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading.details = false;
        state.movieDetails[action.payload.id] = action.payload;
        state.error.details = null;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading.details = false;
        state.error.details = action.payload as string;
      });

    // Load more popular movies
    builder
      .addCase(loadMorePopularMovies.pending, (state) => {
        state.loading.popular = true;
      })
      .addCase(loadMorePopularMovies.fulfilled, (state, action) => {
        state.loading.popular = false;
        state.popularMovies = [...state.popularMovies, ...action.payload.movies];
        state.currentPage = action.payload.page;
        state.totalPages = action.payload.totalPages;
      })
      .addCase(loadMorePopularMovies.rejected, (state, action) => {
        state.loading.popular = false;
        state.error.popular = action.payload as string;
      });
  },
});

export const {
  clearSearchResults,
  setSearchQuery,
  clearMovieDetails,
  clearAllErrors,
} = moviesSlice.actions;

export default moviesSlice.reducer;