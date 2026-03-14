import { useMemo, useCallback } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import PhotoCard from './PhotoCard';

const Gallery = ({ favorites, onToggleFavorite, searchQuery }) => {
  const { photos, loading, error } = useFetchPhotos();

  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [photos, searchQuery]);

  const handleToggle = useCallback((id) => {
    onToggleFavorite(id);
  }, [onToggleFavorite]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-green-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-500 text-sm">Loading photos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {filteredPhotos.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPhotos.map(photo => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavorite={favorites.includes(photo.id)}
              onToggleFavorite={handleToggle}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500">No photos found for "{searchQuery}"</p>
        </div>
      )}
    </div>
  );
};

export default Gallery;
