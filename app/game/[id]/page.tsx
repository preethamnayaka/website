'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getGameById, games } from '@/lib/data'
import { Star, ShoppingCart, Play, ArrowLeft, Check } from 'lucide-react'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import Reviews from '@/components/Reviews'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function GameDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const game = getGameById(id)
  const addToCart = useStore(state => state.addToCart)
  const isInLibrary = useStore(state => state.isInLibrary(id))
  const addToLibrary = useStore(state => state.addToLibrary)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!game) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
          <Link
            href="/store"
            className="text-primary-400 hover:text-primary-300"
          >
            Return to Store
          </Link>
        </div>
      </div>
    )
  }

  const similarGames = games
    .filter((g) => g.id !== game.id && g.genre.some((genre) => game.genre.includes(genre)))
    .slice(0, 4)

  const handlePurchase = () => {
    if (isInLibrary) {
      // Already owned
      return
    }
    addToCart(game)
  }

  const handleAddToLibrary = () => {
    addToLibrary(id)
  }

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <Image
          src={game.images.screenshots[selectedImage] || game.images.cover}
          alt={game.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/60 to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-end pb-8">
          <Link
            href="/store"
            className="absolute top-8 left-4 flex items-center space-x-2 text-white hover:text-primary-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Store</span>
          </Link>

          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4 text-white">{game.title}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="text-white font-semibold">{game.rating}</span>
                <span className="text-gray-400">({game.reviewCount} reviews)</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-gray-300">{game.developer}</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {game.genre.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 bg-dark-800/50 text-gray-300 text-sm rounded"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Screenshots */}
            {game.images.screenshots.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {game.images.screenshots.map((screenshot, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className="relative aspect-video overflow-hidden rounded-lg hover:opacity-80 transition-opacity"
                    >
                      <Image
                        src={screenshot}
                        alt={`${game.title} screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold mb-4">About This Game</h2>
              <p className="text-gray-300 leading-relaxed">{game.longDescription}</p>
            </div>

            {/* System Requirements */}
            <div>
              <h2 className="text-2xl font-bold mb-4">System Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-800 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4 text-primary-400">Minimum</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><strong>OS:</strong> {game.systemRequirements.minimum.os}</li>
                    <li><strong>Processor:</strong> {game.systemRequirements.minimum.processor}</li>
                    <li><strong>Memory:</strong> {game.systemRequirements.minimum.memory}</li>
                    <li><strong>Graphics:</strong> {game.systemRequirements.minimum.graphics}</li>
                    <li><strong>Storage:</strong> {game.systemRequirements.minimum.storage}</li>
                  </ul>
                </div>
                <div className="bg-dark-800 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4 text-primary-400">Recommended</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><strong>OS:</strong> {game.systemRequirements.recommended.os}</li>
                    <li><strong>Processor:</strong> {game.systemRequirements.recommended.processor}</li>
                    <li><strong>Memory:</strong> {game.systemRequirements.recommended.memory}</li>
                    <li><strong>Graphics:</strong> {game.systemRequirements.recommended.graphics}</li>
                    <li><strong>Storage:</strong> {game.systemRequirements.recommended.storage}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <Reviews gameId={game.id} />

            {/* Similar Games */}
            {similarGames.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Similar Games</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {similarGames.map((similarGame) => (
                    <Link
                      key={similarGame.id}
                      href={`/game/${similarGame.id}`}
                      className="group"
                    >
                      <div className="relative aspect-video overflow-hidden rounded-lg mb-2">
                        <Image
                          src={similarGame.images.cover}
                          alt={similarGame.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <h3 className="text-sm font-semibold group-hover:text-primary-400 transition-colors">
                        {similarGame.title}
                      </h3>
                      <p className="text-xs text-gray-400">${similarGame.price.toFixed(2)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-dark-800 rounded-lg p-6">
              {game.discount && (
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-gray-400 line-through text-lg">
                      ${game.originalPrice?.toFixed(2)}
                    </span>
                    <span className="bg-primary-600 text-white px-2 py-1 text-sm font-bold rounded">
                      -{game.discount}%
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-white">
                    ${game.price.toFixed(2)}
                  </div>
                </div>
              )}
              {!game.discount && (
                <div className="text-3xl font-bold text-white mb-4">
                  ${game.price.toFixed(2)}
                </div>
              )}

              {isInLibrary ? (
                <div className="space-y-4">
                  <button
                    className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2"
                    disabled
                  >
                    <Check className="w-5 h-5" />
                    <span>In Library</span>
                  </button>
                  <button className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Play Now</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={handlePurchase}
                  className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
              )}

              <div className="mt-6 pt-6 border-t border-dark-700 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Developer</span>
                  <span className="text-white">{game.developer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Publisher</span>
                  <span className="text-white">{game.publisher}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Release Date</span>
                  <span className="text-white">
                    {new Date(game.releaseDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Genre</span>
                  <span className="text-white">{game.genre.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

