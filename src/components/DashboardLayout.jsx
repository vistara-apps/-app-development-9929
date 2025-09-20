import React, { useState } from 'react'
import { 
  LayoutDashboard, 
  Brain, 
  TrendingUp, 
  Settings, 
  User,
  Menu,
  X,
  Crown
} from 'lucide-react'

const DashboardLayout = ({ children, activeView, setActiveView }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', id: 'dashboard', icon: LayoutDashboard },
    { name: 'New Simulation', id: 'new-simulation', icon: Brain },
    { name: 'Insights', id: 'insights', icon: TrendingUp },
    { name: 'Settings', id: 'settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-lg border-b border-gray-200">
            <div className="flex items-center gap-sm">
              <div className="relative">
                <Brain className="h-8 w-8 text-primary" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></div>
              </div>
              <span className="font-bold text-xl">DecisionPulse</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-lg py-lg space-y-sm">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id)
                    setSidebarOpen(false)
                  }}
                  className={`
                    w-full flex items-center gap-sm px-sm py-sm rounded-md text-left transition-colors
                    ${activeView === item.id 
                      ? 'bg-primary text-white' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </button>
              )
            })}
          </nav>

          {/* Subscription Status */}
          <div className="p-lg border-t border-gray-200">
            <div className="bg-gradient-to-r from-primary to-accent p-sm rounded-lg text-white text-sm">
              <div className="flex items-center gap-sm mb-xs">
                <Crown className="h-4 w-4" />
                <span className="font-medium">Pro Plan</span>
              </div>
              <p className="text-xs opacity-90">Unlimited simulations</p>
              <p className="text-xs opacity-90">Advanced AI insights</p>
            </div>
          </div>

          {/* User Profile */}
          <div className="p-lg border-t border-gray-200">
            <div className="flex items-center gap-sm">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  Sarah Chen
                </p>
                <p className="text-xs text-gray-500 truncate">
                  Product Manager
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 bg-surface border-b border-gray-200 h-16 flex items-center justify-between px-lg">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <div className="flex-1 lg:flex-none">
            <h1 className="text-lg font-semibold text-gray-900 capitalize">
              {activeView.replace('-', ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-sm">
            <div className="hidden sm:block text-right">
              <p className="text-xs text-gray-500">Last updated</p>
              <p className="text-xs font-medium">2 minutes ago</p>
            </div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-lg">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout