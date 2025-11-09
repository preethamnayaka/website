'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeaturedGames } from '@/lib/data'

export default function Hero() {
  const featuredGame = getFeaturedGames()[0]

  if (!featuredGame) return null

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${featuredGame.images.cover})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl">
          {featuredGame.discount && (
            <div className="inline-block mb-4 px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded">
              {featuredGame.discount}% OFF
            </div>
          )}
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            {featuredGame.title}
          </h1>
          <p className="text-xl text-gray-300 mb-6 line-clamp-3">
            {featuredGame.longDescription}
          </p>
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400 text-xl">★</span>
              <span className="text-white font-semibold">{featuredGame.rating}</span>
              <span className="text-gray-400">({featuredGame.reviewCount})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredGame.genre.slice(0, 2).map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 bg-dark-800/50 text-gray-300 text-sm rounded"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href={`/game/${featuredGame.id}`}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2"
            >
              <span>View Game</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            {featuredGame.originalPrice && (
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 line-through">
                  ${featuredGame.originalPrice.toFixed(2)}
                </span>
                <span className="text-2xl font-bold text-white">
                  ${featuredGame.price.toFixed(2)}
                </span>
              </div>
            )}
            {!featuredGame.originalPrice && (
              <span className="text-2xl font-bold text-white">
                ${featuredGame.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

