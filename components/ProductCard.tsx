'use client'

import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

interface ProductCardProps {
  product: {
    id: string
    name: string
    brand: string
    price: number
    originalPrice?: number
    image: string
    category: string
    rating: number
    reviewCount: number
    description: string
    benefits: string[]
  }
  onAddToCart: (id: string) => void
  inCart: boolean
}

export default function ProductCard({ product, onAddToCart, inCart }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Product Image */}
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 bg-gradient-to-br from-purple-100 to-pink-100 cursor-pointer">
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsWishlisted(!isWishlisted)
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:shadow-lg z-10"
          >
            <Heart
              className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            />
          </button>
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

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount.toLocaleString()})
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        </Link>

        {/* Benefits */}
        <div className="flex flex-wrap gap-2 mb-6">
          {product.benefits.map((benefit, index) => (
            <span
              key={index}
              className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full"
            >
              {benefit}
            </span>
          ))}
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through ml-2">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors ${
              inCart
                ? 'bg-green-100 text-green-700'
                : 'bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:shadow-lg'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {inCart ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}