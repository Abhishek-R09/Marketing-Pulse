'use client'

import { useState } from 'react'
import { Story, WeeklyDigestGroup } from '@/lib/types'
import { getWeeklyStories, groupStoriesByDate, generateWeeklyDigestText, formatDisplayDate } from '@/lib/utils'
import { StoryCard } from './StoryCard'
import { Calendar, Copy, Check, ChevronDown, ChevronRight, Zap } from 'lucide-react'
import { format, parseISO } from 'date-fns'

interface WeeklyDigestProps {
  stories: Story[]
  bookmarkedIds: Set<string>
  onToggleBookmark: (storyId: string) => void
}

export function WeeklyDigest({
  stories,
  bookmarkedIds,
  onToggleBookmark,
}: WeeklyDigestProps) {
  const [copied, setCopied] = useState(false)
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set())

  const weeklyStories = getWeeklyStories(stories)
  const groupedStories = groupStoriesByDate(weeklyStories)

  const handleCopyDigest = async () => {
    const digestText = generateWeeklyDigestText(stories)

    try {
      await navigator.clipboard.writeText(digestText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const toggleDateExpansion = (date: string) => {
    const newExpanded = new Set(expandedDates)
    if (newExpanded.has(date)) {
      newExpanded.delete(date)
    } else {
      newExpanded.add(date)
    }
    setExpandedDates(newExpanded)
  }

  const expandAll = () => {
    setExpandedDates(new Set(groupedStories.map(g => g.date)))
  }

  const collapseAll = () => {
    setExpandedDates(new Set())
  }

  if (weeklyStories.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <Calendar className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          No stories this week
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          There are no stories from the past 7 days. Check back soon for the latest marketing news!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-200 dark:shadow-primary-900/30">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              This Week's Pulse
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {weeklyStories.length} stories from the last 7 days
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={expandAll}
              className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              Collapse All
            </button>
          </div>

          <button
            onClick={handleCopyDigest}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-primary-500 hover:bg-primary-600 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Weekly Summary
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grouped Stories */}
      <div className="space-y-4">
        {groupedStories.map((group) => {
          const isExpanded = expandedDates.has(group.date)
          const formattedDate = format(parseISO(group.date), 'EEEE, MMMM d, yyyy')

          return (
            <div
              key={group.date}
              className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800"
            >
              {/* Date Header */}
              <button
                onClick={() => toggleDateExpansion(group.date)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30">
                    <Calendar className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {formattedDate}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {group.stories.length} {group.stories.length === 1 ? 'story' : 'stories'}
                    </p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>

              {/* Stories */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-700">
                  {group.stories.map((story) => (
                    <StoryCard
                      key={story.id}
                      story={story}
                      isBookmarked={bookmarkedIds.has(story.id)}
                      onToggleBookmark={onToggleBookmark}
                    />
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
