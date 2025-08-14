import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const PropertyForm = ({ user }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = Boolean(id)
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    propertyType: 'apartment',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    rent: '',
    deposit: '',
    availableDate: '',
    amenities: [],
    images: [],
    contactPhone: '',
    contactEmail: '',
    petFriendly: false,
    furnished: false,
    parking: false,
    utilities: 'none'
  })
  
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const amenitiesList = [
    'Air Conditioning', 'Heating', 'Dishwasher', 'Washer/Dryer', 
    'Balcony/Patio', 'Gym', 'Pool', 'Garden', 'Storage', 'Security System'
  ]

  useEffect(() => {
    if (isEditing) {
      // Simulate fetching existing property data
      const fetchProperty = async () => {
        setIsLoading(true)
        try {
          await new Promise(resolve => setTimeout(resolve, 1000))
          // Mock data - in real app, this would come from API
          const mockProperty = {
            title: 'Modern Downtown Apartment',
            description: 'Beautiful apartment in the heart of downtown with amazing city views.',
            address: '123 Main St',
            city: 'Downtown',
            state: 'CA',
            zipCode: '90210',
            propertyType: 'apartment',
            bedrooms: '2',
            bathrooms: '2',
            squareFeet: '1200',
            rent: '2500',
            deposit: '2500',
            availableDate: '2024-02-01',
            amenities: ['Air Conditioning', 'Heating', 'Dishwasher'],
            images: [],
            contactPhone: user?.phone || '',
            contactEmail: user?.email || '',
            petFriendly: true,
            furnished: false,
            parking: true,
            utilities: 'water'
          }
          setFormData(mockProperty)
        } catch (error) {
          console.error('Failed to fetch property:', error)
        } finally {
          setIsLoading(false)
        }
      }
      fetchProperty()
    }
  }, [id, isEditing, user])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Property title is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Property description is required'
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required'
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required'
    }
    
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required'
    }
    
    if (!formData.bedrooms) {
      newErrors.bedrooms = 'Number of bedrooms is required'
    }
    
    if (!formData.bathrooms) {
      newErrors.bathrooms = 'Number of bathrooms is required'
    }
    
    if (!formData.rent) {
      newErrors.rent = 'Monthly rent is required'
    } else if (isNaN(formData.rent) || parseFloat(formData.rent) <= 0) {
      newErrors.rent = 'Rent must be a positive number'
    }
    
    if (!formData.availableDate) {
      newErrors.availableDate = 'Available date is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // In real app, this would save to API
      console.log('Property data:', formData)
      
      // Navigate back to dashboard
      navigate('/dashboard')
    } catch (error) {
      setErrors({ general: 'Failed to save property. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading property details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditing ? 'Edit Property' : 'Add New Property'}
          </h1>
          <p className="mt-2 text-gray-600">
            {isEditing ? 'Update your property information below.' : 'Fill out the form below to list your property for rent.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {errors.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {errors.general}
            </div>
          )}

          {/* Basic Information */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Property Title *
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className={`input-field ${errors.title ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="e.g., Modern Downtown Apartment"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>

              <div>
                <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700 mb-2">
                  Property Type *
                </label>
                <select
                  id="propertyType"
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                  <option value="studio">Studio</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={formData.description}
                  onChange={handleChange}
                  className={`input-field ${errors.description ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="Describe your property, its features, and what makes it special..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                )}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Location</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address *
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  className={`input-field ${errors.address ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="123 Main Street"
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className={`input-field ${errors.city ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="City"
                />
                {errors.city && (
                  <p className="mt-1 text-sm text-red-600">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                  State *
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className={`input-field ${errors.state ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="CA"
                />
                {errors.state && (
                  <p className="mt-1 text-sm text-red-600">{errors.state}</p>
                )}
              </div>

              <div>
                <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP Code *
                </label>
                <input
                  id="zipCode"
                  name="zipCode"
                  type="text"
                  required
                  value={formData.zipCode}
                  onChange={handleChange}
                  className={`input-field ${errors.zipCode ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="90210"
                />
                {errors.zipCode && (
                  <p className="mt-1 text-sm text-red-600">{errors.zipCode}</p>
                )}
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Property Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-2">
                  Bedrooms *
                </label>
                <input
                  id="bedrooms"
                  name="bedrooms"
                  type="number"
                  min="0"
                  required
                  value={formData.bedrooms}
                  onChange={handleChange}
                  className={`input-field ${errors.bedrooms ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="2"
                />
                {errors.bedrooms && (
                  <p className="mt-1 text-sm text-red-600">{errors.bedrooms}</p>
                )}
              </div>

              <div>
                <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700 mb-2">
                  Bathrooms *
                </label>
                <input
                  id="bathrooms"
                  name="bathrooms"
                  type="number"
                  min="0"
                  step="0.5"
                  required
                  value={formData.bathrooms}
                  onChange={handleChange}
                  className={`input-field ${errors.bathrooms ? 'border-red-300 focus:ring-red-500' : ''}`}
                  placeholder="2"
                />
                {errors.bathrooms && (
                  <p className="mt-1 text-sm text-red-600">{errors.bathrooms}</p>
                )}
              </div>

              <div>
                <label htmlFor="squareFeet" className="block text-sm font-medium text-gray-700 mb-2">
                  Square Feet
                </label>
                <input
                  id="squareFeet"
                  name="squareFeet"
                  type="number"
                  min="0"
                  value={formData.squareFeet}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="1200"
                />
              </div>

              <div>
                <label htmlFor="availableDate" className="block text-sm font-medium text-gray-700 mb-2">
                  Available Date *
                </label>
                <input
                  id="availableDate"
                  name="availableDate"
                  type="date"
                  required
                  value={formData.availableDate}
                  onChange={handleChange}
                  className={`input-field ${errors.availableDate ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                {errors.availableDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.availableDate}</p>
                )}
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Pricing & Terms</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="rent" className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Rent *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    id="rent"
                    name="rent"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={formData.rent}
                    onChange={handleChange}
                    className={`input-field pl-8 ${errors.rent ? 'border-red-300 focus:ring-red-500' : ''}`}
                    placeholder="2500"
                  />
                </div>
                {errors.rent && (
                  <p className="mt-1 text-sm text-red-600">{errors.rent}</p>
                )}
              </div>

              <div>
                <label htmlFor="deposit" className="block text-sm font-medium text-gray-700 mb-2">
                  Security Deposit
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    id="deposit"
                    name="deposit"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.deposit}
                    onChange={handleChange}
                    className="input-field pl-8"
                    placeholder="2500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="utilities" className="block text-sm font-medium text-gray-700 mb-2">
                  Utilities Included
                </label>
                <select
                  id="utilities"
                  name="utilities"
                  value={formData.utilities}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="none">None</option>
                  <option value="water">Water</option>
                  <option value="electricity">Electricity</option>
                  <option value="gas">Gas</option>
                  <option value="internet">Internet</option>
                  <option value="all">All Utilities</option>
                </select>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Features & Amenities</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Property Features</label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="petFriendly"
                      checked={formData.petFriendly}
                      onChange={handleChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Pet Friendly</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="furnished"
                      checked={formData.furnished}
                      onChange={handleChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Furnished</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="parking"
                      checked={formData.parking}
                      onChange={handleChange}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">Parking Available</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
                <div className="grid grid-cols-2 gap-2">
                  {amenitiesList.map((amenity) => (
                    <label key={amenity} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityChange(amenity)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="contactPhone" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone
                </label>
                <input
                  id="contactPhone"
                  name="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Email
                </label>
                <input
                  id="contactEmail"
                  name="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="contact@example.com"
                />
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isEditing ? 'Updating...' : 'Creating...'}
                </div>
              ) : (
                isEditing ? 'Update Property' : 'Create Property'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PropertyForm