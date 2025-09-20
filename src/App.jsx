import React, { useState } from 'react'
import DashboardLayout from './components/DashboardLayout'
import SimulationForm from './components/SimulationForm'
import InsightCard from './components/InsightCard'
import OutcomeChart from './components/OutcomeChart'
import RiskMeter from './components/RiskMeter'
import { Brain, Target, TrendingUp, Shield, Plus, BarChart3 } from 'lucide-react'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [simulations, setSimulations] = useState([
    {
      id: 1,
      name: "Increase Ad Spend by 20%",
      strategicChoice: "Marketing Investment",
      riskScore: 35,
      confidenceScore: 78,
      outcomes: {
        revenue: "+$45K",
        conversion: "+12%",
        cac: "+$8"
      },
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      name: "Launch Premium Feature",
      strategicChoice: "Product Development",
      riskScore: 55,
      confidenceScore: 65,
      outcomes: {
        revenue: "+$120K",
        churn: "-5%",
        adoption: "15%"
      },
      createdAt: "2024-01-14"
    }
  ])

  const [insights, setInsights] = useState([
    {
      id: 1,
      simulationId: 1,
      description: "Increasing ad spend shows strong ROI potential with minimal risk",
      priorityScore: 92,
      recommendedAction: "Implement 15% increase initially, monitor for 2 weeks",
      category: "Marketing"
    },
    {
      id: 2,
      simulationId: 2,
      description: "Premium feature requires careful market positioning to reduce churn risk",
      priorityScore: 78,
      recommendedAction: "Beta test with power users first, gather feedback",
      category: "Product"
    }
  ])

  const addSimulation = (newSimulation) => {
    const simulation = {
      ...newSimulation,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    }
    setSimulations([simulation, ...simulations])
    
    // Generate insight for new simulation
    const insight = {
      id: Date.now() + 1,
      simulationId: simulation.id,
      description: `Analysis suggests ${simulation.riskScore < 40 ? 'low' : simulation.riskScore < 70 ? 'moderate' : 'high'} risk with ${simulation.confidenceScore}% confidence`,
      priorityScore: Math.max(simulation.confidenceScore - simulation.riskScore, 20),
      recommendedAction: `Monitor KPIs closely and implement in ${simulation.riskScore < 40 ? '1 week' : '2-3 weeks'}`,
      category: simulation.strategicChoice
    }
    setInsights([insight, ...insights])
    setActiveView('dashboard')
  }

  return (
    <DashboardLayout activeView={activeView} setActiveView={setActiveView}>
      {activeView === 'dashboard' && (
        <div className="space-y-xl">
          {/* Header Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Simulations</p>
                  <p className="text-2xl font-bold text-gray-900">{simulations.length}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Risk Score</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round(simulations.reduce((acc, s) => acc + s.riskScore, 0) / simulations.length || 0)}%
                  </p>
                </div>
                <Shield className="h-8 w-8 text-accent" />
              </div>
            </div>
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">High Priority Insights</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {insights.filter(i => i.priorityScore > 80).length}
                  </p>
                </div>
                <Target className="h-8 w-8 text-primary" />
              </div>
            </div>
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Projected ROI</p>
                  <p className="text-2xl font-bold text-green-600">+24.5%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="card">
            <div className="flex items-center gap-sm mb-lg">
              <div className="relative">
                <Brain className="h-8 w-8 text-accent animate-pulse-ai" />
                <div className="absolute -inset-1 bg-accent/20 rounded-full animate-ping"></div>
              </div>
              <h2 className="text-xl font-semibold">AI-Powered Insights</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
              {insights.slice(0, 4).map(insight => (
                <InsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          </div>

          {/* Recent Simulations */}
          <div className="card">
            <div className="flex justify-between items-center mb-lg">
              <h2 className="text-xl font-semibold">Recent Simulations</h2>
              <button 
                onClick={() => setActiveView('new-simulation')}
                className="btn-primary flex items-center gap-sm"
              >
                <Plus className="h-4 w-4" />
                New Simulation
              </button>
            </div>
            <div className="space-y-md">
              {simulations.map(simulation => (
                <div key={simulation.id} className="border border-gray-200 rounded-lg p-lg hover:shadow-md transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-md">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{simulation.name}</h3>
                      <p className="text-sm text-gray-600">{simulation.strategicChoice}</p>
                      <div className="flex flex-wrap gap-md mt-sm">
                        {Object.entries(simulation.outcomes).map(([key, value]) => (
                          <span key={key} className="text-xs bg-gray-100 px-sm py-xs rounded">
                            {key}: {value}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-lg">
                      <RiskMeter risk={simulation.riskScore} size="sm" />
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Confidence</p>
                        <p className="font-semibold text-primary">{simulation.confidenceScore}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Analytics Chart */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-lg">Simulation Performance</h2>
            <OutcomeChart simulations={simulations} />
          </div>
        </div>
      )}

      {activeView === 'new-simulation' && (
        <div className="max-w-2xl mx-auto">
          <SimulationForm onSubmit={addSimulation} onCancel={() => setActiveView('dashboard')} />
        </div>
      )}

      {activeView === 'insights' && (
        <div className="space-y-lg">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Prioritized Insights</h1>
            <div className="text-sm text-gray-600">
              {insights.length} insights • Sorted by priority
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
            {insights.map(insight => (
              <InsightCard key={insight.id} insight={insight} variant="promoted" />
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

export default App