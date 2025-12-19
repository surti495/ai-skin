'use client'

import { Upload, Camera, X } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function UploadZone() {
  const [image, setImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const router = useRouter()

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileUpload(file)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFileUpload(file)
  }

  const handleAnalyze = () => {
    // Simulate analysis process
    router.push('/analysis?image=' + encodeURIComponent(image || ''))
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Upload Your Photo</h2>
        <p className="text-gray-600 mb-8">For best results, upload a clear, well-lit front-facing photo</p>

        {!image ? (
          <div
            className={`border-3 border-dashed rounded-2xl p-12 text-center transition-all ${
              isDragging
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-300 hover:border-purple-400'
            }`}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Camera className="w-12 h-12 text-purple-600" />
            </div>
            <p className="text-xl font-semibold mb-3">Drag & Drop your photo here</p>
            <p className="text-gray-500 mb-6">or</p>
            <label className="inline-flex items-center bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-full cursor-pointer hover:shadow-lg transition-shadow">
              <Upload className="w-5 h-5 mr-3" />
              Choose File
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileSelect}
                capture="user"
              />
            </label>
            <p className="text-sm text-gray-500 mt-4">Supports JPG, PNG, WEBP (Max 5MB)</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative">
              <button
                onClick={() => setImage(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
              <img
                src={image}
                alt="Uploaded preview"
                className="w-full max-h-96 object-contain rounded-2xl"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setImage(null)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50"
              >
                Retake Photo
              </button>
              <button
                onClick={handleAnalyze}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-shadow"
              >
                Analyze My Skin
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 p-6 bg-purple-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-3">📸 Tips for Best Results:</h3>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              Use natural daylight
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              Remove makeup and glasses
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              Face the camera directly
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              Keep hair away from face
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}