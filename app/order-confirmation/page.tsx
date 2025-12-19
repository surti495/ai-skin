'use client'

import { CheckCircle, Truck, Package, Mail, Home, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function OrderConfirmationPage() {
  const [orderNumber] = useState('SKIN-' + Math.floor(100000 + Math.random() * 900000))
  const [estimatedDelivery] = useState(() => {
    const date = new Date()
    date.setDate(date.getDate() + 5)
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  })

  const orderDetails = {
    items: [
      { name: 'Salicylic Acid Cleanser', quantity: 1, price: 16.99 },
      { name: 'Niacinamide 10% + Zinc 1%', quantity: 2, price: 12.90 },
      { name: 'Oil Control Moisturizer SPF 30', quantity: 1, price: 29.99 },
    ],
    shipping: {
      name: 'John Doe',
      address: '123 Main St, New York, NY 10001',
      method: 'Standard Shipping',
      estimatedDelivery
    },
    payment: {
      method: 'Visa ending in 4242',
      total: 70.66
    }
  }

  useEffect(() => {
    // In a real app, you might want to clear the cart here
    console.log('Order confirmed:', orderNumber)
  }, [orderNumber])

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Success Message */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-600 mb-6">
          Thank you for your purchase. Your order #{orderNumber} has been confirmed.
        </p>
        <div className="inline-flex items-center px-6 py-3 bg-purple-100 text-purple-800 rounded-full font-medium">
          <Mail className="w-5 h-5 mr-2" />
          A confirmation email has been sent to your email address
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h2>
          
          {/* Items */}
          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-gray-900">Items</h3>
            {orderDetails.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>${orderDetails.payment.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Shipping & Tracking */}
        <div className="space-y-8">
          {/* Shipping Info */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-start gap-4 mb-6">
              <Truck className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Shipping Information</h3>
                <p className="text-gray-700">{orderDetails.shipping.name}</p>
                <p className="text-gray-700">{orderDetails.shipping.address}</p>
                <p className="text-gray-600 text-sm mt-2">
                  <span className="font-medium">Shipping method:</span> {orderDetails.shipping.method}
                </p>
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-800">Estimated Delivery</p>
                  <p className="text-blue-700">{orderDetails.shipping.estimatedDelivery}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-6">What's Next?</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">1️⃣</span>
                </div>
                <div>
                  <p className="font-medium">Track Your Order</p>
                  <p className="text-sm opacity-90">We'll send tracking information once your order ships</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">2️⃣</span>
                </div>
                <div>
                  <p className="font-medium">Share Your Experience</p>
                  <p className="text-sm opacity-90">Review the products after you receive them</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Your Routine</h2>
        <p className="text-gray-600 mb-8">Based on your purchase, you might also like:</p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: 'Hydrating Toner', price: 14.99, category: 'Toner' },
            { name: 'Vitamin C Serum', price: 24.99, category: 'Serum' },
            { name: 'Night Cream', price: 32.99, category: 'Moisturizer' },
          ].map((product, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-purple-400 transition-colors">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-2xl">🧴</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{product.category}</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-purple-600">${product.price}</span>
                <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/dashboard"
          className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-shadow"
        >
          <ShoppingBag className="w-5 h-5" />
          View Order History
        </Link>
        <Link
          href="/"
          className="flex items-center justify-center gap-3 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-gray-400 transition-colors"
        >
          <Home className="w-5 h-5" />
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}