import { useState, useEffect } from 'react';

const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://picsum.photos/v2/list?limit=30');

        if (!response.ok) {
          throw new Error('Failed to fetch photos from the server.');
        }

        const data = await response.json();
        
        const normalizedPhotos = data.map(photo => ({
          id: photo.id.toString(),
          imageUrl: photo.download_url,
          author: photo.author,
          altText: `Photo by ${photo.author}`
        }));

        setPhotos(normalizedPhotos);
        setError(null);
      } catch (err) {
        setError(err.message || 'Unable to load photos. Please check your internet connection.');
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  return { photos, loading, error };
};

export default useFetchPhotos;
