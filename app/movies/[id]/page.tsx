import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getMovieDetails, getImageUrl } from '@/lib/tmdb';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  let movie;
  try {
    movie = await getMovieDetails(Number(id));
  } catch (error) {
    console.error('Error fetching movie:', error);
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      {/* Hero avec backdrop */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <Image
          src={getImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        {/* Overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Contenu principal */}
      <div className="container mx-auto px-6 lg:px-12">
        <div className="relative -mt-40 z-10">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Poster */}
            <div className="flex-shrink-0">
              <div className="relative h-[450px] w-[300px] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={getImageUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Informations */}
            <div className="flex-1">
              {/* Titre */}
              <h1 className="mb-2 text-5xl font-bold text-white">
                {movie.title}
              </h1>

              {/* Tagline */}
              {movie.tagline && (
                <p className="mb-6 text-xl italic text-gray-400">
                  "{movie.tagline}"
                </p>
              )}

              {/* Métadonnées */}
              <div className="mb-6 flex flex-wrap items-center gap-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-lg font-semibold">
                    {movie.vote_average.toFixed(1)}/10
                  </span>
                  <span className="text-sm text-gray-500">
                    ({movie.vote_count} votes)
                  </span>
                </div>

                <span className="text-gray-500">•</span>

                <span>
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </span>

                {movie.runtime && (
                  <>
                    <span className="text-gray-500">•</span>
                    <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}min</span>
                  </>
                )}
              </div>

              {/* Genres */}
              <div className="mb-6 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full bg-red-600/20 px-4 py-1 text-sm font-medium text-red-400"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              {/* Synopsis */}
              <div className="mb-8">
                <h2 className="mb-3 text-2xl font-bold text-white">Synopsis</h2>
                <p className="text-lg leading-relaxed text-gray-300">
                  {movie.overview || 'Aucun synopsis disponible.'}
                </p>
              </div>

              {/* Informations supplémentaires */}
              <div className="grid gap-4 sm:grid-cols-2">
                {movie.budget > 0 && (
                  <div className="rounded-lg bg-gray-800/50 p-4">
                    <h3 className="mb-1 text-sm font-medium text-gray-400">Budget</h3>
                    <p className="text-xl font-semibold text-white">
                      ${(movie.budget / 1000000).toFixed(1)}M
                    </p>
                  </div>
                )}

                {movie.revenue > 0 && (
                  <div className="rounded-lg bg-gray-800/50 p-4">
                    <h3 className="mb-1 text-sm font-medium text-gray-400">Recettes</h3>
                    <p className="text-xl font-semibold text-white">
                      ${(movie.revenue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                )}

                <div className="rounded-lg bg-gray-800/50 p-4">
                  <h3 className="mb-1 text-sm font-medium text-gray-400">Popularité</h3>
                  <p className="text-xl font-semibold text-white">
                    {movie.popularity.toFixed(0)}
                  </p>
                </div>
              </div>

              {/* Bouton retour */}
              <div className="mt-8">
                <Link
                  href="/movies"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Retour au catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Espace en bas */}
      <div className="h-20" />
    </div>
  );
}