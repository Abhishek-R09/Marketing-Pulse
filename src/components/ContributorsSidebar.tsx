'use client'

import { ContributorStats } from '@/lib/types'
import { Users, TrendingUp, Award, ChevronRight } from 'lucide-react'

interface ContributorsSidebarProps {
  contributorStats: ContributorStats[]
  onContributorClick?: (contributor: string) => void
}

export function ContributorsSidebar({
  contributorStats,
  onContributorClick,
}: ContributorsSidebarProps) {
  const topContributors = contributorStats.slice(0, 10)

  if (topContributors.length === 0) {
    return null
  }

  // Get the top 3 for special highlighting
  const top3 = topContributors.slice(0, 3)
  const rest = topContributors.slice(3)

  return (
    <aside className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-accent-50 dark:bg-accent-900/30">
            <Users className="w-5 h-5 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Top Contributors
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Most active story sharers
            </p>
          </div>
        </div>
      </div>

      {/* Top 3 with special styling */}
      <div className="p-4 space-y-3">
        {top3.map((contributor, index) => (
          <button
            key={contributor.name}
            onClick={() => onContributorClick?.(contributor.name)}
            className="w-full flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-700/50 hover:from-gray-100 dark:hover:from-gray-700 transition-all group"
          >
            {/* Rank Badge */}
            <div className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
              index === 0
                ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900/30'
                : index === 1
                ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white'
                : 'bg-gradient-to-br from-orange-300 to-orange-400 text-white'
            }`}>
              {index === 0 ? <Award className="w-4 h-4" /> : index + 1}
            </div>

            {/* Info */}
            <div className="flex-1 text-left">
              <div className="font-medium text-gray-900 dark:text-white">
                {contributor.name}
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <span>{contributor.count} stories</span>
                {contributor.recentCount > 0 && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      {contributor.recentCount} this week
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Arrow */}
            <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>

      {/* Rest of contributors */}
      {rest.length > 0 && (
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 py-2">
            {rest.map((contributor, index) => (
              <button
                key={contributor.name}
                onClick={() => onContributorClick?.(contributor.name)}
                className="w-full flex items-center justify-between py-2.5 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg px-2 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-5">
                    {index + 4}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {contributor.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {contributor.count}
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  )
}
