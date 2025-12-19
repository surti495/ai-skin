'use client'

import { useState } from 'react'
import { 
  Bell, 
  Shield, 
  CreditCard, 
  Globe, 
  Moon,
  Smartphone,
  Trash2,
  Save,
  Eye,
  EyeOff
} from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('account')
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)

  const [settings, setSettings] = useState({
    // Account Settings
    email: 'alex.johnson@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    
    // Notification Settings
    emailNotifications: true,
    productUpdates: true,
    marketingEmails: false,
    priceDropAlerts: true,
    
    // Privacy Settings
    profileVisibility: 'private',
    dataSharing: false,
    
    // Appearance
    theme: 'light',
    language: 'english'
  })

  const tabs = [
    { id: 'account', label: 'Account', icon: <Globe className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'privacy', label: 'Privacy', icon: <Shield className="w-5 h-5" /> },
    { id: 'appearance', label: 'Appearance', icon: <Moon className="w-5 h-5" /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" /> },
  ]

  const handleSaveSettings = () => {
    // In a real app, save to backend here
    alert('Settings saved successfully!')
  }

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Handle account deletion
      alert('Account deletion requested. You will receive a confirmation email.')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account preferences and privacy settings</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Save Button */}
            <button
              onClick={handleSaveSettings}
              className="w-full mt-8 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {/* Account Settings */}
          {activeTab === 'account' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
              
              <div className="space-y-8">
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({...settings, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Change Password */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Change Password</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? "text" : "password"}
                          value={settings.currentPassword}
                          onChange={(e) => setSettings({...settings, currentPassword: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute inset-y-0 right-0 pr-4 flex items-center"
                        >
                          {showCurrentPassword ? (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          ) : (
                            <Eye className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            value={settings.newPassword}
                            onChange={(e) => setSettings({...settings, newPassword: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-12"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center"
                          >
                            {showNewPassword ? (
                              <EyeOff className="w-5 h-5 text-gray-400" />
                            ) : (
                              <Eye className="w-5 h-5 text-gray-400" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Confirm New Password
                        </label>
                        <input
                          type={showNewPassword ? "text" : "password"}
                          value={settings.confirmPassword}
                          onChange={(e) => setSettings({...settings, confirmPassword: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Delete Account */}
                <div className="pt-8 border-t">
                  <h3 className="font-semibold text-red-700 mb-4">Danger Zone</h3>
                  <div className="p-6 bg-red-50 rounded-xl border border-red-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-red-800">Delete Account</h4>
                        <p className="text-red-700 text-sm mt-1">
                          Once you delete your account, there is no going back. All your data will be permanently deleted.
                        </p>
                      </div>
                      <button
                        onClick={handleDeleteAccount}
                        className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700"
                      >
                        <Trash2 className="w-5 h-5" />
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
              
              <div className="space-y-6">
                {[
                  { id: 'emailNotifications', label: 'Email Notifications', description: 'Receive important updates about your account' },
                  { id: 'productUpdates', label: 'Product Updates', description: 'Get notified about new features and improvements' },
                  { id: 'marketingEmails', label: 'Marketing Emails', description: 'Receive offers, promotions, and skincare tips' },
                  { id: 'priceDropAlerts', label: 'Price Drop Alerts', description: 'Get notified when products on your wishlist go on sale' },
                ].map((notification) => (
                  <div key={notification.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-900">{notification.label}</p>
                      <p className="text-sm text-gray-600">{notification.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[notification.id as keyof typeof settings] as boolean}
                        onChange={(e) => setSettings({
                          ...settings,
                          [notification.id]: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy Settings</h2>
              
              <div className="space-y-8">
                {/* Profile Visibility */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Profile Visibility</h3>
                  <div className="space-y-3">
                    {[
                      { value: 'public', label: 'Public', description: 'Anyone can see your profile and skincare journey' },
                      { value: 'private', label: 'Private', description: 'Only you can see your profile and analysis results' },
                      { value: 'friends', label: 'Friends Only', description: 'Only users you approve can see your profile' },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className={`flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          settings.profileVisibility === option.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="profileVisibility"
                          value={option.value}
                          checked={settings.profileVisibility === option.value}
                          onChange={(e) => setSettings({...settings, profileVisibility: e.target.value})}
                          className="w-5 h-5 text-purple-600 mt-1"
                        />
                        <div className="ml-4">
                          <span className="font-medium text-gray-900">{option.label}</span>
                          <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Data Sharing */}
                <div>
                  <div className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200">
                    <div>
                      <h3 className="font-semibold text-gray-900">Data Sharing for Research</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Help improve our AI by anonymously sharing your analysis data (no personal information is shared)
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.dataSharing}
                        onChange={(e) => setSettings({...settings, dataSharing: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                    </label>
                  </div>
                </div>

                {/* Download Data */}
                <div className="pt-8 border-t">
                  <h3 className="font-semibold text-gray-900 mb-4">Your Data</h3>
                  <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-blue-800">Download Your Data</h4>
                        <p className="text-blue-700 text-sm mt-1">
                          Request a copy of all your personal data stored in our system
                        </p>
                      </div>
                      <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
                        Request Data
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Appearance</h2>
              
              <div className="space-y-8">
                {/* Theme */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Theme</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { value: 'light', label: 'Light', icon: '☀️' },
                      { value: 'dark', label: 'Dark', icon: '🌙' },
                      { value: 'system', label: 'System', icon: '💻' },
                    ].map((theme) => (
                      <label
                        key={theme.value}
                        className={`flex flex-col items-center p-6 border-2 rounded-xl cursor-pointer transition-all ${
                          settings.theme === theme.value
                            ? 'border-purple-600 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-400'
                        }`}
                      >
                        <span className="text-4xl mb-3">{theme.icon}</span>
                        <input
                          type="radio"
                          name="theme"
                          value={theme.value}
                          checked={settings.theme === theme.value}
                          onChange={(e) => setSettings({...settings, theme: e.target.value})}
                          className="sr-only"
                        />
                        <span className="font-medium text-gray-900">{theme.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Language */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Language</h3>
                  <select
                    value={settings.language}
                    onChange={(e) => setSettings({...settings, language: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="english">English</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="german">German</option>
                  </select>
                </div>

                {/* Mobile App */}
                <div className="pt-8 border-t">
                  <div className="p-8 bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl text-white">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <Smartphone className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">Get the Mobile App</h3>
                        <p className="opacity-90">
                          Take your skincare journey on the go with our mobile app
                        </p>
                      </div>
                      <div className="space-y-3">
                        <button className="px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100">
                          App Store
                        </button>
                        <button className="px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100">
                          Google Play
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Billing Settings */}
          {activeTab === 'billing' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Billing & Subscriptions</h2>
              
              <div className="space-y-8">
                {/* Payment Methods */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-gray-900">Payment Methods</h3>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      + Add New
                    </button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { type: 'visa', last4: '4242', expires: '12/25', default: true },
                      { type: 'mastercard', last4: '8888', expires: '08/24', default: false },
                    ].map((card, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center text-white font-bold">
                            {card.type === 'visa' ? 'VISA' : 'MC'}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {card.type.charAt(0).toUpperCase() + card.type.slice(1)} •••• {card.last4}
                            </p>
                            <p className="text-sm text-gray-600">Expires {card.expires}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {card.default && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                              Default
                            </span>
                          )}
                          <button className="text-purple-600 hover:text-purple-700 font-medium">
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing History */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Billing History</h3>
                  <div className="overflow-hidden border border-gray-200 rounded-xl">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Amount</th>
                          <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Invoice</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {[
                          { date: 'Jan 15, 2024', description: 'Skincare Products', amount: '$70.66', status: 'Paid' },
                          { date: 'Dec 28, 2023', description: 'Skincare Products', amount: '$45.99', status: 'Paid' },
                          { date: 'Nov 10, 2023', description: 'Premium Analysis', amount: '$9.99', status: 'Paid' },
                        ].map((invoice, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 text-sm text-gray-900">{invoice.date}</td>
                            <td className="px-6 py-4 text-sm text-gray-900">{invoice.description}</td>
                            <td className="px-6 py-4 text-sm text-gray-900 font-medium">{invoice.amount}</td>
                            <td className="px-6 py-4">
                              <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                                Download
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Subscription */}
                <div className="p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">Premium Membership</h3>
                      <p className="text-gray-700 text-sm mt-1">
                        Upgrade for advanced analysis features and priority support
                      </p>
                    </div>
                    <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg">
                      Upgrade Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}