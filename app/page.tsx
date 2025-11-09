import Hero from '@/components/Hero'
import FeaturedGames from '@/components/FeaturedGames'
import CategoryBrowse from '@/components/CategoryBrowse'
import TrendingGames from '@/components/TrendingGames'

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedGames />
      <TrendingGames />
      <CategoryBrowse />
    </div>
  )
}

