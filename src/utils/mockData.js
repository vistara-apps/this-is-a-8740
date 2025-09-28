// Mock data generators for demo purposes

const cryptoSymbols = [
  'BTC', 'ETH', 'BNB', 'XRP', 'ADA', 'SOL', 'DOT', 'DOGE', 'AVAX', 'SHIB',
  'MATIC', 'LTC', 'UNI', 'LINK', 'ATOM', 'FTT', 'ALGO', 'VET', 'ICP', 'TRX'
]

const exchanges = ['Binance', 'Coinbase', 'Kraken', 'FTX', 'KuCoin', 'Huobi']

export function generateMockSignals(count = 10) {
  const signals = []
  
  for (let i = 0; i < count; i++) {
    const symbol = cryptoSymbols[Math.floor(Math.random() * cryptoSymbols.length)]
    const type = Math.random() > 0.5 ? 'pump' : 'dump'
    const confidenceScore = Math.floor(Math.random() * 40) + 60 // 60-100%
    
    const details = [
      'Large volume spike detected',
      'Unusual whale activity observed',
      'Breaking resistance level',
      'Social sentiment surge',
      'Technical pattern confirmation',
      'Exchange flow anomaly detected'
    ]
    
    signals.push({
      signalId: `signal_${Date.now()}_${i}`,
      symbol,
      type,
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString(),
      confidenceScore,
      details: details[Math.floor(Math.random() * details.length)]
    })
  }
  
  return signals.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

export function generateMockMarketData(count = 20) {
  const marketData = []
  
  cryptoSymbols.slice(0, count).forEach(symbol => {
    const basePrice = Math.random() * 50000 + 1000
    const volume = Math.random() * 1000000000 + 10000000
    const sentimentScore = Math.floor(Math.random() * 100)
    
    marketData.push({
      symbol,
      timestamp: new Date().toISOString(),
      price: basePrice,
      volume,
      sentimentScore
    })
  })
  
  // Generate historical data points for charts
  const historicalData = []
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(Date.now() - i * 3600000).toISOString()
    const price = 45000 + Math.sin(i * 0.5) * 5000 + Math.random() * 2000
    const volume = 800000000 + Math.random() * 400000000
    
    historicalData.push({
      symbol: 'BTC',
      timestamp,
      price,
      volume,
      sentimentScore: 75
    })
  }
  
  return historicalData
}

export function generateMockFlowData(count = 15) {
  const flowData = []
  
  for (let i = 0; i < count; i++) {
    const symbol = cryptoSymbols[Math.floor(Math.random() * cryptoSymbols.length)]
    const direction = Math.random() > 0.5 ? 'inflow' : 'outflow'
    const volume = Math.random() * 100000000 + 1000000 // $1M - $100M
    const confidence = Math.floor(Math.random() * 40) + 60 // 60-100%
    const exchange = exchanges[Math.floor(Math.random() * exchanges.length)]
    
    const descriptions = [
      'Large institutional transfer detected',
      'Whale movement from cold storage',
      'Exchange arbitrage opportunity',
      'DeFi protocol interaction',
      'Cross-chain bridge activity',
      'Market maker rebalancing'
    ]
    
    flowData.push({
      symbol,
      direction,
      volume,
      confidence,
      exchange,
      timestamp: new Date(Date.now() - Math.random() * 7200000).toISOString(),
      description: descriptions[Math.floor(Math.random() * descriptions.length)]
    })
  }
  
  return flowData.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}