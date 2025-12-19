'use client'

import { Search, MessageCircle, Phone, Mail, FileText, Shield, Truck, RefreshCw } from 'lucide-react'
import { useState } from 'react'

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('general')

  const categories = [
    { id: 'general', label: 'General Questions', icon: '❓' },
    { id: 'analysis', label: 'Skin Analysis', icon: '🤖' },
    { id: 'products', label: 'Products', icon: '🛍️' },
    { id: 'shipping', label: 'Shipping & Delivery', icon: '🚚' },
    { id: 'returns', label: 'Returns & Refunds', icon: '↩️' },
    { id: 'account', label: 'Account & Security', icon: '🔒' },
  ]

  const faqs = {
    general: [
      {
        question: 'What is SkinAI?',
        answer: 'SkinAI is an AI-powered skin analysis platform that helps you understand your skin concerns and recommends personalized skincare products based on your unique skin type and needs.'
      },
      {
        question: 'How accurate is the skin analysis?',
        answer: 'Our AI model has been trained on thousands of skin images and achieves over 90% accuracy in identifying common skin concerns. However, it\'s not a substitute for professional medical advice.'
      },
      {
        question: 'Is my data secure?',
        answer: 'Yes, we use bank-level encryption for all your data. Your photos are automatically deleted after analysis, and we never share your personal information with third parties.'
      }
    ],
    analysis: [
      {
        question: 'How do I get the best analysis results?',
        answer: 'For optimal results: 1) Use natural daylight 2) Remove makeup and glasses 3) Keep hair away from your face 4) Face the camera directly 5) Take a clear, well-lit photo.'
      },
      {
        question: 'How often should I do a skin analysis?',
        answer: 'We recommend doing an analysis every 4-6 weeks to track your progress. However, you can analyze your skin as often as you like to monitor changes.'
      },
      {
        question: 'Can I track my progress over time?',
        answer: 'Yes! All your analyses are saved in your dashboard, where you can see detailed progress reports and compare results over time.'
      }
    ],
    products: [
      {
        question: 'How are products recommended to me?',
        answer: 'Our AI matches products to your specific skin concerns, type, and goals. We consider ingredients, user reviews, and scientific research to provide personalized recommendations.'
      },
      {
        question: 'Are the products cruelty-free?',
        answer: 'We prioritize cruelty-free and ethical brands. You can filter products by "cruelty-free" in the product catalog to see only these options.'
      },
      {
        question: 'Can I request specific products?',
        answer: 'Yes! If there\'s a specific product you\'d like us to consider adding, please contact our support team with your suggestion.'
      }
    ],
    shipping: [
      {
        question: 'How long does shipping take?',
        answer: 'Standard shipping takes 3-5 business days. Express shipping (2-day) is available at checkout. International shipping times vary by location.'
      },
      {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship to most countries. Shipping costs and delivery times will be calculated at checkout based on your location.'
      },
      {
        question: 'How can I track my order?',
        answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also track your order from your account dashboard.'
      }
    ],
    returns: [
      {
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for unused, unopened products in their original packaging. Opened skincare products can be returned within 14 days if you have an allergic reaction.'
      },
      {
        question: 'How do I start a return?',
        answer: 'Log into your account, go to Order History, select the order you want to return, and follow the return instructions. You\'ll receive a prepaid return label.'
      },
      {
        question: 'When will I get my refund?',
        answer: 'Refunds are processed within 5-7 business days after we receive your return. The refund will be issued to your original payment method.'
      }
    ],
    account: [
      {
        question: 'How do I reset my password?',
        answer: 'Click "Forgot Password" on the login page, enter your email, and we\'ll send you a password reset link. The link expires in 24 hours for security.'
      },
      {
        question: 'Can I delete my account?',
        answer: 'Yes, you can delete your account in the Settings page. All your data will be permanently removed from our systems within 30 days.'
      },
      {
        question: 'Is my payment information secure?',
        answer: 'We use Stripe for payment processing, which is PCI-DSS compliant. We never store your full credit card information on our servers.'
      }
    ]
  }

  const contactMethods = [
    { icon: <Mail className="w-6 h-6" />, title: 'Email Support', details: 'support@skinai.com', description: 'Typically respond within 24 hours' },
    { icon: <Phone className="w-6 h-6" />, title: 'Phone Support', details: '1-800-SKIN-AI', description: 'Mon-Fri, 9AM-6PM EST' },
    { icon: <MessageCircle className="w-6 h-6" />, title: 'Live Chat', details: 'Available on website', description: 'Click the chat icon in bottom right' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">How can we help you?</h1>
        <p className="text-gray-600 text-lg">Find answers to common questions or contact our support team</p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for answers..."
            className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Categories */}
        <div className="lg:col-span-2 space-y-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl border-2 transition-all ${
                  activeCategory === category.id
                    ? 'border-purple-600 bg-purple-50 text-purple-700'
                    : 'border-gray-200 text-gray-700 hover:border-purple-400'
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <span className="font-medium">{category.label}</span>
              </button>
            ))}
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {categories.find(c => c.id === activeCategory)?.label}
            </h2>
            
            <div className="space-y-6">
              {faqs[activeCategory as keyof typeof faqs]?.map((faq, index) => (
                <div key={index} className="border-b border-gray-100 pb-6 last:border-0">
                  <h3 className="font-semibold text-gray-900 text-lg mb-3">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Resources */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Quick Resources</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-white/20 rounded-xl backdrop-blur-sm">
                <FileText className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">User Guides</h3>
                <p className="text-sm opacity-90">Step-by-step tutorials</p>
              </div>
              <div className="p-6 bg-white/20 rounded-xl backdrop-blur-sm">
                <Shield className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">Privacy Policy</h3>
                <p className="text-sm opacity-90">How we protect your data</p>
              </div>
              <div className="p-6 bg-white/20 rounded-xl backdrop-blur-sm">
                <RefreshCw className="w-8 h-8 mb-4" />
                <h3 className="font-semibold mb-2">Return Policy</h3>
                <p className="text-sm opacity-90">Easy returns & refunds</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact & Popular */}
        <div className="space-y-8">
          {/* Contact Support */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Support</h2>
            
            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{method.title}</h3>
                      <p className="text-gray-900 font-medium mt-1">{method.details}</p>
                      <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
              <h3 className="font-semibold text-blue-800 mb-2">Need Immediate Help?</h3>
              <p className="text-blue-700">
                For urgent issues, please use our live chat feature or call our support line during business hours.
              </p>
            </div>
          </div>

          {/* Popular Questions */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Questions</h2>
            
            <div className="space-y-4">
              {[
                'How do I upload photos for analysis?',
                'What payment methods do you accept?',
                'Can I change my shipping address after ordering?',
                'How do I cancel my subscription?',
                'Are the products suitable for sensitive skin?'
              ].map((question, index) => (
                <button
                  key={index}
                  className="w-full text-left p-4 border border-gray-200 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-colors"
                >
                  <p className="font-medium text-gray-900">{question}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
            <div className="flex items-start gap-4">
              <Truck className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Shipping Status</h3>
                <p className="text-gray-700 mb-4">Check current shipping times and any service disruptions</p>
                <button className="text-purple-600 hover:text-purple-700 font-medium">
                  View Shipping Status →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Still Need Help? */}
      <div className="mt-12 text-center">
        <div className="bg-white rounded-2xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Still need help?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our support team is here to help you with any questions or concerns.
          </p>
          <button className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl">
            <MessageCircle className="w-5 h-5" />
            Start Live Chat
          </button>
        </div>
      </div>
    </div>
  )
}