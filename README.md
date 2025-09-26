# Movie App - React Native

A modern, cross-platform Movie App built with React Native CLI, featuring movie browsing, search, favorites management, and dark mode support.

## ✨ Features

### Core Features
- 🎬 **Browse Popular Movies** - Discover trending and popular movies
- 🔍 **Search Movies** - Search for movies by title with debounced input
- ❤️ **Favorites Management** - Save and manage your favorite movies locally
- 📱 **Movie Details** - View comprehensive movie information including ratings, genres, and overview
- 🎥 **Watch Trailers** - Direct links to YouTube trailers

### Technical Features
- 🌙 **Dark Mode Support** - Toggle between light and dark themes
- 📱 **Responsive Design** - Optimized for different screen sizes
- ⚡ **Performance Optimized** - FlatList with pagination and pull-to-refresh
- 🔄 **State Management** - Redux Toolkit for robust state management
- 💾 **Offline Storage** - AsyncStorage for favorites and theme preferences
- 🎨 **Material Design** - Modern UI with React Native Paper
- 🔒 **TypeScript** - Fully typed for better development experience

## 🏗️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **TypeScript** - Static type checking
- **Redux Toolkit** - State management
- **React Navigation** - Navigation and routing
- **React Native Paper** - Material Design components
- **AsyncStorage** - Local data persistence
- **Axios** - HTTP client for API requests
- **TMDb API** - Movie data source

## 🚀 Getting Started

### Prerequisites

- Node.js (>=18)
- React Native CLI
- iOS Simulator or Android Emulator
- TMDb API Key (free from [TheMovieDB.org](https://www.themoviedb.org/settings/api))

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **iOS Setup** (if targeting iOS)
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Configure API Key**
   - Sign up at [TMDb API](https://www.themoviedb.org/settings/api)
   - Get your free API key
   - Update `src/constants/api.ts`:
   ```typescript
   export const API_KEY = 'your_actual_api_key_here';
   ```

### Running the App

1. **Start Metro bundler**
   ```bash
   npx react-native start
   ```

2. **Run on iOS**
   ```bash
   npx react-native run-ios
   ```

3. **Run on Android**
   ```bash
   npx react-native run-android
   ```

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Common components (LoadingSpinner, ErrorMessage, etc.)
│   └── MovieCard.tsx    # Movie card component
├── constants/           # App constants and configuration
│   └── api.ts          # API configuration and endpoints
├── navigation/          # Navigation setup
│   └── AppNavigator.tsx # Main navigation configuration
├── screens/            # Screen components
│   ├── HomeScreen.tsx       # Popular movies listing
│   ├── SearchScreen.tsx     # Movie search functionality
│   ├── FavoritesScreen.tsx  # Favorites management
│   └── MovieDetailsScreen.tsx # Movie details view
├── services/           # API services and utilities
│   └── movieService.ts # TMDb API integration
├── store/              # Redux store setup
│   ├── slices/         # Redux slices
│   │   ├── moviesSlice.ts    # Movies state management
│   │   ├── favoritesSlice.ts # Favorites state management
│   │   └── appSlice.ts       # App-level state (theme)
│   └── index.ts        # Store configuration
└── types/              # TypeScript type definitions
    └── index.ts        # All app types and interfaces
```

## 🏛️ Architecture

### State Management
- **Redux Toolkit** for global state management
- **AsyncStorage** for data persistence
- **Slice-based architecture** for modular state management

### Navigation
- **Stack Navigator** for main navigation flow
- **Bottom Tab Navigator** for main app sections
- **Type-safe navigation** with TypeScript

### API Integration
- **Axios** for HTTP requests
- **Interceptors** for error handling
- **Utility functions** for data formatting

### Component Architecture
- **Functional components** with React hooks
- **TypeScript interfaces** for prop typing
- **Reusable components** for consistency

## 🔧 Important Setup Note

**⚠️ REQUIRED: API Key Configuration**

Before running the app, you MUST obtain a free API key from The Movie Database (TMDb):

1. Visit [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Create a free account and request an API key
3. Replace `'your_tmdb_api_key_here'` in `src/constants/api.ts` with your actual API key

Without a valid API key, the app will not be able to fetch movie data.

## 🧪 Testing

The app includes comprehensive error handling:
- Network error handling
- API error responses
- Loading states
- Empty states
- Retry mechanisms

## 🔮 Future Enhancements

Potential improvements for the app:
- User authentication and cloud sync
- Movie recommendations
- Offline movie caching
- Social features (sharing, reviews)
- Advanced filtering and sorting
- Multi-language support
- Push notifications for new releases

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler port in use**
   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

4. **API key not working**
   - Ensure you've activated your TMDb API key
   - Check that the key is correctly placed in `api.ts`

## 👨‍💻 Development

This app demonstrates:
- Modern React Native development practices
- Production-ready architecture patterns
- Clean code and TypeScript usage
- User experience best practices
- Performance optimization techniques
