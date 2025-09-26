import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie, FavoritesState } from '../../types';

const FAVORITES_STORAGE_KEY = '@MovieApp:favorites';

// Initial state
const initialState: FavoritesState = {
  favoriteIds: [],
  favoriteMovies: [],
};

// Async thunks for AsyncStorage operations
export const loadFavorites = createAsyncThunk(
  'favorites/load',
  async (_, { rejectWithValue }) => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          favoriteIds: parsed.favoriteIds || [],
          favoriteMovies: parsed.favoriteMovies || [],
        };
      }
      return { favoriteIds: [], favoriteMovies: [] };
    } catch (error) {
      console.error('Error loading favorites:', error);
      return rejectWithValue('Failed to load favorites');
    }
  }
);

export const saveFavorites = createAsyncThunk(
  'favorites/save',
  async (
    { favoriteIds, favoriteMovies }: { favoriteIds: number[]; favoriteMovies: Movie[] },
    { rejectWithValue }
  ) => {
    try {
      const dataToStore = {
        favoriteIds,
        favoriteMovies,
      };
      await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(dataToStore));
      return { favoriteIds, favoriteMovies };
    } catch (error) {
      console.error('Error saving favorites:', error);
      return rejectWithValue('Failed to save favorites');
    }
  }
);

export const toggleFavorite = createAsyncThunk(
  'favorites/toggle',
  async (movie: Movie, { getState, dispatch, rejectWithValue }) => {
    try {
      const state = getState() as { favorites: FavoritesState };
      const { favoriteIds, favoriteMovies } = state.favorites;
      
      const isCurrentlyFavorite = favoriteIds.includes(movie.id);
      
      let updatedIds: number[];
      let updatedMovies: Movie[];
      
      if (isCurrentlyFavorite) {
        // Remove from favorites
        updatedIds = favoriteIds.filter(id => id !== movie.id);
        updatedMovies = favoriteMovies.filter(m => m.id !== movie.id);
      } else {
        // Add to favorites
        updatedIds = [...favoriteIds, movie.id];
        updatedMovies = [...favoriteMovies, movie];
      }
      
      // Save to AsyncStorage
      await dispatch(saveFavorites({
        favoriteIds: updatedIds,
        favoriteMovies: updatedMovies,
      }));
      
      return {
        favoriteIds: updatedIds,
        favoriteMovies: updatedMovies,
        isAdded: !isCurrentlyFavorite,
      };
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return rejectWithValue('Failed to update favorites');
    }
  }
);

export const clearAllFavorites = createAsyncThunk(
  'favorites/clearAll',
  async (_, { rejectWithValue }) => {
    try {
      await AsyncStorage.removeItem(FAVORITES_STORAGE_KEY);
      return { favoriteIds: [], favoriteMovies: [] };
    } catch (error) {
      console.error('Error clearing favorites:', error);
      return rejectWithValue('Failed to clear favorites');
    }
  }
);

// Favorites slice
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Synchronous actions for immediate UI updates
    addFavoriteLocal: (state, action: PayloadAction<Movie>) => {
      const movie = action.payload;
      if (!state.favoriteIds.includes(movie.id)) {
        state.favoriteIds.push(movie.id);
        state.favoriteMovies.push(movie);
      }
    },
    removeFavoriteLocal: (state, action: PayloadAction<number>) => {
      const movieId = action.payload;
      state.favoriteIds = state.favoriteIds.filter(id => id !== movieId);
      state.favoriteMovies = state.favoriteMovies.filter(movie => movie.id !== movieId);
    },
  },
  extraReducers: (builder) => {
    // Load favorites
    builder
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favoriteIds = action.payload.favoriteIds;
        state.favoriteMovies = action.payload.favoriteMovies;
      })
      .addCase(loadFavorites.rejected, (state, action) => {
        console.error('Load favorites failed:', action.payload);
      });

    // Save favorites
    builder
      .addCase(saveFavorites.fulfilled, (state, action) => {
        // State is already updated by the calling action
      })
      .addCase(saveFavorites.rejected, (state, action) => {
        console.error('Save favorites failed:', action.payload);
      });

    // Toggle favorite
    builder
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.favoriteIds = action.payload.favoriteIds;
        state.favoriteMovies = action.payload.favoriteMovies;
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        console.error('Toggle favorite failed:', action.payload);
      });

    // Clear all favorites
    builder
      .addCase(clearAllFavorites.fulfilled, (state, action) => {
        state.favoriteIds = [];
        state.favoriteMovies = [];
      })
      .addCase(clearAllFavorites.rejected, (state, action) => {
        console.error('Clear favorites failed:', action.payload);
      });
  },
});

// Selectors
export const selectIsFavorite = (state: { favorites: FavoritesState }, movieId: number): boolean => {
  return state.favorites.favoriteIds.includes(movieId);
};

export const selectFavoriteMovies = (state: { favorites: FavoritesState }): Movie[] => {
  return state.favorites.favoriteMovies;
};

export const selectFavoritesCount = (state: { favorites: FavoritesState }): number => {
  return state.favorites.favoriteIds.length;
};

export const { addFavoriteLocal, removeFavoriteLocal } = favoritesSlice.actions;

export default favoritesSlice.reducer;