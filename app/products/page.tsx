'use client'

import { Filter, Star, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'

const categories = ['All', 'Cleansers', 'Moisturizers', 'Serums', 'Sunscreen', 'Masks', 'Toners']
const brands = ['CeraVe', 'La Roche-Posay', 'The Ordinary', 'Kiehl\'s', 'Paula\'s Choice', 'Neutrogena']

interface Product {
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

const products: Product[] = [
  {
    id: '1',
    name: 'Oil Control Moisturizer SPF 30',
    brand: 'La Roche-Posay',
    price: 29.99,
    originalPrice: 34.99,
    image: '/placeholder-product-1.jpg',
    category: 'Moisturizer',
    rating: 4.8,
    reviewCount: 1243,
    description: 'Oil-free moisturizer with SPF 30 protection. Perfect for oily and acne-prone skin.',
    benefits: ['Oil Control', 'SPF Protection', 'Non-Comedogenic']
  },
  {
    id: '2',
    name: 'Salicylic Acid Cleanser',
    brand: 'CeraVe',
    price: 16.99,
    image: '/placeholder-product-2.jpg',
    category: 'Cleanser',
    rating: 4.6,
    reviewCount: 2890,
    description: 'Gentle foaming cleanser with 2% salicylic acid for acne-prone skin.',
    benefits: ['Acne Treatment', 'Pore Cleansing', 'pH Balanced']
  },
  {
    id: '3',
    name: 'Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    price: 12.90,
    image: '/placeholder-product-3.jpg',
    category: 'Serum',
    rating: 4.7,
    reviewCount: 4567,
    description: 'High-strength vitamin and mineral formula for blemish and congestion-prone skin.',
    benefits: ['Oil Regulation', 'Pore Refining', 'Blemish Control']
  },
  {
    id: '4',
    name: 'Rare Earth Deep Pore Cleansing Mask',
    brand: 'Kiehl\'s',
    price: 34.00,
    image: '/placeholder-product-4.jpg',
    category: 'Mask',
    rating: 4.5,
    reviewCount: 890,
    description: 'Deep cleansing clay mask that helps draw out impurities and excess oil.',
    benefits: ['Deep Cleansing', 'Oil Absorption', 'Pore Minimizing']
  },
  {
    id: '5',
    name: 'Ultra-Light Daily UV Defense SPF 50',
    brand: 'Paula\'s Choice',
    price: 38.00,
    originalPrice: 42.00,
    image: '/placeholder-product-5.jpg',
    category: 'Sunscreen',
    rating: 4.9,
    reviewCount: 1567,
    description: 'Weightless, fluid sunscreen that provides superior broad-spectrum protection.',
    benefits: ['Broad Spectrum', 'Lightweight', 'Non-Greasy']
  },
  {
    id: '6',
    name: 'Hydrating Facial Toner',
    brand: 'Neutrogena',
    price: 14.99,
    image: '/placeholder-product-6.jpg',
    category: 'Toner',
    rating: 4.4,
    reviewCount: 2345,
    description: 'Alcohol-free toner that hydrates and refreshes skin without stripping.',
    benefits: ['Hydrating', 'Alcohol-Free', 'pH Balancing']
  }
]

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [cart, setCart] = useState<Set<string>>(new Set())

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  const addToCart = (productId: string) => {
    setCart(prev => {
      const newCart = new Set(prev)
      newCart.add(productId)
      return newCart
    })
  }

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'All' && product.category !== selectedCategory) return false
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false
    return true
  })

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">Skincare Products</h1>
        <p className="text-xl opacity-90">Expert-recommended products for your skin type</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Filters</h2>
              <Filter className="w-5 h-5 text-gray-600" />
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h3 className="font-medium text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left px-4 py-3 rounded-xl transition-colors ${
                      selectedCategory === category
                        ? 'bg-purple-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="font-medium text-gray-900 mb-4">Brands</h3>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-5 h-5 text-purple-600 rounded"
                    />
                    <span className="text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedCategory('All')
                setSelectedBrands([])
              }}
              className="w-full mt-8 text-purple-600 hover:text-purple-700 font-medium"
            >
              Clear All Filters
            </button>
          </div>

          {/* Cart Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Your Cart</h2>
              <ShoppingCart className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-gray-600 mb-4">
              {cart.size} item{cart.size !== 1 ? 's' : ''} in cart
            </p>
            <Link href="/cart" className="block">
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-shadow">
                View Cart & Checkout
              </button>
            </Link>
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-8">
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            <select className="border border-gray-300 rounded-xl px-4 py-2">
              <option>Sort by: Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Rating</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                inCart={cart.has(product.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}