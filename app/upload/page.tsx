import UploadZone from '@/components/UploadZone'
import { Shield, Lock } from 'lucide-react'

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Skin Analysis</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload a clear photo of your face to receive AI-powered analysis and personalized recommendations
        </p>
      </div>

      <UploadZone />

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 text-sm text-gray-600">
        <div className="flex items-center">
          <Shield className="w-5 h-5 mr-2 text-green-500" />
          <span>Your data is processed securely</span>
        </div>
        <div className="flex items-center">
          <Lock className="w-5 h-5 mr-2 text-blue-500" />
          <span>Photos are deleted after analysis</span>
        </div>
      </div>
    </div>
  )
}