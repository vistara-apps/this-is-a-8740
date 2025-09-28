import React, { useState } from 'react'
import { ChevronUp, ChevronDown, Filter } from 'lucide-react'

export default function DataTable({ data, type = 'default' }) {
  const [sortField, setSortField] = useState(null)
  const [sortDirection, setSortDirection] = useState('asc')
  const [filter, setFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredData = data.filter(item => {
    if (!filter) return true
    return Object.values(item).some(value => 
      value.toString().toLowerCase().includes(filter.toLowerCase())
    )
  })

  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortField) return 0
    
    const aVal = a[sortField]
    const bVal = b[sortField]
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal
    }
    
    return sortDirection === 'asc' 
      ? aVal.toString().localeCompare(bVal.toString())
      : bVal.toString().localeCompare(aVal.toString())
  })

  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const totalPages = Math.ceil(sortedData.length / itemsPerPage)

  const renderSortIcon = (field) => {
    if (sortField !== field) return null
    return sortDirection === 'asc' ? 
      <ChevronUp className="w-4 h-4" /> : 
      <ChevronDown className="w-4 h-4" />
  }

  const getColumns = () => {
    if (type === 'signals') {
      return [
        { key: 'symbol', label: 'Symbol', sortable: true },
        { key: 'type', label: 'Type', sortable: true },
        { key: 'confidenceScore', label: 'Confidence', sortable: true },
        { key: 'timestamp', label: 'Time', sortable: true },
        { key: 'details', label: 'Details', sortable: false }
      ]
    }
    
    return [
      { key: 'symbol', label: 'Symbol', sortable: true },
      { key: 'price', label: 'Price', sortable: true },
      { key: 'volume', label: 'Volume', sortable: true },
      { key: 'sentimentScore', label: 'Sentiment', sortable: true }
    ]
  }

  const formatValue = (value, key) => {
    if (key === 'timestamp') {
      return new Date(value).toLocaleString()
    }
    if (key === 'price') {
      return `$${value.toLocaleString()}`
    }
    if (key === 'volume') {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    if (key === 'confidenceScore' || key === 'sentimentScore') {
      return `${value}%`
    }
    if (key === 'type') {
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          value === 'pump' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {value.toUpperCase()}
        </span>
      )
    }
    return value
  }

  const columns = getColumns()

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Filter data..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-border text-text-primary rounded-md border border-border focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              {columns.map((column) => (
                <th 
                  key={column.key}
                  className={`text-left py-3 px-4 text-text-muted font-medium ${
                    column.sortable ? 'cursor-pointer hover:text-text-primary' : ''
                  }`}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.label}</span>
                    {column.sortable && renderSortIcon(column.key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={item.signalId || item.symbol || index} className="border-b border-border hover:bg-border/50">
                {columns.map((column) => (
                  <td key={column.key} className="py-3 px-4 text-text-primary">
                    {formatValue(item[column.key], column.key)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-text-muted">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} results
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm bg-border text-text-primary rounded disabled:opacity-50 hover:bg-border/80"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm text-text-primary">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm bg-border text-text-primary rounded disabled:opacity-50 hover:bg-border/80"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}