'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useStore } from '@/lib/store'
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function CartPage() {
  const cart = useStore(state => state.cart)
  const removeFromCart = useStore(state => state.removeFromCart)
  const clearCart = useStore(state => state.clearCart)
  const router = useRouter()

  const total = cart.reduce((sum, item) => sum + item.game.price * item.quantity, 0)

  const user = useStore(state => state.user)
  const addToLibrary = useStore(state => state.addToLibrary)

  const handleCheckout = () => {
    if (!user) {
      router.push('/login')
      return
    }
    
    // Add all games to library
    cart.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addToLibrary(item.game.id)
      }
    })
    
    // Simulate checkout - in a real app, this would process payment
    alert('Purchase successful! Games added to your library.')
    clearCart()
    router.push('/library')
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-6">Start adding games to your cart!</p>
          <Link
            href="/store"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Browse Store</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Shopping Cart</h1>
          <button
            onClick={clearCart}
            className="text-gray-400 hover:text-white transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.game.id}
                className="bg-dark-800 rounded-lg p-6 flex flex-col md:flex-row gap-6"
              >
                <Link href={`/game/${item.game.id}`} className="flex-shrink-0">
                  <div className="relative w-full md:w-32 h-48 md:h-24 overflow-hidden rounded-lg">
                    <Image
                      src={item.game.images.cover}
                      alt={item.game.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <Link
                      href={`/game/${item.game.id}`}
                      className="text-xl font-semibold hover:text-primary-400 transition-colors mb-2"
                    >
                      {item.game.title}
                    </Link>
                    <p className="text-gray-400 text-sm mb-2">{item.game.developer}</p>
                    <div className="flex items-center space-x-2">
                      {item.game.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">
                          ${item.game.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-white font-semibold">
                        ${item.game.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400">Quantity:</span>
                      <span className="text-white font-semibold">{item.quantity}</span>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.game.id)}
                      className="p-2 text-red-400 hover:text-red-300 transition-colors"
                      aria-label="Remove from cart"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-bold text-white">
                    ${(item.game.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-dark-800 rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="border-t border-dark-700 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors mb-4"
              >
                Proceed to Checkout
              </button>

              <Link
                href="/store"
                className="block text-center text-gray-400 hover:text-white transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

