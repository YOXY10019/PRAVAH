'use client'

import { useState } from 'react'
import PredictionForm from '@/components/PredictionForm'
import PredictionResult from '@/components/PredictionResult'
import { Home, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const [prediction, setPrediction] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary-500 p-2 rounded-lg">
              <Home className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Navi Mumbai House Price Predictor
              </h1>
              <p className="text-gray-600 mt-1">
                AI-powered property valuation for informed decisions
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-6 h-6 text-primary-500" />
                <h2 className="text-2xl font-semibold text-gray-900">
                  Property Details
                </h2>
              </div>
              <PredictionForm
                onPrediction={setPrediction}
                onLoadingChange={setLoading}
              />
            </div>

            {/* Info Cards */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow">
                <p className="text-sm text-gray-600">Accuracy</p>
                <p className="text-2xl font-bold text-primary-600">95%+</p>
              </div>
              <div className="bg-white rounded-xl p-4 shadow">
                <p className="text-sm text-gray-600">Predictions</p>
                <p className="text-2xl font-bold text-primary-600">10K+</p>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div>
            <PredictionResult prediction={prediction} loading={loading} />
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <FeatureCard
            title="ML-Powered"
            description="Advanced machine learning algorithms trained on real market data"
            icon="🤖"
          />
          <FeatureCard
            title="Instant Results"
            description="Get accurate price predictions in seconds"
            icon="⚡"
          />
          <FeatureCard
            title="Location-Based"
            description="Considers all major localities in Navi Mumbai"
            icon="📍"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            © 2024 Navi Mumbai House Price Predictor. Built with FastAPI & Next.js
          </p>
        </div>
      </footer>
    </main>
  )
}

function FeatureCard({ title, description, icon }: any) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}
