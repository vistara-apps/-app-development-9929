import React, { useState } from 'react'
import { Brain, Zap, TrendingUp, AlertTriangle } from 'lucide-react'

const SimulationForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    strategicChoice: '',
    description: '',
    parameters: {
      timeframe: '3',
      budget: '',
      target: ''
    }
  })
  const [isLoading, setIsLoading] = useState(false)

  const strategicChoices = [
    'Marketing Investment',
    'Product Development',
    'Market Expansion',
    'Pricing Strategy',
    'Operations Optimization',
    'Technology Upgrade'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate realistic simulation results
    const riskScore = Math.floor(Math.random() * 80) + 10
    const confidenceScore = Math.floor(Math.random() * 40) + 60
    
    const outcomes = {
      revenue: `+$${Math.floor(Math.random() * 200) + 20}K`,
      efficiency: `+${Math.floor(Math.random() * 30) + 5}%`,
      impact: `${Math.floor(Math.random() * 20) + 10}%`
    }

    const simulation = {
      ...formData,
      riskScore,
      confidenceScore,
      outcomes
    }

    onSubmit(simulation)
    setIsLoading(false)
  }

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  if (isLoading) {
    return (
      <div className="card text-center py-xl">
        <div className="relative mx-auto w-16 h-16 mb-lg">
          <Brain className="w-16 h-16 text-primary animate-pulse-ai" />
          <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
        <h3 className="text-xl font-semibold mb-sm">AI is Processing Your Simulation</h3>
        <p className="text-gray-600 mb-lg">Analyzing scenarios and calculating risk factors...</p>
        <div className="flex justify-center items-center gap-sm text-sm text-gray-500">
          <Zap className="h-4 w-4" />
          <span>This usually takes 30-60 seconds</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <div className="flex justify-center mb-sm">
          <div className="relative">
            <Brain className="h-12 w-12 text-primary" />
            <TrendingUp className="h-6 w-6 text-accent absolute -bottom-1 -right-1" />
          </div>
        </div>
        <h1 className="text-2xl font-bold mb-sm">Create New Simulation</h1>
        <p className="text-gray-600">Define your strategic scenario and let AI predict the outcomes</p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-lg">
        <div className="space-y-md">
          <label className="block">
            <span className="text-sm font-medium text-gray-700 mb-xs block">
              Simulation Name *
            </span>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., Increase Marketing Budget by 25%"
              className="input"
              required
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 mb-xs block">
              Strategic Choice Category *
            </span>
            <select
              value={formData.strategicChoice}
              onChange={(e) => handleInputChange('strategicChoice', e.target.value)}
              className="input"
              required
            >
              <option value="">Select a category</option>
              {strategicChoices.map(choice => (
                <option key={choice} value={choice}>{choice}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-gray-700 mb-xs block">
              Description
            </span>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe the strategic change you want to simulate..."
              rows={3}
              className="input resize-none"
            />
          </label>
        </div>

        <div className="border-t pt-lg">
          <h3 className="font-semibold mb-md">Simulation Parameters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-xs block">
                Timeframe (months)
              </span>
              <select
                value={formData.parameters.timeframe}
                onChange={(e) => handleInputChange('parameters.timeframe', e.target.value)}
                className="input"
              >
                <option value="1">1 month</option>
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-xs block">
                Budget Impact
              </span>
              <input
                type="text"
                value={formData.parameters.budget}
                onChange={(e) => handleInputChange('parameters.budget', e.target.value)}
                placeholder="e.g., $50K, +20%"
                className="input"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700 mb-xs block">
                Target KPI
              </span>
              <input
                type="text"
                value={formData.parameters.target}
                onChange={(e) => handleInputChange('parameters.target', e.target.value)}
                placeholder="e.g., Revenue, CAC"
                className="input"
              />
            </label>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-md">
          <div className="flex gap-sm">
            <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-yellow-800">AI Simulation Notice</p>
              <p className="text-yellow-700 mt-xs">
                Results are based on AI analysis and should be used as guidance alongside your domain expertise.
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-sm pt-md">
          <button
            type="submit"
            disabled={!formData.name || !formData.strategicChoice}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Run AI Simulation
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-lg py-sm border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default SimulationForm