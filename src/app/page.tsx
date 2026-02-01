'use client'

import { useState, useMemo } from 'react'
import { useStories } from '@/hooks/useStories'
import { useBookmarks } from '@/hooks/useBookmarks'
import { useDarkMode } from '@/hooks/useDarkMode'
import { FilterState } from '@/lib/types'
import { filterStories } from '@/lib/utils'

import { Header } from '@/components/Header'
import { FilterBar } from '@/components/FilterBar'
import { TrendingSection, TrendingSectionSkeleton } from '@/components/TrendingSection'
import { StoryCard, StoryCardSkeleton } from '@/components/StoryCard'
import { WeeklyDigest } from '@/components/WeeklyDigest'
import { ContributorsSidebar } from '@/components/ContributorsSidebar'
import { AlertCircle, Newspaper } from 'lucide-react'

export default function HomePage() {
  const { stories, trending, filters: availableFilters, contributorStats, isLoading, error, lastUpdated, refresh } = useStories()
  const { bookmarkedIds, toggleBookmark } = useBookmarks()
  const { isDarkMode, toggleDarkMode } = useDarkMode()
  const [isWeeklyMode, setIsWeeklyMode] = useState(false)

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    sources: [],
    contributors: [],
    dateRange: 'all',
  })

  // Filter stories based on current filter state
  const filteredStories = useMemo(() => {
    return filterStories(stories, filters)
  }, [stories, filters])

  // Handle contributor click from sidebar
  const handleContributorClick = (contributor: string) => {
    setFilters(prev => ({
      ...prev,
      contributors: prev.contributors.includes(contributor)
        ? prev.contributors.filter(c => c !== contributor)
        : [...prev.contributors, contributor]
    }))
  }

  // Toggle weekly mode
  const handleToggleWeeklyMode = () => {
    setIsWeeklyMode(!isWeeklyMode)
    // Reset date filter when entering/exiting weekly mode
    if (!isWeeklyMode) {
      setFilters(prev => ({ ...prev, dateRange: 'last7days' }))
    } else {
      setFilters(prev => ({ ...prev, dateRange: 'all' }))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        isWeeklyMode={isWeeklyMode}
        onToggleWeeklyMode={handleToggleWeeklyMode}
        isLoading={isLoading}
        onRefresh={refresh}
        lastUpdated={lastUpdated || undefined}
      />

      {/* Filter Bar - Only show in normal mode */}
      {!isWeeklyMode && (
        <FilterBar
          filters={filters}
          availableFilters={availableFilters}
          onFilterChange={setFilters}
          resultCount={filteredStories.length}
          totalCount={stories.length}
        />
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error State */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <div>
                <h3 className="font-medium text-red-800 dark:text-red-200">
                  Failed to load stories
                </h3>
                <p className="text-sm text-red-600 dark:text-red-300 mt-1">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Weekly Digest Mode */}
        {isWeeklyMode ? (
          <WeeklyDigest
            stories={stories}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
          />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {/* Loading State */}
              {isLoading ? (
                <>
                  <TrendingSectionSkeleton />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <StoryCardSkeleton key={i} />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Trending Section */}
                  {trending.length > 0 && filters.searchQuery === '' && filters.sources.length === 0 && filters.contributors.length === 0 && filters.dateRange === 'all' && (
                    <TrendingSection
                      stories={trending}
                      bookmarkedIds={bookmarkedIds}
                      onToggleBookmark={toggleBookmark}
                    />
                  )}

                  {/* All Stories Grid */}
                  {filteredStories.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      {filteredStories.map((story, index) => (
                        <div
                          key={story.id}
                          className="animate-fade-in"
                          style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
                        >
                          <StoryCard
                            story={story}
                            isBookmarked={bookmarkedIds.has(story.id)}
                            onToggleBookmark={toggleBookmark}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
                        <Newspaper className="w-8 h-8 text-gray-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        No stories found
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                        {filters.searchQuery || filters.sources.length > 0 || filters.contributors.length > 0 || filters.dateRange !== 'all'
                          ? 'Try adjusting your filters to find more stories.'
                          : 'No stories have been added yet. Check back soon!'}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="sticky top-32">
                {/* Contributors Sidebar */}
                {contributorStats.length > 0 && (
                  <ContributorsSidebar
                    contributorStats={contributorStats}
                    onContributorClick={handleContributorClick}
                  />
                )}

                {/* Bookmarked Stories Count */}
                {bookmarkedIds.size > 0 && (
                  <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        Bookmarked Stories
                      </span>
                      <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-lg">
                        {bookmarkedIds.size}
                      </span>
                    </div>
                  </div>
                )}

                {/* Stats Card */}
                {!isLoading && stories.length > 0 && (
                  <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                      Quick Stats
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Total Stories</span>
                        <span className="font-medium text-gray-900 dark:text-white">{stories.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Sources</span>
                        <span className="font-medium text-gray-900 dark:text-white">{availableFilters.sources.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Contributors</span>
                        <span className="font-medium text-gray-900 dark:text-white">{availableFilters.contributors.length}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Marketing Pulse - Curated Marketing News
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Data refreshes every 10 minutes
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
