import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ListRenderItem,
} from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';

import { Movie, RootStackParamList } from '../types';
import MovieCard from '../components/MovieCard';
import EmptyState from '../components/common/EmptyState';

import {
  useAppDispatch,
  useAppSelector,
  selectFavoriteMovies,
  selectFavoritesCount,
  loadFavorites,
  clearAllFavorites,
} from '../store';

type FavoritesScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface Props {
  navigation: FavoritesScreenNavigationProp;
}

const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  // Redux state
  const favoriteMovies = useAppSelector(selectFavoriteMovies);
  const favoritesCount = useAppSelector(selectFavoritesCount);

  // Load favorites on component mount
  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  // Handlers
  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetails', { movieId: movie.id });
  };

  const handleClearAll = () => {
    dispatch(clearAllFavorites());
  };

  // Render functions
  const renderMovie: ListRenderItem<Movie> = ({ item }) => (
    <MovieCard
      movie={item}
      onPress={() => handleMoviePress(item)}
      showFavoriteButton={true}
    />
  );

  const keyExtractor = (item: Movie) => item.id.toString();

  if (favoriteMovies.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title="No Favorites Yet"
          description="Movies you mark as favorites will appear here"
          icon="favorite-border"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={favoriteMovies}
        renderItem={renderMovie}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          favoritesCount > 0 ? (
            <View style={styles.header}>
              <Button
                mode="outlined"
                onPress={handleClearAll}
                icon="delete"
                style={styles.clearButton}
              >
                Clear All ({favoritesCount})
              </Button>
            </View>
          ) : null
        }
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
  header: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  clearButton: {
    marginBottom: 8,
  },
});

export default FavoritesScreen;