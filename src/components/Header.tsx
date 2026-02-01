'use client'

import { Sun, Moon, RefreshCw, Zap } from 'lucide-react'

interface HeaderProps {
  isDarkMode: boolean
  onToggleDarkMode: () => void
  isWeeklyMode: boolean
  onToggleWeeklyMode: () => void
  isLoading: boolean
  onRefresh: () => void
  lastUpdated?: string
}

export function Header({
  isDarkMode,
  onToggleDarkMode,
  isWeeklyMode,
  onToggleWeeklyMode,
  isLoading,
  onRefresh,
  lastUpdated,
}: HeaderProps) {
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Marketing Pulse
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                Curated Marketing News
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Weekly Mode Toggle */}
            <button
              onClick={onToggleWeeklyMode}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                isWeeklyMode
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-200 dark:shadow-primary-900/30'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">This Week's Pulse</span>
              <span className="sm:hidden">Weekly</span>
            </button>

            {/* Refresh Button */}
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
              title={lastUpdated ? `Last updated: ${new Date(lastUpdated).toLocaleTimeString()}` : 'Refresh data'}
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
