import React from 'react'
import { TrendingUp, TrendingDown, Clock, Target } from 'lucide-react'

export default function SignalCard({ signal, variant = 'default' }) {
  const isPump = signal.type === 'pump'
  const cardClass = variant === 'pump' ? 'border-green-500/20 bg-green-500/5' 
    : variant === 'dump' ? 'border-red-500/20 bg-red-500/5'
    : isPump ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'

  const getConfidenceColor = (score) => {
    if (score >= 80) return 'text-green-400'
    if (score >= 60) return 'text-yellow-400'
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
    <div className={`
      relative p-4 rounded-lg border transition-all duration-200 hover:scale-105 cursor-pointer
      ${cardClass}
    `}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {isPump ? (
            <TrendingUp className="w-5 h-5 text-green-400" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-400" />
          )}
          <span className="font-semibold text-text-primary">{signal.symbol}</span>
        </div>
        <div className="flex items-center space-x-1 text-xs text-text-muted">
          <Clock className="w-3 h-3" />
          <span>{timeAgo(signal.timestamp)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-muted">Type</span>
          <span className={`text-sm font-medium ${isPump ? 'text-green-400' : 'text-red-400'}`}>
            {signal.type.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-text-muted">Confidence</span>
          <div className="flex items-center space-x-1">
            <Target className="w-3 h-3 text-text-muted" />
            <span className={`text-sm font-medium ${getConfidenceColor(signal.confidenceScore)}`}>
              {signal.confidenceScore}%
            </span>
          </div>
        </div>

        {signal.details && (
          <div className="mt-3 p-2 bg-border rounded text-xs text-text-muted">
            {signal.details}
          </div>
        )}
      </div>

      {/* Pulse animation for high confidence signals */}
      {signal.confidenceScore >= 80 && (
        <div className="absolute -inset-1 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 rounded-lg blur opacity-25 animate-pulse"></div>
      )}
    </div>
  )
}