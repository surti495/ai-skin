import { Upload, Shield, Sparkles, Star } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const features = [
    {
      icon: <Upload className="w-8 h-8" />,
      title: 'Upload Your Photo',
      description: 'Simply upload a clear photo of your face for AI analysis'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI Skin Analysis',
      description: 'Get detailed analysis of wrinkles, acne, oiliness, and more'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Personalized Recommendations',
      description: 'Receive product recommendations tailored to your skin type'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Private',
      description: 'Your data is encrypted and never shared with third parties'
    }
  ]

  const skinConcerns = [
    { label: 'Acne & Pimples', color: 'bg-red-100 text-red-800' },
    { label: 'Wrinkles', color: 'bg-blue-100 text-blue-800' },
    { label: 'Oiliness', color: 'bg-green-100 text-green-800' },
    { label: 'Dryness', color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Dark Spots', color: 'bg-purple-100 text-purple-800' },
    { label: 'Redness', color: 'bg-pink-100 text-pink-800' },
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Skin Analysis</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Upload a photo of your face and get instant AI analysis of your skin concerns with personalized product recommendations.
        </p>
        <Link
          href="/upload"
          className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          Start Free Analysis
          <Upload className="ml-3 w-5 h-5" />
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl flex items-center justify-center mb-4 text-purple-600">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skin Concerns Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Common Skin Concerns We Analyze</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skinConcerns.map((concern, index) => (
            <span
              key={index}
              className={`px-6 py-3 rounded-full font-medium ${concern.color} shadow-sm`}
            >
              {concern.label}
            </span>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-12 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Ready for Perfect Skin?</h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands who have transformed their skincare routine
        </p>
        <Link
          href="/upload"
          className="inline-flex items-center bg-white text-purple-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Get Your Free Analysis
        </Link>
      </section>
    </div>
  )
}