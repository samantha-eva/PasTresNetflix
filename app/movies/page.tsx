'use client';

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Movie } from '@/types/movie';
import { searchMovies, discoverMovies } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [page, setPage] = useState(1);
  
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Focus automatique sur le champ de recherche au chargement
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Fetch des films avec gestion de la recherche et des filtres
  const fetchMovies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let data;
      if (searchQuery.trim()) {
        data = await searchMovies(searchQuery, page);
      } else {
        data = await discoverMovies(page, minRating || undefined, sortBy);
      }

      setMovies(data.results);
    } catch (err) {
      setError('Impossible de charger les films. Veuillez réessayer.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, page, minRating, sortBy]);

  // Recharger les films quand les dépendances changent
  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Handler pour la recherche avec debounce simple
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1); // Reset à la page 1 lors d'une nouvelle recherche
  }, []);

  // Handler pour le filtre de note
  const handleRatingChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setMinRating(Number(e.target.value));
    setPage(1);
  }, []);

  // Handler pour le tri
  const handleSortChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setPage(1);
  }, []);

  // Filtrer les films par note (optimisé avec useMemo)
  const filteredMovies = useMemo(() => {
    if (!minRating) return movies;
    return movies.filter((movie) => movie.vote_average >= minRating);
  }, [movies, minRating]);

  // Reset des filtres
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setMinRating(0);
    setSortBy('popularity.desc');
    setPage(1);
    searchInputRef.current?.focus();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      <div className="container mx-auto px-6 py-12 lg:px-12">
        {/* En-tête */}
        <div className="mb-12">
          <h1 className="mb-4 text-5xl font-bold text-white md:text-6xl">
            Catalogue de{' '}
            <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
              Films
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            Explorez notre collection de milliers de films
          </p>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="mb-8 space-y-4 rounded-2xl bg-gray-800/50 p-6 backdrop-blur-sm">
          {/* Recherche */}
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Rechercher un film..."
              className="w-full rounded-lg border border-gray-700 bg-gray-900/50 py-3 pl-12 pr-4 text-white placeholder-gray-500 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/50"
            />
          </div>

          {/* Filtres */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-gray-400">
                Note minimum
              </label>
              <select
                value={minRating}
                onChange={handleRatingChange}
                className="w-full rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/50"
              >
                <option value="0">Toutes les notes</option>
                <option value="5">5+ ⭐</option>
                <option value="6">6+ ⭐</option>
                <option value="7">7+ ⭐</option>
                <option value="8">8+ ⭐</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="mb-2 block text-sm font-medium text-gray-400">
                Trier par
              </label>
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="w-full rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-white focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/50"
              >
                <option value="popularity.desc">Popularité (décroissant)</option>
                <option value="popularity.asc">Popularité (croissant)</option>
                <option value="vote_average.desc">Note (décroissant)</option>
                <option value="vote_average.asc">Note (croissant)</option>
                <option value="release_date.desc">Date de sortie (récent)</option>
                <option value="release_date.asc">Date de sortie (ancien)</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="rounded-lg bg-gray-700 px-6 py-2 font-medium text-white transition-colors hover:bg-gray-600"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>

        {/* État de chargement */}
        {loading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-gray-700 border-t-red-600" />
              <p className="text-xl text-gray-400">Chargement des films...</p>
            </div>
          </div>
        )}

        {/* État d'erreur */}
        {error && !loading && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="rounded-2xl bg-red-900/20 p-8 text-center">
              <svg className="mx-auto mb-4 h-16 w-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="mb-4 text-xl text-white">{error}</p>
              <button
                onClick={fetchMovies}
                className="rounded-lg bg-red-600 px-6 py-2 font-medium text-white transition-colors hover:bg-red-700"
              >
                Réessayer
              </button>
            </div>
          </div>
        )}

        {/* Aucun résultat */}
        {!loading && !error && filteredMovies.length === 0 && (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
              <svg className="mx-auto mb-4 h-16 w-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="mb-2 text-xl text-white">Aucun film trouvé</p>
              <p className="text-gray-400">Essayez de modifier vos critères de recherche</p>
            </div>
          </div>
        )}

        {/* Grid des films */}
        {!loading && !error && filteredMovies.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {/* Informations */}
            <div className="mt-8 text-center text-gray-400">
              <p>{filteredMovies.length} film{filteredMovies.length > 1 ? 's' : ''} trouvé{filteredMovies.length > 1 ? 's' : ''}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}