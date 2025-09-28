import React from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  DollarSign, 
  Settings,
  Bell,
  User,
  Menu,
  X
} from 'lucide-react'

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
  { id: 'signals', name: 'Signals', icon: TrendingUp },
  { id: 'heatmap', name: 'Heatmap', icon: Activity },
  { id: 'flow', name: 'Smart Flow', icon: DollarSign },
  { id: 'backtest', name: 'Backtest', icon: Settings },
]

export default function DashboardLayout({ children, activeTab, onTabChange }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-text-primary">CryptoPulse AI</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-text-muted hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="mt-6 px-3">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id)
                  setSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center px-3 py-2 mt-1 text-sm font-medium rounded-md transition-colors
                  ${activeTab === item.id 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:bg-border hover:text-text-primary'
                  }
                `}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="absolute bottom-6 left-3 right-3">
          <div className="bg-border rounded-lg p-4">
            <div className="text-sm font-medium text-text-primary">Free Plan</div>
            <div className="text-xs text-text-muted">Upgrade to Pro for unlimited signals</div>
            <button className="w-full mt-2 bg-accent text-white text-sm font-medium py-2 rounded-md hover:bg-opacity-90 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="bg-surface border-b border-border px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-text-muted hover:text-text-primary"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="ml-4 lg:ml-0">
                <h1 className="text-lg font-semibold text-text-primary capitalize">
                  {navigation.find(nav => nav.id === activeTab)?.name || 'Dashboard'}
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-text-muted hover:text-text-primary rounded-md">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 text-text-muted hover:text-text-primary rounded-md">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}