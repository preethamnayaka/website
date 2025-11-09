'use client'

import { useStore } from '@/lib/store'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogOut, User as UserIcon } from 'lucide-react'

export default function ProfilePage() {
  const user = useStore(state => state.user)
  const setUser = useStore(state => state.setUser)
  const router = useRouter()

  if (!user) {
    router.push('/login')
    return null
  }

  const handleLogout = () => {
    setUser(null)
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-dark-900 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Profile</h1>

        <div className="bg-dark-800 rounded-lg p-8">
          <div className="flex items-center space-x-6 mb-8">
            <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center">
              <UserIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-gray-400">{user.email}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Account Information</h3>
              <div className="bg-dark-700 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Email</span>
                  <span className="text-white">{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Games in Library</span>
                  <span className="text-white">{user.library.length}</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-4">
              <Link
                href="/library"
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
              >
                View Library
              </Link>
              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors flex items-center space-x-2"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

