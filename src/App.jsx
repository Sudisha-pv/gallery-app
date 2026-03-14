import { useReducer, useEffect } from 'react';
import { favoriteReducer } from './reducer/favoriteReducer';
import Gallery from './components/Gallery';
import SearchBar from './components/SearchBar';
import './App.css';

const STORAGE_KEY = 'photoGalleryFavorites';

function App() {
  const loadFavorites = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const [favorites, dispatch] = useReducer(favoriteReducer, [], loadFavorites);
  const [searchQuery, setSearchQuery] = useReducer((_, v) => v, '');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.warn(e);
    }
  }, [favorites]);

  const handleToggleFavorite = (photoId) => {
    if (favorites.includes(photoId)) {
      dispatch({ type: 'REMOVE_FAVORITE', payload: photoId });
    } else {
      dispatch({ type: 'ADD_FAVORITE', payload: photoId });
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#f5f5f0' }}>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">
              Vibrant <span className="text-green-500 italic font-bold">Gallery</span>
            </span>
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={setSearchQuery} />
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-8 py-10">
        <Gallery
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          searchQuery={searchQuery}
        />
      </main>
    </div>
  );
}

export default App;
