import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ListRenderItem,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';

import { Movie, RootStackParamList } from '../types';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/common/SearchBar';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';

import {
  useAppDispatch,
  useAppSelector,
  searchMovies,
  clearSearchResults,
  setSearchQuery,
} from '../store';

type SearchScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface Props {
  navigation: SearchScreenNavigationProp;
}

const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();

  // Redux state
  const { searchResults, loading, error, searchQuery } = useAppSelector(
    (state) => state.movies
  );

  // Local state
  const [hasSearched, setHasSearched] = useState(false);

  // Handlers
  const handleSearchTextChange = (text: string) => {
    dispatch(setSearchQuery(text));
    
    if (text.trim().length > 0) {
      setHasSearched(true);
      dispatch(searchMovies({ query: text.trim() }));
    } else {
      dispatch(clearSearchResults());
      setHasSearched(false);
    }
  };

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetails', { movieId: movie.id });
  };

  const handleRetry = () => {
    if (searchQuery.trim()) {
      dispatch(searchMovies({ query: searchQuery.trim() }));
    }
  };

  // Clear search results when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearSearchResults());
    };
  }, [dispatch]);

  // Render functions
  const renderMovie: ListRenderItem<Movie> = ({ item }) => (
    <MovieCard
      movie={item}
      onPress={() => handleMoviePress(item)}
      showFavoriteButton={true}
    />
  );

  const keyExtractor = (item: Movie) => item.id.toString();

  const renderContent = () => {
    if (loading.search) {
      return <LoadingSpinner />;
    }

    if (error.search) {
      return <ErrorMessage message={error.search} onRetry={handleRetry} />;
    }

    if (!hasSearched) {
      return (
        <EmptyState
          title="Search for Movies"
          description="Enter a movie title to start searching"
          icon="search"
        />
      );
    }

    if (searchResults.length === 0) {
      return (
        <EmptyState
          title="No Results Found"
          description={`No movies found for "${searchQuery}"`}
          icon="search-off"
        />
      );
    }

    return (
      <FlatList
        data={searchResults}
        renderItem={renderMovie}
        keyExtractor={keyExtractor}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <SearchBar
        onSearchTextChange={handleSearchTextChange}
        value={searchQuery}
        placeholder="Search for movies..."
      />
      {renderContent()}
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
});

export default SearchScreen;