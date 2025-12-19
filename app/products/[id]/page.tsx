'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Truck, 
  Shield, 
  RefreshCw,
  ChevronLeft,
  Share2
} from 'lucide-react'
import Link from 'next/link'
import ProductRecommendation from '@/components/ProductRecommendation'

const product = {
  id: '1',
  name: 'Oil Control Moisturizer SPF 30',
  brand: 'La Roche-Posay',
  price: 29.99,
  originalPrice: 34.99,
  rating: 4.8,
  reviewCount: 1243,
  description: 'Oil-free moisturizer with SPF 30 protection specifically formulated for oily and acne-prone skin. Provides 24-hour hydration while controlling excess sebum production.',
  longDescription: `This revolutionary moisturizer combines advanced oil-control technology with broad-spectrum SPF 30 protection. Formulated with Effaclar Mat technology, it provides a matte finish that lasts all day while maintaining optimal skin hydration.

Key Benefits:
- Reduces shine by up to 52% within 8 hours
- Non-comedogenic formula won't clog pores
- Provides UVA/UVB protection
- Contains airlicium to absorb excess oil
- Sephora Exclusive: Contains Perlite for extended mattifying effect`,
  ingredients: [
    'Salicylic Acid 2%',
    'Niacinamide 4%',
    'Zinc PCA',
    'Perlite',
    'Glycerin',
    'Dimethicone',
    'SPF 30 Sunscreen Filters'
  ],
  benefits: [
    { title: 'Oil Control', description: 'Reduces shine for up to 8 hours' },
    { title: 'SPF Protection', description: 'Broad spectrum UVA/UVB protection' },
    { title: 'Non-Comedogenic', description: 'Won\'t clog pores or cause breakouts' },
    { title: 'Hydrating', description: '24-hour moisture without greasiness' }
  ],
  howToUse: 'Apply evenly to face and neck every morning after cleansing. Can be used under makeup.',
  skinType: ['Oily', 'Combination', 'Acne-Prone'],
  images: [
    '/placeholder-product-main.jpg',
    '/placeholder-product-angle.jpg',
    '/placeholder-product-texture.jpg',
    '/placeholder-product-ingredients.jpg'
  ]
}

const reviews = [
  { id: 1, name: 'Sarah M.', rating: 5, date: '2 weeks ago', comment: 'This completely changed my skincare routine! My skin is less oily and I haven\'t had a breakout since using it.' },
  { id: 2, name: 'James L.', rating: 4, date: '1 month ago', comment: 'Great product but wish it came in a larger size. The SPF is a nice bonus.' },
  { id: 3, name: 'Priya K.', rating: 5, date: '3 weeks ago', comment: 'Perfect for my oily T-zone. Doesn\'t leave a white cast like other SPF moisturizers.' },
]

