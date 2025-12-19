'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Product {
  id: string
  name: string
  brand: string
  price: number
  category: string
  rating: number
  description: string
}

const recommendedProducts: Product[] = [
  {
    id: '7',
    name: 'Vitamin C Brightening Serum',
    brand: 'Paula\'s Choice',
    price: 42.00,
    category: 'Serum',
    rating: 4.9,
    description: 'Potent vitamin C serum for brighter, more even skin tone.'
  },
  {
    id: '8',
    name: 'Hydrating Hyaluronic Acid',
    brand: 'The Ordinary',
    price: 9.90,
    category: 'Serum',
    rating: 4.7,
    description: 'Pure hyaluronic acid for intense hydration.'
  },
  {
    id: '9',
    name: 'Retinol Renewal Cream',
    brand: 'CeraVe',
    price: 24.99,
    category: 'Moisturizer',
    rating: 4.6,
    description: 'Gentle retinol cream for anti-aging benefits.'
  }
]

export default function ProductRecommendation() {
  const [cart, setCart] = useState<Set<string>>(new Set())

  const addToCart = (productId: string) => {
    setCart(prev => {
      const newCart = new Set(prev)
      newCart.add(productId)
      return newCart
    })
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {recommendedProducts.map((product) => (
        <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
          {/* Product Image */}
          <Link href={`/products/${product.id}`}>
            <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 cursor-pointer">
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-purple-600 text-sm font-medium px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>
          </Link>

          {/* Product Info */}
          <div className="p-6">
            <Link href={`/products/${product.id}`} className="block hover:no-underline">
              <div className="mb-3">
                <span className="text-sm text-gray-500">{product.brand}</span>
                <h3 className="font-semibold text-gray-900 text-lg line-clamp-1 hover:text-purple-600">
                  {product.name}
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
            </Link>

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              </div>
              <button
                onClick={() => addToCart(product.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors ${
                  cart.has(product.id)
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:shadow-lg'
                }`}
              >
                <span className="text-sm">{cart.has(product.id) ? 'Added' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}