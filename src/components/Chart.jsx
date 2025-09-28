import React from 'react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface border border-border rounded-lg p-3 shadow-lg">
        <p className="text-text-primary text-sm font-medium">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: ${entry.value?.toLocaleString()}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Chart({ data, variant = 'line', height = 300 }) {
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    price: item.price,
    volume: item.volume
  }))

  if (variant === 'area') {
    return (
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(220, 80%, 50%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 40%, 20%)" />
            <XAxis 
              dataKey="time" 
              stroke="hsl(210, 15%, 65%)" 
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(210, 15%, 65%)" 
              fontSize={12}
              domain={['dataMin * 0.99', 'dataMax * 1.01']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(220, 80%, 50%)"
              fillOpacity={1}
              fill="url(#colorPrice)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 40%, 20%)" />
          <XAxis 
            dataKey="time" 
            stroke="hsl(210, 15%, 65%)" 
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(210, 15%, 65%)" 
            fontSize={12}
            domain={['dataMin * 0.99', 'dataMax * 1.01']}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="hsl(220, 80%, 50%)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "hsl(220, 80%, 50%)" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}