export default function ProductDetailPage() {
  const params = useParams()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600">
        <ol className="flex items-center space-x-2">
          <li>
            <Link href="/" className="hover:text-purple-600">Home</Link>
          </li>
          <li><ChevronLeft className="w-4 h-4 rotate-180" /></li>
          <li>
            <Link href="/products" className="hover:text-purple-600">Products</Link>
          </li>
          <li><ChevronLeft className="w-4 h-4 rotate-180" /></li>
          <li>
            <Link href="/products?category=Moisturizers" className="hover:text-purple-600">Moisturizers</Link>
          </li>
          <li><ChevronLeft className="w-4 h-4 rotate-180" /></li>
          <li className="font-medium text-gray-900">{product.name}</li>
        </ol>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">🧴</div>
                <p className="text-gray-600">Product Image</p>
              </div>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  selectedImage === index
                    ? 'border-purple-600 ring-2 ring-purple-200'
                    : 'border-gray-200 hover:border-purple-400'
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                  <div className="text-2xl">🧴</div>
                </div>
              </button>
            ))}
          </div>

          {/* Product Badges */}
          <div className="flex flex-wrap gap-3 pt-4">
            <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
              🏆 Best Seller
            </span>
            <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              ⚡ Oil Control
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
              ☀️ SPF 30
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Brand & Name */}
          <div>
            <span className="text-purple-600 font-medium">{product.brand}</span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.name}</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'fill-gray-200 text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating} ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-2xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full font-semibold">
              Save {((product.originalPrice! - product.price) / product.originalPrice! * 100).toFixed(0)}%
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-lg">{product.description}</p>

          {/* Quantity Selector */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Quantity</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50"
                >
                  <span className="text-2xl">-</span>
                </button>
                <span className="w-12 h-12 flex items-center justify-center font-semibold text-lg">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-gray-50"
                >
                  <span className="text-2xl">+</span>
                </button>
              </div>
              <div className="text-gray-600">
                Total: <span className="font-bold text-2xl text-gray-900 ml-2">
                  ${(product.price * quantity).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-shadow flex items-center justify-center gap-3">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`px-8 py-4 rounded-xl font-semibold border-2 flex items-center justify-center gap-3 ${
                isWishlisted
                  ? 'border-red-500 text-red-600 bg-red-50'
                  : 'border-gray-300 text-gray-700 hover:border-purple-400 hover:text-purple-600'
              }`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
              Wishlist
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold border-2 border-gray-300 text-gray-700 hover:border-purple-400 hover:text-purple-600 flex items-center justify-center gap-3">
              <Share2 className="w-5 h-5" />
              Share
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            <div className="text-center p-4 border border-gray-100 rounded-xl">
              <Truck className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="font-medium">Free Shipping</p>
              <p className="text-sm text-gray-600">On orders over $50</p>
            </div>
            <div className="text-center p-4 border border-gray-100 rounded-xl">
              <RefreshCw className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="font-medium">30-Day Returns</p>
              <p className="text-sm text-gray-600">Easy return policy</p>
            </div>
            <div className="text-center p-4 border border-gray-100 rounded-xl">
              <Shield className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <p className="font-medium">Authentic</p>
              <p className="text-sm text-gray-600">100% genuine products</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="pt-12">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {['description', 'ingredients', 'how-to-use', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="py-8">
          {activeTab === 'description' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">Product Description</h3>
              <p className="text-gray-700 whitespace-pre-line">{product.longDescription}</p>
              
              <div className="grid md:grid-cols-2 gap-8 pt-8">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{benefit.title}</h4>
                      <p className="text-gray-600 mt-2">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'ingredients' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">Key Ingredients</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {product.ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-lg">🧪</span>
                    </div>
                    <span className="font-medium">{ingredient}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-yellow-50 rounded-xl border border-yellow-100">
                <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Note</h4>
                <p className="text-yellow-700">
                  This product contains salicylic acid. If you're pregnant, nursing, or taking medication, consult your dermatologist before use.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'how-to-use' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">How to Use</h3>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">1️⃣</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Cleanse First</h4>
                    <p className="text-gray-700 mt-2">Start with a clean face using your preferred cleanser</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">2️⃣</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Apply Product</h4>
                    <p className="text-gray-700 mt-2">Take a pea-sized amount and apply evenly to face and neck</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-2xl">3️⃣</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Follow Up</h4>
                    <p className="text-gray-700 mt-2">Allow to absorb for 2 minutes before applying makeup or other products</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">{product.howToUse}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
                <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold">
                  Write a Review
                </button>
              </div>

              {/* Review Summary */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gray-900">{product.rating}</div>
                    <div className="flex items-center justify-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-200 text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 mt-2">{product.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-4 mb-2">
                        <span className="w-12 text-gray-600">{star} star</span>
                        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400" style={{ width: '75%' }}></div>
                        </div>
                        <span className="w-12 text-gray-600">75%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'fill-gray-200 text-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-gray-500 text-sm">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recommended Products */}
      <div className="pt-12 border-t">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
        <ProductRecommendation />
      </div>
    </div>
  )
}