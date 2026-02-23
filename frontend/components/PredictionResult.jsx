'use client'

import React from 'react'
import { IndianRupee, TrendingUp, MapPin, Home } from 'lucide-react'

export default function PredictionResult({ prediction, loading }) {
  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`
    } else if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} L`
    }
    return `₹${price.toLocaleString('en-IN')}`
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Analyzing property...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!prediction) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              Enter property details to get price prediction
            </p>
          </div>
        </div>
      </div>
    )
  }

  const { predicted_price, confidence_interval, features_used } = prediction

  return (
    <div className="space-y-6">
      {/* Main Price Card */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl shadow-lg p-8 text-white">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee className="w-6 h-6" />
          <h3 className="text-lg font-medium">Predicted Price</h3>
        </div>
        <p className="text-5xl font-bold mb-2">
          {formatPrice(predicted_price)}
        </p>
        <p className="text-primary-100">
          Range: {formatPrice(confidence_interval.lower)} -{' '}
          {formatPrice(confidence_interval.upper)}
        </p>
      </div>

      {/* Property Details */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-500" />
          Property Summary
        </h3>
        <div className="space-y-3">
          <DetailRow
            label="Location"
            value={features_used.location}
            icon={<MapPin className="w-4 h-4" />}
          />
          <DetailRow
            label="Area"
            value={`${features_used.area_sqft} sq ft`}
            icon={<Home className="w-4 h-4" />}
          />
          <DetailRow
            label="Configuration"
            value={`${features_used.bedrooms} BHK, ${features_used.bathrooms} Bath`}
          />
          <DetailRow
            label="Age"
            value={`${features_used.age_years} years`}
          />
          <DetailRow
            label="Parking"
            value={`${features_used.parking} space${features_used.parking !== 1 ? 's' : ''}`}
          />
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Price Breakdown
        </h3>
        <div className="space-y-2">
          <PriceRow
            label="Price per sq ft"
            value={formatPrice(predicted_price / features_used.area_sqft)}
          />
          <PriceRow
            label="Base Price"
            value={formatPrice(predicted_price * 0.85)}
            subtext="Location & Area"
          />
          <PriceRow
            label="Premium"
            value={formatPrice(predicted_price * 0.15)}
            subtext="Features & Amenities"
          />
        </div>
      </div>
    </div>
  )
}

function DetailRow({ label, value, icon }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-600 flex items-center gap-2">
        {icon}
        {label}
      </span>
      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  )
}

function PriceRow({ label, value, subtext }) {
  return (
    <div className="flex justify-between items-center py-2">
      <div>
        <p className="text-gray-700">{label}</p>
        {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
      </div>
      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  )
}
