import React, { useState } from 'react'
import { Play, BarChart3, TrendingUp, DollarSign } from 'lucide-react'
import Chart from './Chart'

export default function StrategyTester() {
  const [strategy, setStrategy] = useState({
    name: '',
    buySignal: 'rsi_oversold',
    sellSignal: 'rsi_overbought',
    rsiPeriod: 14,
    rsiOversold: 30,
    rsiOverbought: 70,
    stopLoss: 5,
    takeProfit: 10
  })

  const [results, setResults] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  const runBacktest = async () => {
    setIsRunning(true)
    
    // Simulate backtest calculation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockResults = {
      totalTrades: 45,
      winningTrades: 32,
      losingTrades: 13,
      winRate: 71.1,
      totalReturn: 24.8,
      maxDrawdown: -8.3,
      sharpeRatio: 1.45,
      profitFactor: 2.1,
      avgWin: 3.2,
      avgLoss: -1.8,
      largestWin: 12.5,
      largestLoss: -4.2
    }
    
    setResults(mockResults)
    setIsRunning(false)
  }

  return (
    <div className="space-y-6">
      {/* Strategy Configuration */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-xl font-semibold mb-6 text-text-primary">Strategy Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Strategy Name
            </label>
            <input
              type="text"
              value={strategy.name}
              onChange={(e) => setStrategy({...strategy, name: e.target.value})}
              placeholder="My RSI Strategy"
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Buy Signal
            </label>
            <select
              value={strategy.buySignal}
              onChange={(e) => setStrategy({...strategy, buySignal: e.target.value})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            >
              <option value="rsi_oversold">RSI Oversold</option>
              <option value="ma_cross_up">MA Cross Up</option>
              <option value="support_bounce">Support Bounce</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Sell Signal
            </label>
            <select
              value={strategy.sellSignal}
              onChange={(e) => setStrategy({...strategy, sellSignal: e.target.value})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            >
              <option value="rsi_overbought">RSI Overbought</option>
              <option value="ma_cross_down">MA Cross Down</option>
              <option value="resistance_rejection">Resistance Rejection</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              RSI Period
            </label>
            <input
              type="number"
              value={strategy.rsiPeriod}
              onChange={(e) => setStrategy({...strategy, rsiPeriod: parseInt(e.target.value)})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              RSI Oversold
            </label>
            <input
              type="number"
              value={strategy.rsiOversold}
              onChange={(e) => setStrategy({...strategy, rsiOversold: parseInt(e.target.value)})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              RSI Overbought
            </label>
            <input
              type="number"
              value={strategy.rsiOverbought}
              onChange={(e) => setStrategy({...strategy, rsiOverbought: parseInt(e.target.value)})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Stop Loss (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={strategy.stopLoss}
              onChange={(e) => setStrategy({...strategy, stopLoss: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Take Profit (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={strategy.takeProfit}
              onChange={(e) => setStrategy({...strategy, takeProfit: parseFloat(e.target.value)})}
              className="w-full px-3 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={runBacktest}
            disabled={isRunning}
            className="flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Play className="w-4 h-4 mr-2" />
            {isRunning ? 'Running Backtest...' : 'Run Backtest'}
          </button>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="space-y-6">
          {/* Performance Metrics */}
          <div className="bg-surface rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold mb-4 text-text-primary">Performance Metrics</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{results.totalReturn}%</div>
                <div className="text-sm text-text-muted">Total Return</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-text-primary">{results.winRate}%</div>
                <div className="text-sm text-text-muted">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{results.maxDrawdown}%</div>
                <div className="text-sm text-text-muted">Max Drawdown</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{results.sharpeRatio}</div>
                <div className="text-sm text-text-muted">Sharpe Ratio</div>
              </div>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h4 className="text-lg font-semibold mb-4 text-text-primary flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Trade Statistics
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-muted">Total Trades</span>
                  <span className="text-text-primary font-medium">{results.totalTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Winning Trades</span>
                  <span className="text-green-400 font-medium">{results.winningTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Losing Trades</span>
                  <span className="text-red-400 font-medium">{results.losingTrades}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Profit Factor</span>
                  <span className="text-text-primary font-medium">{results.profitFactor}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-lg p-6 shadow-card">
              <h4 className="text-lg font-semibold mb-4 text-text-primary flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Win/Loss Analysis
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-muted">Average Win</span>
                  <span className="text-green-400 font-medium">+{results.avgWin}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Average Loss</span>
                  <span className="text-red-400 font-medium">{results.avgLoss}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Largest Win</span>
                  <span className="text-green-400 font-medium">+{results.largestWin}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Largest Loss</span>
                  <span className="text-red-400 font-medium">{results.largestLoss}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}