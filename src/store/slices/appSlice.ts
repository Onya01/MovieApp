import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from '../../types';

const THEME_STORAGE_KEY = '@MovieApp:theme';

// Initial state
const initialState: AppState = {
  theme: 'light',
};

// Async thunks
export const loadTheme = createAsyncThunk(
  'app/loadTheme',
  async (_, { rejectWithValue }) => {
    try {
      const storedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      return (storedTheme as 'light' | 'dark') || 'light';
    } catch (error) {
      console.error('Error loading theme:', error);
      return rejectWithValue('Failed to load theme');
    }
  }
);

export const saveTheme = createAsyncThunk(
  'app/saveTheme',
  async (theme: 'light' | 'dark', { rejectWithValue }) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
      return theme;
    } catch (error) {
      console.error('Error saving theme:', error);
      return rejectWithValue('Failed to save theme');
    }
  }
);

export const toggleTheme = createAsyncThunk(
  'app/toggleTheme',
  async (_, { getState, dispatch }) => {
    const state = getState() as { app: AppState };
    const newTheme = state.app.theme === 'light' ? 'dark' : 'light';
    await dispatch(saveTheme(newTheme));
    return newTheme;
  }
);

// App slice
const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Load theme
    builder
      .addCase(loadTheme.fulfilled, (state, action) => {
        state.theme = action.payload;
      })
      .addCase(loadTheme.rejected, (state, action) => {
        console.error('Load theme failed:', action.payload);
        state.theme = 'light'; // fallback to light theme
      });

    // Save theme
    builder
      .addCase(saveTheme.fulfilled, (state, action) => {
        state.theme = action.payload;
      })
      .addCase(saveTheme.rejected, (state, action) => {
        console.error('Save theme failed:', action.payload);
      });

    // Toggle theme
    builder
      .addCase(toggleTheme.fulfilled, (state, action) => {
        state.theme = action.payload;
      });
  },
});

// Selectors
export const selectTheme = (state: { app: AppState }): 'light' | 'dark' => {
  return state.app.theme;
};

export const selectIsDarkTheme = (state: { app: AppState }): boolean => {
  return state.app.theme === 'dark';
};

export const { setTheme } = appSlice.actions;

export default appSlice.reducer;