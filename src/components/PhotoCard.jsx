const PhotoCard = ({ photo, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
      {/* Image - overflow hidden only on image container */}
      <div className="relative aspect-square overflow-hidden rounded-t-2xl">
        <img
          src={photo.imageUrl}
          alt={photo.altText}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <button
          onClick={() => onToggleFavorite(photo.id)}
          className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-md hover:scale-110 transition-transform"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? (
            <svg className="w-4 h-4 text-red-500 fill-current" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          ) : (
            <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          )}
        </button>
      </div>

      {/* Author name */}
      <div className="px-4 py-3 rounded-b-2xl bg-white">
        <p className="text-gray-900 font-semibold text-sm">{photo.author}</p>
      </div>
    </div>
  );
};

export default PhotoCard;
