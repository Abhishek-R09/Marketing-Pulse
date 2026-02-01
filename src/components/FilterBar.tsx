'use client'

import { useState, useRef, useEffect } from 'react'
import { FilterState, DateRangeOption, StoryFilters } from '@/lib/types'
import { Search, Filter, X, ChevronDown, Calendar, Check } from 'lucide-react'

interface FilterBarProps {
  filters: FilterState
  availableFilters: StoryFilters
  onFilterChange: (filters: FilterState) => void
  resultCount: number
  totalCount: number
}

export function FilterBar({
  filters,
  availableFilters,
  onFilterChange,
  resultCount,
  totalCount,
}: FilterBarProps) {
  const [showSourceDropdown, setShowSourceDropdown] = useState(false)
  const [showContributorDropdown, setShowContributorDropdown] = useState(false)
  const [showDateDropdown, setShowDateDropdown] = useState(false)

  const sourceRef = useRef<HTMLDivElement>(null)
  const contributorRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sourceRef.current && !sourceRef.current.contains(event.target as Node)) {
        setShowSourceDropdown(false)
      }
      if (contributorRef.current && !contributorRef.current.contains(event.target as Node)) {
        setShowContributorDropdown(false)
      }
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setShowDateDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchChange = (value: string) => {
    onFilterChange({ ...filters, searchQuery: value })
  }

  const handleSourceToggle = (source: string) => {
    const newSources = filters.sources.includes(source)
      ? filters.sources.filter(s => s !== source)
      : [...filters.sources, source]
    onFilterChange({ ...filters, sources: newSources })
  }

  const handleContributorToggle = (contributor: string) => {
    const newContributors = filters.contributors.includes(contributor)
      ? filters.contributors.filter(c => c !== contributor)
      : [...filters.contributors, contributor]
    onFilterChange({ ...filters, contributors: newContributors })
  }

  const handleDateRangeChange = (range: DateRangeOption) => {
    onFilterChange({ ...filters, dateRange: range })
    if (range !== 'custom') {
      setShowDateDropdown(false)
    }
  }

  const handleCustomDateChange = (field: 'customDateStart' | 'customDateEnd', value: string) => {
    onFilterChange({ ...filters, [field]: value })
  }

  const clearAllFilters = () => {
    onFilterChange({
      searchQuery: '',
      sources: [],
      contributors: [],
      dateRange: 'all',
      customDateStart: undefined,
      customDateEnd: undefined,
    })
  }

  const hasActiveFilters =
    filters.searchQuery ||
    filters.sources.length > 0 ||
    filters.contributors.length > 0 ||
    filters.dateRange !== 'all'

  const dateRangeLabels: Record<DateRangeOption, string> = {
    all: 'All Time',
    last7days: 'Last 7 Days',
    last30days: 'Last 30 Days',
    custom: 'Custom Range',
  }

  return (
    <div className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search headlines and summaries..."
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder-gray-400"
          />
          {filters.searchQuery && (
            <button
              onClick={() => handleSearchChange('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Filter className="w-4 h-4 mr-2" />
            Filters:
          </div>

          {/* Source Filter */}
          <div ref={sourceRef} className="relative">
            <button
              onClick={() => setShowSourceDropdown(!showSourceDropdown)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                filters.sources.length > 0
                  ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-300'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <span className="text-sm">
                Source
                {filters.sources.length > 0 && ` (${filters.sources.length})`}
              </span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {showSourceDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 max-h-64 overflow-y-auto z-50">
                {availableFilters.sources.map((source) => (
                  <button
                    key={source}
                    onClick={() => handleSourceToggle(source)}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                      filters.sources.includes(source)
                        ? 'bg-primary-500 border-primary-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {filters.sources.includes(source) && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{source}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contributor Filter */}
          <div ref={contributorRef} className="relative">
            <button
              onClick={() => setShowContributorDropdown(!showContributorDropdown)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                filters.contributors.length > 0
                  ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-300'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <span className="text-sm">
                Contributor
                {filters.contributors.length > 0 && ` (${filters.contributors.length})`}
              </span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {showContributorDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 max-h-64 overflow-y-auto z-50">
                {availableFilters.contributors.map((contributor) => (
                  <button
                    key={contributor}
                    onClick={() => handleContributorToggle(contributor)}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                      filters.contributors.includes(contributor)
                        ? 'bg-primary-500 border-primary-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {filters.contributors.includes(contributor) && (
                        <Check className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{contributor}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Date Range Filter */}
          <div ref={dateRef} className="relative">
            <button
              onClick={() => setShowDateDropdown(!showDateDropdown)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors ${
                filters.dateRange !== 'all'
                  ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-300'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{dateRangeLabels[filters.dateRange]}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {showDateDropdown && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                {(Object.keys(dateRangeLabels) as DateRangeOption[]).map((range) => (
                  <button
                    key={range}
                    onClick={() => handleDateRangeChange(range)}
                    className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                      filters.dateRange === range ? 'bg-gray-50 dark:bg-gray-700' : ''
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      filters.dateRange === range
                        ? 'bg-primary-500 border-primary-500'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {filters.dateRange === range && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{dateRangeLabels[range]}</span>
                  </button>
                ))}

                {filters.dateRange === 'custom' && (
                  <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 mt-2">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Start Date</label>
                        <input
                          type="date"
                          value={filters.customDateStart || ''}
                          onChange={(e) => handleCustomDateChange('customDateStart', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">End Date</label>
                        <input
                          type="date"
                          value={filters.customDateEnd || ''}
                          onChange={(e) => handleCustomDateChange('customDateEnd', e.target.value)}
                          className="w-full px-2 py-1.5 text-sm border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
              Clear All
            </button>
          )}

          {/* Result Count */}
          <div className="ml-auto text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{resultCount}</span>
            {resultCount !== totalCount && (
              <> of <span className="font-semibold text-gray-900 dark:text-white">{totalCount}</span></>
            )} stories
          </div>
        </div>
      </div>
    </div>
  )
}
