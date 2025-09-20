import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const OutcomeChart = ({ simulations, variant = 'bar' }) => {
  // Transform simulation data for charts
  const chartData = simulations.map(sim => ({
    name: sim.name.substring(0, 20) + '...',
    risk: sim.riskScore,
    confidence: sim.confidenceScore,
    priority: Math.max(sim.confidenceScore - sim.riskScore, 0)
  }))

  const riskDistribution = [
    { name: 'Low Risk', value: simulations.filter(s => s.riskScore < 40).length, color: '#10b981' },
    { name: 'Medium Risk', value: simulations.filter(s => s.riskScore >= 40 && s.riskScore < 70).length, color: '#f59e0b' },
    { name: 'High Risk', value: simulations.filter(s => s.riskScore >= 70).length, color: '#ef4444' }
  ]

  if (variant === 'scatter') {
    return (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="confidence" fill="hsl(240 70% 50%)" name="Confidence %" />
            <Bar dataKey="risk" fill="hsl(170 70% 50%)" name="Risk %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  if (variant === 'line') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="priority" fill="hsl(170 70% 50%)" name="Priority Score" />
          </BarChart>
        </ResponsiveContainer>
        
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={riskDistribution}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {riskDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  // Default bar chart
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 12px hsla(230, 25%, 0%, 0.08)'
            }}
          />
          <Bar dataKey="confidence" fill="hsl(240 70% 50%)" name="Confidence %" radius={[4, 4, 0, 0]} />
          <Bar dataKey="risk" fill="hsl(170 70% 50%)" name="Risk %" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default OutcomeChart