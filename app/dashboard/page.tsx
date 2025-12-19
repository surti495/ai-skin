'use client'

import { TrendingUp, Calendar, Target, Award } from 'lucide-react'
import ProgressBar from '@/components/ProgressBar'

export default function DashboardPage() {
  const recentAnalyses = [
    { date: 'Today', concern: 'Oiliness', improvement: '+15%' },
    { date: 'Yesterday', concern: 'Acne', improvement: '+8%' },
    { date: '1 week ago', concern: 'Wrinkles', improvement: '+5%' },
  ]

  const skincareGoals = [
    { goal: 'Reduce oiliness by 30%', progress: 65 },
    { goal: 'Clear active acne', progress: 40 },
    { goal: 'Improve skin texture', progress: 80 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Your Dashboard</h1>
          <p className="text-gray-600">Track your skincare journey and progress</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg">
          New Analysis
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Total Analyses</p>
              <p className="text-3xl font-bold mt-2">12</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Skin Age</p>
              <p className="text-3xl font-bold mt-2">24</p>
            </div>
            <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Goals Achieved</p>
              <p className="text-3xl font-bold mt-2">3/5</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600">Consistency Score</p>
              <p className="text-3xl font-bold mt-2">85%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Progress Tracking */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Progress Tracking</h2>
          <div className="space-y-6">
            {skincareGoals.map((goal, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-gray-900">{goal.goal}</span>
                  <span className="text-purple-600 font-semibold">{goal.progress}%</span>
                </div>
                <ProgressBar value={goal.progress} severity="medium" />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Analyses */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Recent Analyses</h2>
          <div className="space-y-4">
            {recentAnalyses.map((analysis, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">{analysis.date}</p>
                  <p className="text-sm text-gray-600">Focus: {analysis.concern}</p>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="font-semibold text-green-600">{analysis.improvement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Routine */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Today's Recommended Routine</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {['Cleanse', 'Tone', 'Treat', 'Protect'].map((step, index) => (
            <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl font-bold mb-2">{index + 1}</div>
              <h3 className="font-semibold mb-2">{step}</h3>
              <p className="text-sm opacity-90">AM & PM routine</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}