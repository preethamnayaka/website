import { getTrendingGames } from '@/lib/data'
import GameCard from './GameCard'

export default function TrendingGames() {
  const trendingGames = getTrendingGames()

  return (
    <section className="py-12 bg-dark-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">Trending Now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {trendingGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

