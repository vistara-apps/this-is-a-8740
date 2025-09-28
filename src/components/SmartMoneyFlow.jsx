import React from 'react'
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function SmartMoneyFlow({ data }) {
  const formatVolume = (volume) => {
    if (volume >= 1000000000) return `$${(volume / 1000000000).toFixed(1)}B`
    if (volume >= 1000000) return `$${(volume / 1000000).toFixed(1)}M`
    if (volume >= 1000) return `$${(volume / 1000).toFixed(1)}K`
    return `$${volume}`
  }

  const getFlowDirection = (flow) => {
    return flow.direction === 'inflow' ? 'Inflow' : 'Outflow'
  }

  const getFlowColor = (flow) => {
    return flow.direction === 'inflow' ? 'text-green-400' : 'text-red-400'
  }

  const getFlowIcon = (flow) => {
    return flow.direction === 'inflow' ? 
      <ArrowUpRight className="w-4 h-4" /> : 
      <ArrowDownRight className="w-4 h-4" />
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-green-400'
    if (confidence >= 60) return 'text-yellow-400'
    return 'text-red-400'
  }

  const timeAgo = (timestamp) => {
    const diff = Date.now() - new Date(timestamp).getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-text-muted">Total Inflows</div>
              <div className="text-xl font-bold text-green-400">
                {formatVolume(data.filter(d => d.direction === 'inflow').reduce((sum, d) => sum + d.volume, 0))}
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-green-400" />
          </div>
        </div>

        <div className="bg-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-text-muted">Total Outflows</div>
              <div className="text-xl font-bold text-red-400">
                {formatVolume(data.filter(d => d.direction === 'outflow').reduce((sum, d) => sum + d.volume, 0))}
              </div>
            </div>
            <TrendingDown className="w-8 h-8 text-red-400" />
          </div>
        </div>

        <div className="bg-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-text-muted">Net Flow</div>
              <div className="text-xl font-bold text-text-primary">
                {formatVolume(
                  data.filter(d => d.direction === 'inflow').reduce((sum, d) => sum + d.volume, 0) -
                  data.filter(d => d.direction === 'outflow').reduce((sum, d) => sum + d.volume, 0)
                )}
              </div>
            </div>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-text-muted">Active Flows</div>
              <div className="text-xl font-bold text-text-primary">{data.length}</div>
            </div>
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">{data.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Flow List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text-primary">Recent Smart Money Movements</h3>
        
        <div className="space-y-3">
          {data.map((flow, index) => (
            <div key={index} className="bg-border rounded-lg p-4 hover:bg-border/80 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${
                    flow.direction === 'inflow' ? 'bg-green-500/20' : 'bg-red-500/20'
                  }`}>
                    <div className={getFlowColor(flow)}>
                      {getFlowIcon(flow)}
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-text-primary">{flow.symbol}</span>
                      <span className={`text-sm ${getFlowColor(flow)}`}>
                        {getFlowDirection(flow)}
                      </span>
                    </div>
                    <div className="text-sm text-text-muted">
                      {flow.exchange} • {timeAgo(flow.timestamp)}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-semibold text-text-primary">
                    {formatVolume(flow.volume)}
                  </div>
                  <div className="flex items-center space-x-1 text-sm">
                    <span className="text-text-muted">Confidence:</span>
                    <span className={getConfidenceColor(flow.confidence)}>
                      {flow.confidence}%
                    </span>
                  </div>
                </div>
              </div>

              {flow.description && (
                <div className="mt-3 p-3 bg-surface rounded text-sm text-text-muted">
                  {flow.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}