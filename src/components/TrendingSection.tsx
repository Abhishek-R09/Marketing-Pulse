'use client'

import { Story } from '@/lib/types'
import { StoryCard } from './StoryCard'
import { TrendingUp, Flame } from 'lucide-react'

interface TrendingSectionProps {
  stories: Story[]
  bookmarkedIds: Set<string>
  onToggleBookmark: (storyId: string) => void
}

export function TrendingSection({
  stories,
  bookmarkedIds,
  onToggleBookmark,
}: TrendingSectionProps) {
  if (stories.length === 0) {
    return null
  }

  return (
    <section className="mb-10">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 shadow-lg shadow-orange-200 dark:shadow-orange-900/30">
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            Trending Now
            <TrendingUp className="w-5 h-5 text-orange-500" />
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Top stories based on recency, source popularity, and keywords
          </p>
        </div>
      </div>

      {/* Trending Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stories.map((story, index) => (
          <div
            key={story.id}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <StoryCard
              story={story}
              isBookmarked={bookmarkedIds.has(story.id)}
              onToggleBookmark={onToggleBookmark}
              showTrendingBadge={true}
              trendingRank={index + 1}
            />
          </div>
        ))}
      </div>

      {/* Decorative Divider */}
      <div className="mt-10 flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent" />
        <span className="text-sm font-medium text-gray-400 dark:text-gray-500">All Stories</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent" />
      </div>
    </section>
  )
}

export function TrendingSectionSkeleton() {
  return (
    <section className="mb-10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div>
          <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-1" />
          <div className="h-4 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 animate-pulse">
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full mb-3" />
            <div className="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2" />
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2" />
            <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    </section>
  )
}
