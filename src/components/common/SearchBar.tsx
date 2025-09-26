import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Searchbar, useTheme } from 'react-native-paper';
import { SearchBarProps } from '../../types';

const DEBOUNCE_DELAY = 500; // 500ms debounce delay

const SearchBar: React.FC<SearchBarProps> = ({
  onSearchTextChange,
  placeholder = 'Search movies...',
  value,
}) => {
  const theme = useTheme();
  const [localValue, setLocalValue] = useState(value);

  // Debounce function
  const debounce = useCallback((func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(null, args), delay);
    };
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchText: string) => {
      onSearchTextChange(searchText);
    }, DEBOUNCE_DELAY),
    [onSearchTextChange]
  );

  // Handle text change
  const handleTextChange = (text: string) => {
    setLocalValue(text);
    debouncedSearch(text);
  };

  // Sync with external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder={placeholder}
        onChangeText={handleTextChange}
        value={localValue}
        style={[
          styles.searchbar,
          {
            backgroundColor: theme.colors.surfaceVariant,
          },
        ]}
        inputStyle={{ color: theme.colors.onSurface }}
        placeholderTextColor={theme.colors.onSurfaceVariant}
        iconColor={theme.colors.onSurfaceVariant}
        elevation={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchbar: {
    elevation: 2,
    borderRadius: 12,
  },
});

export default SearchBar;