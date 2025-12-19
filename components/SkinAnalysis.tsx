'use client'

import { AlertCircle, CheckCircle, TrendingDown, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import ProgressBar from './ProgressBar'

interface SkinMetric {
  name: string
  value: number
  severity: 'low' | 'medium' | 'high'
  description: string
}

interface Product {
  id: string
  name: string
  brand: string
  price: number
  image: string
  category: string
  rating: number
}

interface SkinAnalysisProps {
  image?: string
}

export default function SkinAnalysis({ image }: SkinAnalysisProps) {
  const [skinMetrics] = useState<SkinMetric[]>([
    { name: 'Wrinkles', value: 35, severity: 'low', description: 'Minor expression lines detected' },
    { name: 'Acne/Pimples', value: 72, severity: 'high', description: 'Active acne present' },
    { name: 'Oiliness', value: 85, severity: 'high', description: 'Excess sebum production' },
    { name: 'Dryness', value: 40, severity: 'low', description: 'Mild dryness on cheeks' },
    { name: 'Pores', value: 65, severity: 'medium', description: 'Visible enlarged pores' },
    { name: 'Redness', value: 25, severity: 'low', description: 'Minimal inflammation' },
  ])

  const [recommendedProducts] = useState<Product[]>([
    { id: '1', name: 'Oil Control Moisturizer', brand: 'La Roche-Posay', price: 29.99, image: '/placeholder-skincare-1.jpg', category: 'Moisturizer', rating: 4.8 },
    { id: '2', name: 'Salicylic Acid Cleanser', brand: 'CeraVe', price: 16.99, image: '/placeholder-skincare-2.jpg', category: 'Cleanser', rating: 4.6 },
    { id: '3', name: 'Niacinamide Serum', brand: 'The Ordinary', price: 12.90, image: '/placeholder-skincare-3.jpg', category: 'Serum', rating: 4.7 },
    { id: '4', name: 'Clay Mask', brand: 'Kiehl\'s', price: 34.00, image: '/placeholder-skincare-4.jpg', category: 'Mask', rating: 4.5 },
  ])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertCircle className="w-5 h-5" />
      case 'medium': return <AlertCircle className="w-5 h-5" />
      case 'low': return <CheckCircle className="w-5 h-5" />
      default: return null
    }
  }

  return (
    <div className="space-y-8">
      {/* Analysis Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-4">Your Skin Analysis Results</h1>
        <p className="opacity-90">Based on our AI analysis of your uploaded photo</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Analysis Results */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image Preview */}
          {image && (
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Analyzed Image</h2>
              <div className="relative w-full h-64 rounded-xl overflow-hidden">
                <img
                  src={image}
                  alt="Analyzed skin"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          )}

          {/* Metrics Grid */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-6">Detailed Analysis</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {skinMetrics.map((metric, index) => (
                <div key={index} className="space-y-3 p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{metric.name}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getSeverityColor(metric.severity)}`}>
                      {getSeverityIcon(metric.severity)}
                      {metric.severity.toUpperCase()}
                    </span>
                  </div>
                  <ProgressBar value={metric.value} severity={metric.severity} />
                  <p className="text-sm text-gray-600">{metric.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skin Type Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Skin Type Summary</h2>
            <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Oily & Acne-Prone Skin</h3>
                  <p className="text-gray-700">
                    Your skin shows tendencies toward excess oil production and acne. 
                    Focus on oil-control and gentle acne-fighting ingredients. 
                    Maintain hydration while controlling sebum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Recommendations */}
        <div className="space-y-8">
          {/* Top Recommendations */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-6">Top Recommendations</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                <h3 className="font-semibold text-gray-900 mb-2">Oil Control</h3>
                <p className="text-sm text-gray-700">Use salicylic acid and niacinamide products</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-gray-900 mb-2">Hydration</h3>
                <p className="text-sm text-gray-700">Opt for oil-free, non-comedogenic moisturizers</p>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                <h3 className="font-semibold text-gray-900 mb-2">Sun Protection</h3>
                <p className="text-sm text-gray-700">Daily SPF 30+ to prevent post-acne marks</p>
              </div>
            </div>
          </div>

          {/* Recommended Products */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-6">Recommended Products</h2>
            <div className="space-y-4">
              {recommendedProducts.slice(0, 3).map((product) => (
                <div key={product.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl"></div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.brand}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-purple-600">${product.price}</span>
                      <span className="text-sm text-gray-500">{product.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-shadow">
              View All Products
            </button>
          </div>

          {/* Download Report */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-6 text-white">
            <h3 className="font-semibold text-lg mb-3">Download Full Report</h3>
            <p className="text-sm opacity-90 mb-4">Get detailed analysis with skincare routine suggestions</p>
            <button className="w-full bg-white text-purple-600 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Download PDF Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}