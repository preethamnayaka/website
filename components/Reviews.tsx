'use client'

import { useState } from 'react'
import { getReviewsByGameId, Review } from '@/lib/reviews'
import { Star, ThumbsUp } from 'lucide-react'
import { useStore } from '@/lib/store'

interface ReviewsProps {
  gameId: string
}

export default function Reviews({ gameId }: ReviewsProps) {
  const [showForm, setShowForm] = useState(false)
  const [rating, setRating] = useState(5)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const user = useStore(state => state.user)
  const reviews = getReviewsByGameId(gameId)
  const [localReviews, setLocalReviews] = useState(reviews)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      alert('Please sign in to leave a review')
      return
    }

    const newReview: Review = {
      id: Date.now().toString(),
      gameId,
      userId: user.id,
      userName: user.name,
      rating,
      title,
      content,
      helpful: 0,
      date: new Date().toISOString().split('T')[0],
    }

    setLocalReviews([newReview, ...localReviews])
    setTitle('')
    setContent('')
    setRating(5)
    setShowForm(false)
  }

  const handleHelpful = (reviewId: string) => {
    setLocalReviews(
      localReviews.map((review) =>
        review.id === reviewId
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Reviews</h2>
        {user && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            {showForm ? 'Cancel' : 'Write Review'}
          </button>
        )}
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-dark-800 rounded-lg p-6 mb-6">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Rating</label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="review-title" className="block text-sm font-medium mb-2">
              Title
            </label>
            <input
              id="review-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Review title"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="review-content" className="block text-sm font-medium mb-2">
              Review
            </label>
            <textarea
              id="review-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={4}
              className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Share your thoughts..."
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            Submit Review
          </button>
        </form>
      )}

      {/* Reviews List */}
      {localReviews.length > 0 ? (
        <div className="space-y-6">
          {localReviews.map((review) => (
            <div key={review.id} className="bg-dark-800 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="font-semibold text-white">{review.userName}</span>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{review.title}</h3>
                </div>
                <span className="text-sm text-gray-400">
                  {new Date(review.date).toLocaleDateString()}
                </span>
              </div>

              <p className="text-gray-300 mb-4">{review.content}</p>

              <button
                onClick={() => handleHelpful(review.id)}
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Helpful ({review.helpful})</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-dark-800 rounded-lg">
          <p className="text-gray-400">No reviews yet. Be the first to review!</p>
        </div>
      )}
    </div>
  )
}

