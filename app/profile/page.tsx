'use client'

import { useState } from 'react'
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Camera,
  Settings,
  ShoppingBag,
  Heart,
  Award,
  Edit2,
  Save,
  X
} from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: 'sukriti mahato',
    email: 'sukriti.mahato@example.com',
    joinDate: 'January 2023',
    location: 'New York, NY',
    bio: 'Skincare enthusiast focused on oil control and anti-aging. Love trying new products and tracking progress.',
    skinType: 'Oily & Acne-Prone',
    skinConcerns: ['Oiliness', 'Acne', 'Large Pores'],
    goals: ['Reduce acne breakouts', 'Improve skin texture', 'Minimize pores']
  })

  const stats = [
    { label: 'Total Orders', value: '12', icon: ShoppingBag, color: 'bg-purple-100 text-purple-600' },
    { label: 'Wishlist Items', value: '8', icon: Heart, color: 'bg-pink-100 text-pink-600' },
    { label: 'Analyses Done', value: '15', icon: Award, color: 'bg-blue-100 text-blue-600' },
  ]

  const recentOrders = [
    { id: 'SKIN-123456', date: 'Jan 15, 2024', total: '$70.66', status: 'Delivered' },
    { id: 'SKIN-123455', date: 'Dec 28, 2023', total: '$45.99', status: 'Delivered' },
    { id: 'SKIN-123454', date: 'Dec 10, 2023', total: '$89.50', status: 'Delivered' },
  ]

  const handleSave = () => {
    // In a real app, save to backend here
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Reset form data here
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-2">Manage your account and view your skincare journey</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-6">
                {/* Profile Image */}
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-purple-600" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700">
                    <Camera className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Profile Info */}
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="text-3xl font-bold bg-transparent border-b-2 border-purple-500 focus:outline-none"
                    />
                  ) : (
                    <h2 className="text-3xl font-bold text-gray-900">{profile.name}</h2>
                  )}
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{profile.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Member since {profile.joinDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700"
                >
                  <Edit2 className="w-5 h-5" />
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400"
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg"
                  >
                    <Save className="w-5 h-5" />
                    Save Changes
                  </button>
                </div>
              )}
            </div>

            {/* Bio */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">About Me</h3>
              {isEditing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Tell us about your skincare journey..."
                />
              ) : (
                <p className="text-gray-700">{profile.bio}</p>
              )}
            </div>

            {/* Skin Info */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-purple-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Skin Type</h4>
                <p className="text-purple-700">{profile.skinType}</p>
              </div>
              <div className="p-6 bg-pink-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Main Concerns</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.skinConcerns.map((concern, index) => (
                    <span key={index} className="px-3 py-1 bg-white rounded-full text-sm text-pink-700">
                      {concern}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-blue-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Location</h4>
                <div className="flex items-center gap-2 text-blue-700">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skin Goals */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">My Skin Goals</h2>
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                + Add New Goal
              </button>
            </div>
            
            <div className="space-y-4">
              {profile.goals.map((goal, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                      <span className="text-xl">🎯</span>
                    </div>
                    <span className="font-medium text-gray-900">{goal}</span>
                  </div>
                  <div className="w-32">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        style={{ width: `${(index + 1) * 25}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 text-right mt-1">
                      {((index + 1) * 25)}% complete
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Stats & Quick Links */}
        <div className="space-y-8">
          {/* Stats */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Stats</h2>
            <div className="space-y-6">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-gray-900">{order.id}</span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {order.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{order.date}</span>
                    <span className="font-semibold">{order.total}</span>
                  </div>
                </div>
              ))}
              <Link
                href="/dashboard"
                className="block text-center text-purple-600 hover:text-purple-700 font-medium py-3"
              >
                View All Orders →
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link
                href="/upload"
                className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-xl">📸</span>
                </div>
                <span className="font-medium">New Skin Analysis</span>
              </Link>
              <Link
                href="/products"
                className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-xl">🛒</span>
                </div>
                <span className="font-medium">Browse Products</span>
              </Link>
              <Link
                href="/settings"
                className="flex items-center gap-4 p-4 bg-white/20 rounded-xl hover:bg-white/30 transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-purple-600" />
                </div>
                <span className="font-medium">Account Settings</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}