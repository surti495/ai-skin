'use client'

import { useState } from 'react'
import { CreditCard, Lock, Shield, Truck, ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPage() {
  const [step, setStep] = useState(1)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [saveInfo, setSaveInfo] = useState(true)

  const orderSummary = {
    subtotal: 59.88,
    shipping: 5.99,
    tax: 4.79,
    total: 70.66,
    items: [
      { name: 'Salicylic Acid Cleanser', price: 16.99, quantity: 1 },
      { name: 'Niacinamide 10% + Zinc 1%', price: 12.90, quantity: 2 },
      { name: 'Oil Control Moisturizer SPF 30', price: 29.99, quantity: 1 },
    ]
  }

  const steps = [
    { number: 1, title: 'Shipping', description: 'Enter your delivery details' },
    { number: 2, title: 'Payment', description: 'Choose payment method' },
    { number: 3, title: 'Review', description: 'Confirm your order' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/cart" className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-6">
          <ChevronLeft className="w-5 h-5 mr-2" />
          Back to Cart
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">Checkout</h1>
        <p className="text-gray-600 mt-2">Complete your purchase securely</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Checkout Steps */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Steps */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between">
              {steps.map((s) => (
                <div key={s.number} className="flex flex-col items-center relative flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                    step >= s.number
                      ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {s.number}
                  </div>
                  <span className="font-medium text-gray-900">{s.title}</span>
                  <span className="text-sm text-gray-500 text-center">{s.description}</span>
                  {s.number < 3 && (
                    <div className={`absolute top-6 left-1/2 w-full h-0.5 ${
                      step > s.number ? 'bg-gradient-to-r from-purple-600 to-pink-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Shipping Information */}
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Information</h2>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="123 Main St"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="10001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="(123) 456-7890"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="saveShipping"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-purple-500"
                  />
                  <label htmlFor="saveShipping" className="ml-3 text-sm text-gray-700">
                    Save this information for next time
                  </label>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-shadow"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Payment Information */}
          {step === 2 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>
              
              {/* Payment Method Selection */}
              <div className="space-y-4 mb-8">
                {['card', 'paypal', 'apple-pay'].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === method
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-purple-600"
                    />
                    <div className="ml-4">
                      {method === 'card' && (
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-6 h-6 text-gray-700" />
                          <span className="font-medium">Credit/Debit Card</span>
                        </div>
                      )}
                      {method === 'paypal' && (
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-blue-500 text-white rounded flex items-center justify-center">P</div>
                          <span className="font-medium">PayPal</span>
                        </div>
                      )}
                      {method === 'apple-pay' && (
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-black text-white rounded flex items-center justify-center">🍎</div>
                          <span className="font-medium">Apple Pay</span>
                        </div>
                      )}
                    </div>
                  </label>
                ))}
              </div>

              {/* Card Details Form */}
              {paymentMethod === 'card' && (
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent pl-12"
                        placeholder="1234 5678 9012 3456"
                      />
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center">
                        <CreditCard className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                      <div className="relative">
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="123"
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                          <Shield className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                </form>
              )}

              {/* Payment Buttons */}
              <div className="pt-8 space-y-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-shadow"
                >
                  {paymentMethod === 'card' ? 'Continue to Review' : `Pay with ${paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'}`}
                </button>
                
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:border-gray-400 transition-colors"
                >
                  Back to Shipping
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review Order */}
          {step === 3 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Order</h2>
              
              {/* Order Items */}
              <div className="space-y-6 mb-8">
                <h3 className="font-semibold text-gray-900 text-lg">Items</h3>
                {orderSummary.items.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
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

              {/* Shipping Address */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">Shipping Address</h3>
                <p className="text-gray-700">John Doe</p>
                <p className="text-gray-700">123 Main St</p>
                <p className="text-gray-700">New York, NY 10001</p>
                <p className="text-gray-700">United States</p>
                <p className="text-gray-700">(123) 456-7890</p>
                <button className="mt-4 text-purple-600 hover:text-purple-700 font-medium">
                  Change Address
                </button>
              </div>

              {/* Payment Method */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>
                <div className="flex items-center gap-3">
                  <CreditCard className="w-6 h-6 text-gray-700" />
                  <span className="font-medium">Visa ending in 4242</span>
                </div>
                <button className="mt-4 text-purple-600 hover:text-purple-700 font-medium">
                  Change Payment
                </button>
              </div>

              {/* Terms Agreement */}
              <div className="mb-8">
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="terms"
                    className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-purple-500 mt-1"
                    required
                  />
                  <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
                    I agree to the{' '}
                    <Link href="/terms" className="text-purple-600 hover:text-purple-700">
                      Terms of Service
                    </Link>
                    {' '}and confirm that I have read the{' '}
                    <Link href="/privacy" className="text-purple-600 hover:text-purple-700">
                      Privacy Policy
                    </Link>
                    . I understand that my order cannot be canceled after it has been shipped.
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-xl transition-shadow">
                  Place Order
                </button>
                
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:border-gray-400 transition-colors"
                >
                  Back to Payment
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Order Summary */}
        <div className="space-y-6">
          {/* Order Summary Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            {/* Items List */}
            <div className="space-y-4 mb-6">
              {orderSummary.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex-1">
                    <p className="text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 pt-4 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${orderSummary.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>${orderSummary.shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${orderSummary.tax.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${orderSummary.total.toFixed(2)}</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Including ${orderSummary.tax.toFixed(2)} in taxes</p>
            </div>

            {/* Promo Code */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Promo Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl"
                  placeholder="Enter code"
                />
                <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200">
                  Apply
                </button>
              </div>
            </div>

            {/* Security Badge */}
            <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Secure Checkout</p>
                  <p className="text-sm text-green-700">Your payment is encrypted and secure</p>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
            <div className="flex items-start gap-4">
              <Truck className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Free Shipping</h3>
                <p className="text-gray-700 text-sm">Orders over $50 ship free. Estimated delivery: 3-5 business days.</p>
              </div>
            </div>
          </div>

          {/* Need Help */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Need Help?</h3>
            <div className="space-y-3">
              <Link href="/help" className="block text-purple-600 hover:text-purple-700">
                Shipping Information
              </Link>
              <Link href="/help" className="block text-purple-600 hover:text-purple-700">
                Return Policy
              </Link>
              <Link href="/help" className="block text-purple-600 hover:text-purple-700">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}