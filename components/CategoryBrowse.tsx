'use client'

import Link from 'next/link'
import { categories } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

export default function CategoryBrowse() {
  return (
    <section className="py-12 bg-dark-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Browse by Category</h2>
          <Link
            href="/store"
            className="flex items-center space-x-2 text-primary-400 hover:text-primary-300 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.slice(1).map((category) => (
            <Link
              key={category}
              href={`/store?category=${category}`}
              className="bg-dark-800 hover:bg-dark-700 p-6 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <span className="text-white font-semibold">{category}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

