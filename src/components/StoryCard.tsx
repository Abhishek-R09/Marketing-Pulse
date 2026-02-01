'use client'

import { Story } from '@/lib/types'
import { formatRelativeDate, getSourceColor } from '@/lib/utils'
import { ExternalLink, Bookmark, BookmarkCheck, User, Calendar, TrendingUp } from 'lucide-react'

interface StoryCardProps {
  story: Story
  isBookmarked?: boolean
  onToggleBookmark?: (storyId: string) => void
  showTrendingBadge?: boolean
  trendingRank?: number
}

export function StoryCard({
  story,
  isBookmarked = false,
  onToggleBookmark,
  showTrendingBadge = false,
  trendingRank,
}: StoryCardProps) {
  const sourceColorClass = getSourceColor(story.source)

  return (
    <article className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">
      {/* Trending Badge */}
      {showTrendingBadge && trendingRank && (
        <div className="absolute top-0 right-0 bg-gradient-to-br from-orange-400 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-bl-lg flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          #{trendingRank}
        </div>
      )}

      <div className="p-5">
        {/* Header with Source and Date */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${sourceColorClass}`}>
            {story.source}
          </span>
          <div className="flex items-center gap-2">
            <span className="flex items-center text-xs text-gray-500 dark:text-gray-400">
              <Calendar className="w-3 h-3 mr-1" />
              {formatRelativeDate(story.date)}
            </span>
            {onToggleBookmark && (
              <button
                onClick={(e) => {
                  e.preventDefault()
                  onToggleBookmark(story.id)
                }}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-4 h-4 text-primary-500" />
                ) : (
                  <Bookmark className="w-4 h-4 text-gray-400 hover:text-primary-500" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Headline */}
        <a
          href={story.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link block"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover/link:text-primary-600 dark:group-hover/link:text-primary-400 transition-colors line-clamp-2">
            {story.headline}
            <ExternalLink className="inline-block w-4 h-4 ml-1.5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
          </h3>
        </a>

        {/* Summary */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {story.summary}
        </p>

        {/* Footer with Contributor */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <User className="w-4 h-4 mr-1.5" />
            <span>Shared by <span className="font-medium text-gray-700 dark:text-gray-300">{story.contributor}</span></span>
          </div>

          {story.trendingScore !== undefined && story.trendingScore > 0 && (
            <div className="flex items-center text-xs text-orange-500">
              <TrendingUp className="w-3 h-3 mr-1" />
              {story.trendingScore.toFixed(0)}
            </div>
          )}
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </article>
  )
}

export function StoryCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full" />
        <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
      <div className="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2" />
      <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
      <div className="space-y-2 mb-4">
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 w-2/3 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
      <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
        <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
      </div>
    </div>
  )
}
