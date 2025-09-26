import React, { useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  ListRenderItem,
} from 'react-native';
import { useTheme, IconButton } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { Movie, RootStackParamList } from '../types';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';

import {
  useAppDispatch,
  useAppSelector,
  fetchPopularMovies,
  loadMorePopularMovies,
  loadFavorites,
  toggleTheme,
  selectTheme,
} from '../store';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  // Redux state
  const { popularMovies, loading, error, currentPage, totalPages } = useAppSelector(
    (state) => state.movies
  );
  const currentTheme = useAppSelector(selectTheme);

  // Load data on component mount and focus
  useEffect(() => {
    dispatch(loadFavorites());
    if (popularMovies.length === 0) {
      dispatch(fetchPopularMovies(1));
    }
  }, [dispatch, popularMovies.length]);

  // Refresh popular movies when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Optionally refresh data when screen comes into focus
      // dispatch(fetchPopularMovies(1));
    }, [])
  );

  // Handlers
  const handleRefresh = () => {
    dispatch(fetchPopularMovies(1));
  };

  const handleLoadMore = () => {
    if (!loading.popular && currentPage < totalPages) {
      dispatch(loadMorePopularMovies());
    }
  };

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetails', { movieId: movie.id });
  };

  const handleRetry = () => {
    dispatch(fetchPopularMovies(1));
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  // Render functions
  const renderMovie: ListRenderItem<Movie> = ({ item }) => (
    <MovieCard
      movie={item}
      onPress={() => handleMoviePress(item)}
      showFavoriteButton={true}
    />
  );

  const renderFooter = () => {
    if (!loading.popular || popularMovies.length === 0) return null;
    return (
      <View style={styles.footerLoader}>
        <LoadingSpinner size="small" />
      </View>
    );
  };

  const keyExtractor = (item: Movie) => item.id.toString();

  // Render states
  if (loading.popular && popularMovies.length === 0) {
    return <LoadingSpinner />;
  }

  if (error.popular && popularMovies.length === 0) {
    return <ErrorMessage message={error.popular} onRetry={handleRetry} />;
  }

  if (!loading.popular && popularMovies.length === 0) {
    return (
      <EmptyState
        title="No movies found"
        description="Unable to load popular movies. Please try again."
        icon="movie"
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={popularMovies}
        renderItem={renderMovie}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        refreshControl={
          <RefreshControl
            refreshing={loading.popular && popularMovies.length > 0}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
      
      {/* Theme toggle button */}
      <IconButton
        icon={currentTheme === 'light' ? 'brightness-6' : 'brightness-2'}
        size={24}
        onPress={handleToggleTheme}
        style={[
          styles.themeToggle,
          {
            backgroundColor: theme.colors.primaryContainer,
          },
        ]}
        iconColor={theme.colors.onPrimaryContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    padding: 8,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-around',
  },
  footerLoader: {
    padding: 20,
    alignItems: 'center',
  },
  themeToggle: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default HomeScreen;