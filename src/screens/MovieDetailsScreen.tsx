import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
  Linking,
} from 'react-native';
import { Text, Button, Chip, IconButton, useTheme } from 'react-native-paper';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { RootStackParamList, Video } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

import {
  useAppDispatch,
  useAppSelector,
  fetchMovieDetails,
  selectIsFavorite,
  toggleFavorite,
} from '../store';

import {
  getImageUrl,
  formatRating,
  formatReleaseDate,
  getYouTubeUrl,
} from '../services/movieService';

const { width } = Dimensions.get('window');

type MovieDetailsRouteProp = RouteProp<RootStackParamList, 'MovieDetails'>;
type MovieDetailsNavigationProp = StackNavigationProp<RootStackParamList, 'MovieDetails'>;

interface Props {
  route: MovieDetailsRouteProp;
  navigation: MovieDetailsNavigationProp;
}

const MovieDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { movieId } = route.params;
  const theme = useTheme();
  const dispatch = useAppDispatch();

  // Redux state
  const { movieDetails, loading, error } = useAppSelector((state) => state.movies);
  const isFavorite = useAppSelector((state) => selectIsFavorite(state, movieId));

  const movie = movieDetails[movieId];

  // Load movie details on mount
  useEffect(() => {
    if (!movie) {
      dispatch(fetchMovieDetails(movieId));
    }
  }, [dispatch, movieId, movie]);

  // Handlers
  const handleRetry = () => {
    dispatch(fetchMovieDetails(movieId));
  };

  const handleToggleFavorite = () => {
    if (movie) {
      dispatch(toggleFavorite(movie));
    }
  };

  const handleWatchTrailer = (video: Video) => {
    const url = getYouTubeUrl(video.key);
    Linking.openURL(url);
  };

  // Update header with favorite button
  useEffect(() => {
    if (movie) {
      navigation.setOptions({
        title: movie.title,
        headerRight: () => (
          <IconButton
            icon={isFavorite ? 'heart' : 'heart-outline'}
            iconColor={isFavorite ? theme.colors.error : theme.colors.onSurface}
            onPress={handleToggleFavorite}
          />
        ),
      });
    }
  }, [navigation, movie, isFavorite, theme, handleToggleFavorite]);

  // Render states
  if (loading.details) {
    return <LoadingSpinner />;
  }

  if (error.details) {
    return <ErrorMessage message={error.details} onRetry={handleRetry} />;
  }

  if (!movie) {
    return (
      <ErrorMessage 
        message="Movie details not found" 
        onRetry={handleRetry}
      />
    );
  }

  // Get trailer video
  const trailer = movie.videos?.results.find(
    (video) => video.type === 'Trailer' && video.site === 'YouTube'
  );

  const backdropUrl = getImageUrl(movie.backdrop_path, 'w780', 'backdrop');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop Image */}
        {backdropUrl && (
          <View style={styles.backdropContainer}>
            <Image
              source={{ uri: backdropUrl }}
              style={styles.backdrop}
              resizeMode="cover"
            />
            <View style={styles.backdropOverlay} />
          </View>
        )}

        <View style={styles.contentContainer}>
          {/* Movie Info Header */}
          <View style={styles.headerSection}>
            {posterUrl && (
              <Image
                source={{ uri: posterUrl }}
                style={styles.poster}
                resizeMode="cover"
              />
            )}
            
            <View style={styles.headerInfo}>
              <Text variant="headlineSmall" style={styles.title}>
                {movie.title}
              </Text>
              
              {movie.tagline && (
                <Text variant="bodyMedium" style={[styles.tagline, { color: theme.colors.onSurfaceVariant }]}>
                  "{movie.tagline}"
                </Text>
              )}

              {/* Rating and Year */}
              <View style={styles.ratingContainer}>
                <View style={styles.ratingBadge}>
                  <Icon name="star" size={16} color="#FFD700" />
                  <Text variant="labelLarge" style={styles.ratingText}>
                    {formatRating(movie.vote_average)}
                  </Text>
                </View>
                <Text variant="bodyMedium" style={styles.year}>
                  {new Date(movie.release_date).getFullYear()}
                </Text>
              </View>

              {/* Runtime and Status */}
              <View style={styles.metaInfo}>
                {movie.runtime && (
                  <Text variant="bodySmall" style={styles.runtime}>
                    {movie.runtime} min
                  </Text>
                )}
                <Text variant="bodySmall" style={styles.status}>
                  {movie.status}
                </Text>
              </View>
            </View>
          </View>

          {/* Genres */}
          {movie.genres && movie.genres.length > 0 && (
            <View style={styles.genresContainer}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Genres
              </Text>
              <View style={styles.genresRow}>
                {movie.genres.map((genre) => (
                  <Chip key={genre.id} style={styles.genreChip} compact>
                    {genre.name}
                  </Chip>
                ))}
              </View>
            </View>
          )}

          {/* Overview */}
          {movie.overview && (
            <View style={styles.section}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Overview
              </Text>
              <Text variant="bodyMedium" style={styles.overview}>
                {movie.overview}
              </Text>
            </View>
          )}

          {/* Trailer Button */}
          {trailer && (
            <View style={styles.section}>
              <Button
                mode="contained"
                icon="play-circle"
                onPress={() => handleWatchTrailer(trailer)}
                style={styles.trailerButton}
              >
                Watch Trailer
              </Button>
            </View>
          )}

          {/* Additional Info */}
          <View style={styles.section}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Details
            </Text>
            
            <View style={styles.detailRow}>
              <Text variant="bodyMedium" style={styles.detailLabel}>
                Release Date:
              </Text>
              <Text variant="bodyMedium">
                {formatReleaseDate(movie.release_date)}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text variant="bodyMedium" style={styles.detailLabel}>
                Vote Count:
              </Text>
              <Text variant="bodyMedium">
                {movie.vote_count.toLocaleString()}
              </Text>
            </View>

            {movie.budget > 0 && (
              <View style={styles.detailRow}>
                <Text variant="bodyMedium" style={styles.detailLabel}>
                  Budget:
                </Text>
                <Text variant="bodyMedium">
                  ${movie.budget.toLocaleString()}
                </Text>
              </View>
            )}

            {movie.revenue > 0 && (
              <View style={styles.detailRow}>
                <Text variant="bodyMedium" style={styles.detailLabel}>
                  Revenue:
                </Text>
                <Text variant="bodyMedium">
                  ${movie.revenue.toLocaleString()}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdropContainer: {
    position: 'relative',
    height: 200,
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  contentContainer: {
    flex: 1,
    marginTop: -50, // Overlap backdrop
  },
  headerSection: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    marginHorizontal: 20,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    marginRight: 16,
  },
  headerInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  tagline: {
    fontStyle: 'italic',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontWeight: '600',
  },
  year: {
    fontWeight: '500',
  },
  metaInfo: {
    flexDirection: 'row',
    gap: 12,
  },
  runtime: {
    opacity: 0.7,
  },
  status: {
    opacity: 0.7,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  genresContainer: {
    padding: 20,
  },
  genresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreChip: {
    marginBottom: 4,
  },
  overview: {
    lineHeight: 22,
  },
  trailerButton: {
    alignSelf: 'flex-start',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontWeight: '600',
    width: 120,
  },
});

export default MovieDetailsScreen;