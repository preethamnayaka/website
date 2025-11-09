import { getFeaturedGames } from '@/lib/data'
import GameCard from './GameCard'

export default function FeaturedGames() {
  const featuredGames = getFeaturedGames()

  return (
    <section className="py-12 bg-dark-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Featured Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

