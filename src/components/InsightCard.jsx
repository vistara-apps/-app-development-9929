import React from 'react'
import { Target, TrendingUp, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react'

const InsightCard = ({ insight, variant = 'default' }) => {
  const getPriorityColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getPriorityIcon = (score) => {
    if (score >= 80) return CheckCircle2
    if (score >= 60) return AlertCircle
    return Target
  }

  const PriorityIcon = getPriorityIcon(insight.priorityScore)

  const cardClasses = variant === 'promoted' 
    ? 'card border-l-4 border-l-primary bg-gradient-to-r from-blue-50 to-white'
    : 'card hover:shadow-lg transition-shadow cursor-pointer'

  return (
    <div className={cardClasses}>
      <div className="flex items-start justify-between mb-sm">
        <div className="flex items-center gap-sm">
          <div className={`p-xs rounded-full ${getPriorityColor(insight.priorityScore)}`}>
            <PriorityIcon className="h-4 w-4" />
          </div>
          <span className="text-xs font-medium px-sm py-xs bg-gray-100 rounded-full">
            {insight.category}
          </span>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Priority Score</div>
          <div className={`text-sm font-bold ${getPriorityColor(insight.priorityScore).split(' ')[0]}`}>
            {insight.priorityScore}/100
          </div>
        </div>
      </div>

      <h3 className="font-semibold text-gray-900 mb-sm leading-tight">
        {insight.description}
      </h3>

      <div className="space-y-sm">
        <div className="bg-gray-50 rounded-md p-sm">
          <div className="flex items-start gap-sm">
            <TrendingUp className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs text-gray-600 font-medium">Recommended Action</div>
              <div className="text-sm text-gray-800">{insight.recommendedAction}</div>
            </div>
          </div>
        </div>

        {variant === 'promoted' && (
          <button className="w-full flex items-center justify-center gap-sm py-sm text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            <span>View Simulation Details</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default InsightCard