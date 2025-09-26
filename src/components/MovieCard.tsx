import React from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { Card, Text, IconButton, useTheme } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { MovieCardProps } from '../types';
import { getImageUrl, formatRating } from '../services/movieService';
import { useAppSelector, useAppDispatch, selectIsFavorite, toggleFavorite } from '../store';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // Two cards per row with margins
const CARD_HEIGHT = CARD_WIDTH * 1.6; // Maintain aspect ratio

const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onPress,
  showFavoriteButton = true,
}) => {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector((state) => selectIsFavorite(state, movie.id));

  const imageUrl = getImageUrl(movie.poster_path, 'w342');
  const rating = formatRating(movie.vote_average);

  const handleFavoritePress = () => {
    dispatch(toggleFavorite(movie));
  };

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={4}>
        <View style={styles.imageContainer}>
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.poster}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.placeholder, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Icon
                name="movie"
                size={48}
                color={theme.colors.onSurfaceVariant}
              />
            </View>
          )}
          {showFavoriteButton && (
            <IconButton
              icon={isFavorite ? 'heart' : 'heart-outline'}
              iconColor={isFavorite ? theme.colors.error : theme.colors.onSurface}
              size={20}
              style={[styles.favoriteButton, { backgroundColor: 'rgba(255,255,255,0.9)' }]}
              onPress={handleFavoritePress}
            />
          )}
          <View style={[styles.ratingBadge, { backgroundColor: theme.colors.primary }]}>
            <Icon name="star" size={12} color={theme.colors.onPrimary} />
            <Text variant="labelSmall" style={[styles.ratingText, { color: theme.colors.onPrimary }]}>
              {rating}
            </Text>
          </View>
        </View>
        
        <Card.Content style={styles.content}>
          <Text
            variant="titleSmall"
            numberOfLines={2}
            style={[styles.title, { color: theme.colors.onSurface }]}
          >
            {movie.title}
          </Text>
          {movie.release_date && (
            <Text
              variant="bodySmall"
              style={[styles.releaseDate, { color: theme.colors.onSurfaceVariant }]}
            >
              {new Date(movie.release_date).getFullYear()}
            </Text>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginHorizontal: 8,
    marginVertical: 8,
  },
  card: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: CARD_HEIGHT * 0.75,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    margin: 0,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
  },
  ratingText: {
    marginLeft: 2,
    fontSize: 10,
    fontWeight: '600',
  },
  content: {
    padding: 12,
    height: CARD_HEIGHT * 0.25,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '600',
    lineHeight: 18,
    marginBottom: 4,
  },
  releaseDate: {
    fontSize: 12,
  },
});

export default MovieCard;