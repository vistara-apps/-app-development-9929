import React from 'react'
import { Shield, AlertTriangle, AlertCircle } from 'lucide-react'

const RiskMeter = ({ risk, size = 'default' }) => {
  const getRiskLevel = (score) => {
    if (score < 40) return { level: 'low', color: 'text-green-600', bg: 'bg-green-100', icon: Shield }
    if (score < 70) return { level: 'medium', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: AlertTriangle }
    return { level: 'high', color: 'text-red-600', bg: 'bg-red-100', icon: AlertCircle }
  }

  const riskInfo = getRiskLevel(risk)
  const RiskIcon = riskInfo.icon

  const sizeClasses = {
    sm: 'w-16 h-16',
    default: 'w-24 h-24',
    lg: 'w-32 h-32'
  }

  const iconSizes = {
    sm: 'h-4 w-4',
    default: 'h-6 w-6',
    lg: 'h-8 w-8'
  }

  const textSizes = {
    sm: 'text-xs',
    default: 'text-sm',
    lg: 'text-base'
  }

  return (
    <div className="text-center">
      <div className={`relative ${sizeClasses[size]} mx-auto mb-sm`}>
        {/* Background circle */}
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={`${(risk / 100) * 283} 283`}
            strokeLinecap="round"
            className={risk < 40 ? 'text-green-500' : risk < 70 ? 'text-yellow-500' : 'text-red-500'}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <RiskIcon className={`${iconSizes[size]} ${riskInfo.color} mb-1`} />
          <div className={`font-bold ${riskInfo.color} ${textSizes[size]}`}>
            {risk}%
          </div>
        </div>
      </div>
      
      <div className={`${textSizes[size]} text-gray-600 font-medium capitalize`}>
        {riskInfo.level} Risk
      </div>
    </div>
  )
}

export default RiskMeter