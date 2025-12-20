import Link from 'next/link';
import Image from 'next/image';
import { getPopularMovies, getImageUrl } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';

export default async function Home() {
  // Récupération des films populaires pour la section
  const popularMovies = await getPopularMovies();
  const featuredMovie = popularMovies[0]; // Film principal du hero

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <Image
            src={getImageUrl(featuredMovie.backdrop_path, 'original')}
            alt={featuredMovie.title}
            fill
            className="object-cover"
            priority
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        {/* Contenu du Hero */}
        <div className="relative z-10 flex h-full items-center">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl">
              <h1 className="mb-4 text-5xl font-bold leading-tight text-white md:text-7xl">
                Bienvenue sur{' '}
                <span className="bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent">
                  PasNetflix
                </span>
              </h1>
              
              <p className="mb-8 text-xl text-gray-300 md:text-2xl">
                Des milliers de films et séries à découvrir. 
                Votre prochaine obsession vous attend.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/movies"
                  className="group relative overflow-hidden rounded-lg bg-red-600 px-8 py-4 text-center text-lg font-semibold text-white transition-all hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/50"
                >
                  <span className="relative z-10">Voir le catalogue</span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </Link>
                
                <Link
                  href="/movies"
                  className="rounded-lg border-2 border-white/30 bg-white/10 px-8 py-4 text-center text-lg font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/20"
                >
                  En savoir plus
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
          <svg className="h-8 w-8 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Section "Pourquoi PasNetflix ?" */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">
            Pourquoi PasNetflix ?
          </h2>
          <p className="mb-12 text-center text-xl text-gray-400">
            Une expérience de streaming incomparable
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Carte 1 */}
            <div className="group rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-red-600/20">
              <div className="mb-6 inline-block rounded-full bg-red-600/20 p-4">
                <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">
                Ultra Rapide
              </h3>
              <p className="text-gray-400">
                Streaming en haute qualité sans interruption. Profitez de vos films préférés instantanément.
              </p>
            </div>

            {/* Carte 2 */}
            <div className="group rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-600/20">
              <div className="mb-6 inline-block rounded-full bg-purple-600/20 p-4">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">
                Catalogue Riche
              </h3>
              <p className="text-gray-400">
                Des milliers de films et séries à explorer. De nouveaux contenus ajoutés chaque semaine.
              </p>
            </div>

            {/* Carte 3 */}
            <div className="group rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-blue-600/20">
              <div className="mb-6 inline-block rounded-full bg-blue-600/20 p-4">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-3 text-2xl font-bold text-white">
                Interface Immersive
              </h3>
              <p className="text-gray-400">
                Design moderne et intuitif. Trouvez facilement ce que vous cherchez et découvrez de nouveaux favoris.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section "Films Populaires" */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
            Films Populaires
          </h2>
          <p className="mb-12 text-xl text-gray-400">
            Les films les plus regardés en ce moment
          </p>

          {/* Grid des films */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {popularMovies.slice(0, 10).map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          {/* Bouton voir plus */}
          <div className="mt-12 text-center">
            <Link
              href="/movies"
              className="inline-block rounded-lg bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:shadow-lg"
            >
              Voir tous les films →
            </Link>
          </div>
        </div>
      </section>

      {/* Call To Action Final */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 p-12 text-center">
            {/* Effet de brillance */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="relative z-10">
              <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                Prêt à plonger dans l'univers du cinéma ?
              </h2>
              <p className="mb-8 text-xl text-white/90">
                Découvrez les films les plus tendances du moment
              </p>
              <Link
                href="/movies"
                className="inline-block rounded-lg bg-white px-8 py-4 text-lg font-semibold text-gray-900 transition-transform hover:scale-105 hover:shadow-2xl"
              >
                Explorer le catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer simple */}
      <footer className="border-t border-gray-800 py-8">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>© 2024 PasNetflix - Tous droits réservés</p>
          <p className="mt-2 text-sm">Projet pédagogique utilisant l'API TMDb</p>
        </div>
      </footer>
    </div>
  );
}