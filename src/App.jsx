import React, { useState, useEffect } from 'react'
import DashboardLayout from './components/DashboardLayout'
import SignalCard from './components/SignalCard'
import Chart from './components/Chart'
import StrategyTester from './components/StrategyTester'
import DataTable from './components/DataTable'
import MarketHeatmap from './components/MarketHeatmap'
import SmartMoneyFlow from './components/SmartMoneyFlow'
import { generateMockSignals, generateMockMarketData, generateMockFlowData } from './utils/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [signals, setSignals] = useState([])
  const [marketData, setMarketData] = useState([])
  const [flowData, setFlowData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API data loading
    const loadData = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSignals(generateMockSignals())
      setMarketData(generateMockMarketData())
      setFlowData(generateMockFlowData())
      setIsLoading(false)
    }
    
    loadData()
    
    // Update signals every 30 seconds
    const interval = setInterval(() => {
      setSignals(prev => [generateMockSignals()[0], ...prev.slice(0, 9)])
    }, 30000)
    
    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Hero Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="text-sm text-text-muted">Active Signals</div>
              <div className="text-2xl font-bold text-text-primary">{signals.length}</div>
              <div className="text-xs text-green-400">+12% from yesterday</div>
            </div>
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="text-sm text-text-muted">Success Rate</div>
              <div className="text-2xl font-bold text-text-primary">78.4%</div>
              <div className="text-xs text-green-400">+2.1% this week</div>
            </div>
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="text-sm text-text-muted">Total Volume</div>
              <div className="text-2xl font-bold text-text-primary">$2.4B</div>
              <div className="text-xs text-text-muted">24h tracked</div>
            </div>
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <div className="text-sm text-text-muted">Market Sentiment</div>
              <div className="text-2xl font-bold text-accent">Bullish</div>
              <div className="text-xs text-green-400">Strong momentum</div>
            </div>
          </div>

          {/* Recent Signals */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-xl font-semibold mb-4 text-text-primary">Recent Signals</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {signals.slice(0, 6).map((signal) => (
                <SignalCard key={signal.signalId} signal={signal} />
              ))}
            </div>
          </div>

          {/* Market Overview Chart */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-xl font-semibold mb-4 text-text-primary">Market Overview</h2>
            <Chart data={marketData} variant="line" />
          </div>
        </div>
      )}

      {activeTab === 'signals' && (
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-xl font-semibold mb-4 text-text-primary">All Trading Signals</h2>
            <DataTable data={signals} type="signals" />
          </div>
        </div>
      )}

      {activeTab === 'heatmap' && (
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-xl font-semibold mb-4 text-text-primary">Market Sentiment Heatmap</h2>
            <MarketHeatmap data={marketData} />
          </div>
        </div>
      )}

      {activeTab === 'flow' && (
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h2 className="text-xl font-semibold mb-4 text-text-primary">Smart Money Flow</h2>
            <SmartMoneyFlow data={flowData} />
          </div>
        </div>
      )}

      {activeTab === 'backtest' && (
        <div className="space-y-6">
          <StrategyTester />
        </div>
      )}
    </DashboardLayout>
  )
}

export default App