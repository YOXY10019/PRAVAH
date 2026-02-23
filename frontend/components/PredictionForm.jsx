'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function PredictionForm({ onPrediction, onLoadingChange }) {
  const [locations, setLocations] = useState([])
  const [formData, setFormData] = useState({
    area_sqft: '',
    bedrooms: '2',
    bathrooms: '2',
    location: '',
    age_years: '0',
    parking: '1',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchLocations()
  }, [])

  const fetchLocations = async () => {
    try {
      const response = await axios.get(`${API_URL}/locations`)
      setLocations(response.data.locations)
      if (response.data.locations.length > 0) {
        setFormData(prev => ({ ...prev, location: response.data.locations[0] }))
      }
    } catch (err) {
      console.error('Failed to fetch locations:', err)
      const fallbackLocations = [
        'Vashi', 'Nerul', 'Belapur', 'Kharghar', 'Airoli',
        'Ghansoli', 'Koparkhairane', 'Sanpada', 'Juinagar', 'Seawoods'
      ]
      setLocations(fallbackLocations)
      setFormData(prev => ({ ...prev, location: fallbackLocations[0] }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    onLoadingChange(true)

    try {
      const payload = {
        area_sqft: parseFloat(formData.area_sqft),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        location: formData.location,
        age_years: parseInt(formData.age_years),
        parking: parseInt(formData.parking),
      }

      const response = await axios.post(`${API_URL}/predict`, payload)
      onPrediction(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to get prediction')
      onPrediction(null)
    } finally {
      onLoadingChange(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Area */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Area (sq ft)
        </label>
        <input
          type="number"
          name="area_sqft"
          value={formData.area_sqft}
          onChange={handleChange}
          required
          min="100"
          max="10000"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g., 1200"
        />
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>
          <select
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>
                {num} BHK
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bathrooms
          </label>
          <select
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {[1, 2, 3, 4].map(num => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Location
        </label>
        <select
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {locations.map(loc => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Age & Parking */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age (years)
          </label>
          <input
            type="number"
            name="age_years"
            value={formData.age_years}
            onChange={handleChange}
            required
            min="0"
            max="100"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Parking
          </label>
          <select
            name="parking"
            value={formData.parking}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {[0, 1, 2, 3].map(num => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Space' : 'Spaces'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
      >
        Predict Price
      </button>
    </form>
  )
}
