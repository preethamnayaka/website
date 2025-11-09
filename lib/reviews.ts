export interface Review {
  id: string
  gameId: string
  userId: string
  userName: string
  rating: number
  title: string
  content: string
  helpful: number
  date: string
}

export const reviews: Review[] = [
  {
    id: '1',
    gameId: '1',
    userId: 'user1',
    userName: 'GamerPro123',
    rating: 5,
    title: 'Amazing Cyberpunk Experience!',
    content: 'This game exceeded all my expectations. The graphics are stunning, the story is engaging, and the gameplay is smooth. Highly recommended!',
    helpful: 45,
    date: '2024-01-20',
  },
  {
    id: '2',
    gameId: '1',
    userId: 'user2',
    userName: 'CyberFan',
    rating: 4,
    title: 'Great game with minor issues',
    content: 'Really enjoyed the cyberpunk atmosphere and the hacking mechanics. Some bugs here and there, but overall a solid experience.',
    helpful: 23,
    date: '2024-01-22',
  },
  {
    id: '3',
    gameId: '2',
    userId: 'user3',
    userName: 'FantasyLover',
    rating: 5,
    title: 'Best RPG I\'ve played this year',
    content: 'The magic system is incredible, and the world feels alive. Spent 100+ hours and still discovering new things!',
    helpful: 67,
    date: '2024-02-25',
  },
  {
    id: '4',
    gameId: '3',
    userId: 'user4',
    userName: 'SpeedRacer',
    rating: 4,
    title: 'Solid racing game',
    content: 'Good graphics and physics. The car customization is great. Could use more tracks though.',
    helpful: 12,
    date: '2024-03-15',
  },
]

export function getReviewsByGameId(gameId: string): Review[] {
  return reviews.filter(review => review.gameId === gameId)
}

export function getAverageRating(gameId: string): number {
  const gameReviews = getReviewsByGameId(gameId)
  if (gameReviews.length === 0) return 0
  const sum = gameReviews.reduce((acc, review) => acc + review.rating, 0)
  return sum / gameReviews.length
}

