import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PasNetflix - Votre plateforme de streaming',
  description: 'Découvrez des milliers de films et séries',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {/* Navbar */}
        <nav className="fixed top-0 z-50 w-full border-b border-gray-800/50 bg-black/80 backdrop-blur-md">
          <div className="container mx-auto flex items-center justify-between px-6 py-4 lg:px-12">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-purple-600">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white transition-colors group-hover:text-red-500">
                PasNetflix
              </span>
            </Link>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-gray-300 transition-colors hover:text-white"
              >
                Accueil
              </Link>
              <Link
                href="/movies"
                className="text-gray-300 transition-colors hover:text-white"
              >
                Catalogue
              </Link>
              <Link
                href="/movies"
                className="rounded-lg bg-red-600 px-6 py-2 font-semibold text-white transition-all hover:bg-red-700"
              >
                Explorer
              </Link>
            </div>
          </div>
        </nav>

        {/* Ajouter un padding-top pour compenser la navbar fixe */}
        <div className="pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}