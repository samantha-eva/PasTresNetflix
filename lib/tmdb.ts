import { Movie, MovieDetails, TMDbResponse } from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL;

export const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

// Fonction helper pour construire l'URL des images
export const getImageUrl = (path: string | null, size: string = 'w500'): string => {
  if (!path) return '/placeholder.jpg'; // Image par défaut si pas de poster
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Récupérer les films populaires
export const getPopularMovies = async (): Promise<Movie[]> => {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=1`,
    { next: { revalidate: 3600 } } // Cache pendant 1 heure
  );
  
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des films populaires');
  }
  
  const data: TMDbResponse = await response.json();
  return data.results;
};

// Rechercher des films
export const searchMovies = async (query: string, page: number = 1): Promise<TMDbResponse> => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=fr-FR&query=${encodeURIComponent(query)}&page=${page}`
  );
  
  if (!response.ok) {
    throw new Error('Erreur lors de la recherche de films');
  }
  
  return response.json();
};

// Découvrir des films avec filtres
export const discoverMovies = async (
  page: number = 1,
  minRating?: number,
  sortBy: string = 'popularity.desc'
): Promise<TMDbResponse> => {
  let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=fr-FR&page=${page}&sort_by=${sortBy}`;
  
  if (minRating) {
    url += `&vote_average.gte=${minRating}`;
  }
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des films');
  }
  
  return response.json();
};

// Récupérer les détails d'un film (pour la page détail - bonus)
export const getMovieDetails = async (id: number): Promise<MovieDetails> => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=fr-FR`
  );
  
  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des détails du film');
  }
  
  return response.json();
};