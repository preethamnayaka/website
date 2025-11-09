'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Star, ShoppingCart } from 'lucide-react'
import { Game } from '@/lib/data'
import { useStore } from '@/lib/store'

interface GameCardProps {
  game: Game
}

export default function GameCard({ game }: GameCardProps) {
  const addToCart = useStore(state => state.addToCart)
  const isInLibrary = useStore(state => state.isInLibrary(game.id))

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(game)
  }

  return (
    <Link href={`/game/${game.id}`} className="group">
      <div className="bg-dark-800 rounded-lg overflow-hidden hover:bg-dark-700 transition-all duration-300 hover:scale-105 hover:shadow-xl">
        {/* Image Container */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={game.images.cover}
            alt={game.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {game.discount && (
            <div className="absolute top-2 right-2 bg-primary-600 text-white px-2 py-1 text-sm font-bold rounded">
              -{game.discount}%
            </div>
          )}
          {isInLibrary && (
            <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 text-xs font-semibold rounded">
              OWNED
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1 group-hover:text-primary-400 transition-colors">
            {game.title}
          </h3>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {game.description}
          </p>

          {/* Rating and Genre */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm text-gray-300">{game.rating}</span>
              <span className="text-xs text-gray-500">({game.reviewCount})</span>
            </div>
            <span className="text-xs text-gray-400">{game.genre[0]}</span>
          </div>

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {game.originalPrice ? (
                <>
                  <span className="text-gray-400 line-through text-sm">
                    ${game.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-white font-bold">
                    ${game.price.toFixed(2)}
                  </span>
                </>
              ) : (
                <span className="text-white font-bold">
                  ${game.price.toFixed(2)}
                </span>
              )}
            </div>
            {!isInLibrary && (
              <button
                onClick={handleAddToCart}
                className="p-2 bg-primary-600 hover:bg-primary-700 rounded transition-colors"
                aria-label="Add to cart"
              >
                <ShoppingCart className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

