import React from 'react'

export default function MarketHeatmap({ data }) {
  const getHeatmapColor = (sentiment) => {
    if (sentiment >= 80) return 'bg-green-500'
    if (sentiment >= 60) return 'bg-green-400'
    if (sentiment >= 40) return 'bg-yellow-400'
    if (sentiment >= 20) return 'bg-red-400'
    return 'bg-red-500'
  }

  const getTextColor = (sentiment) => {
    return sentiment < 40 ? 'text-white' : 'text-black'
  }

  const getSentimentLabel = (sentiment) => {
    if (sentiment >= 80) return 'Very Bullish'
    if (sentiment >= 60) return 'Bullish'
    if (sentiment >= 40) return 'Neutral'
    if (sentiment >= 20) return 'Bearish'
    return 'Very Bearish'
  }

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex items-center justify-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-text-muted">Very Bearish</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-400 rounded"></div>
          <span className="text-text-muted">Bearish</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span className="text-text-muted">Neutral</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          <span className="text-text-muted">Bullish</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-text-muted">Very Bullish</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {data.map((item, index) => (
          <div
            key={item.symbol}
            className={`
              relative p-4 rounded-lg transition-all duration-200 hover:scale-105 cursor-pointer
              ${getHeatmapColor(item.sentimentScore)} ${getTextColor(item.sentimentScore)}
            `}
          >
            <div className="text-center">
              <div className="font-bold text-lg">{item.symbol}</div>
              <div className="text-sm opacity-90">
                ${item.price.toLocaleString()}
              </div>
              <div className="text-xs mt-2 opacity-75">
                {getSentimentLabel(item.sentimentScore)}
              </div>
              <div className="text-xs font-medium">
                {item.sentimentScore}%
              </div>
            </div>
            
            {/* Price change indicator */}
            <div className="absolute top-2 right-2">
              <div className={`text-xs px-1 py-0.5 rounded ${
                Math.random() > 0.5 ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
              }`}>
                {Math.random() > 0.5 ? '+' : '-'}{(Math.random() * 10).toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        <div className="bg-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-400">
            {data.filter(item => item.sentimentScore >= 60).length}
          </div>
          <div className="text-sm text-text-muted">Bullish Assets</div>
        </div>
        <div className="bg-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {data.filter(item => item.sentimentScore >= 40 && item.sentimentScore < 60).length}
          </div>
          <div className="text-sm text-text-muted">Neutral Assets</div>
        </div>
        <div className="bg-border rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-red-400">
            {data.filter(item => item.sentimentScore < 40).length}
          </div>
          <div className="text-sm text-text-muted">Bearish Assets</div>
        </div>
      </div>
    </div>
  )
}