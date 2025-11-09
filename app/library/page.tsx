'use client'

import { useStore } from '@/lib/store'
import { getGameById } from '@/lib/data'
import GameCard from '@/components/GameCard'
import { Play, Search } from 'lucide-react'
import { useState } from 'react'

export default function LibraryPage() {
  const user = useStore(state => state.user)
  const [searchQuery, setSearchQuery] = useState('')

  if (!user) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Sign In Required</h1>
          <p className="text-gray-400 mb-6">Please sign in to view your game library.</p>
          <a
            href="/login"
            className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    )
  }

  const libraryGames = user.library
    .map((gameId) => getGameById(gameId))
    .filter((game): game is NonNullable<typeof game> => game !== undefined)
    .filter((game) =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    <div className="min-h-screen bg-dark-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">My Library</h1>
          <p className="text-gray-400">
            {libraryGames.length} game{libraryGames.length !== 1 ? 's' : ''} in your library
          </p>
        </div>

        {/* Search */}
        {libraryGames.length > 0 && (
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search your library..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        )}

        {/* Library Games */}
        {libraryGames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {libraryGames.map((game) => (
              <div key={game.id} className="relative group">
                <GameCard game={game} />
                <div className="absolute inset-0 bg-dark-900/80 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <button className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Play</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl mb-6">Your library is empty</p>
            <a
              href="/store"
              className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
            >
              Browse Store
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

