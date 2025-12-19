'use client'

import { ShoppingCart, User, Home, Camera, BarChart3, HelpCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [cartCount, setCartCount] = useState(3) // Mock cart count

  const [isLoggedIn, setIsLoggedIn] = useState(false) // Change based on actual auth state
  const [user] = useState({
    name: 'Alex Johnson',
    avatar: '👤'
  })

  const navItems = [
  { href: '/', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { href: '/upload', label: 'Skin Analysis', icon: <Camera className="w-5 h-5" /> },
  { href: '/dashboard', label: 'Dashboard', icon: <BarChart3 className="w-5 h-5" /> },
  { href: '/products', label: 'Products', icon: <ShoppingCart className="w-5 h-5" /> },
  { href: '/profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  { href: '/help', label: 'Help', icon: <HelpCircle className="w-5 h-5" /> },
]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Camera className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800">SkinAI</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 transition-colors"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-6">
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-purple-600" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <Link href="/profile" className="flex items-center space-x-2 hover:text-purple-600">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                    <span className="text-xl">{user.avatar}</span>
                  </div>
                  <span className="hidden md:inline font-medium">{user.name}</span>
                </Link>
              </div>
            ) : (
              <Link href="/login">
                <button className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full hover:opacity-90 transition-opacity">
                  <User className="w-5 h-5" />
                  <span>Sign In</span>
                </button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}