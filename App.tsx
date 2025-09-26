import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Provider as ReduxProvider } from 'react-redux';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-gesture-handler';

import { store } from './src/store';
import { useAppSelector, useAppDispatch, loadTheme, loadFavorites, selectTheme } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';

// Custom theme colors
const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6750A4',
    primaryContainer: '#EADDFF',
    secondary: '#625B71',
    secondaryContainer: '#E8DEF8',
    surface: '#FFFBFE',
    surfaceVariant: '#E7E0EC',
    background: '#FFFBFE',
    error: '#BA1A1A',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    onSurface: '#1C1B1F',
    onSurfaceVariant: '#49454F',
    onBackground: '#1C1B1F',
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#D0BCFF',
    primaryContainer: '#4F378B',
    secondary: '#CCC2DC',
    secondaryContainer: '#4A4458',
    surface: '#141218',
    surfaceVariant: '#49454F',
    background: '#101014',
    error: '#FFB4AB',
    onPrimary: '#371E73',
    onSecondary: '#332D41',
    onSurface: '#E6E0E9',
    onSurfaceVariant: '#CAC4D0',
    onBackground: '#E6E0E9',
  },
};

const ThemedApp = () => {
  const dispatch = useAppDispatch();
  const currentTheme = useAppSelector(selectTheme);
  
  // Load persisted data on app start
  useEffect(() => {
    dispatch(loadTheme());
    dispatch(loadFavorites());
  }, [dispatch]);

  const theme = currentTheme === 'dark' ? darkTheme : lightTheme;
  const isDark = currentTheme === 'dark';

  return (
    <PaperProvider theme={theme}>
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={theme.colors.surface}
        />
        <AppNavigator />
      </SafeAreaProvider>
    </PaperProvider>
  );
};

const App = () => {
  return (
    <ReduxProvider store={store}>
      <ThemedApp />
    </ReduxProvider>
  );
};

export default App;
