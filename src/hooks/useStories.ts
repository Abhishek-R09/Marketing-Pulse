'use client'

import { useState, useEffect, useCallback } from 'react'
import { Story, StoryFilters, ContributorStats } from '@/lib/types'

interface StoriesData {
  stories: Story[]
  trending: Story[]
  filters: StoryFilters
  contributorStats: ContributorStats[]
  meta: {
    totalCount: number
    lastUpdated: string
    cacheStatus: {
      isCached: boolean
      ageSeconds: number | null
      expiresInSeconds: number | null
    }
  }
}

interface UseStoriesResult {
  stories: Story[]
  trending: Story[]
  filters: StoryFilters
  contributorStats: ContributorStats[]
  isLoading: boolean
  error: string | null
  lastUpdated: string | null
  refresh: () => Promise<void>
}

export function useStories(): UseStoriesResult {
  const [data, setData] = useState<StoriesData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStories = useCallback(async (forceRefresh = false) => {
    setIsLoading(true)
    setError(null)

    try {
      const url = forceRefresh ? '/api/stories?refresh=true' : '/api/stories'
      const response = await fetch(url)
      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch stories')
      }

      setData(result.data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const refresh = useCallback(async () => {
    await fetchStories(true)
  }, [fetchStories])

  useEffect(() => {
    fetchStories()
  }, [fetchStories])

  return {
    stories: data?.stories || [],
    trending: data?.trending || [],
    filters: data?.filters || { sources: [], contributors: [] },
    contributorStats: data?.contributorStats || [],
    isLoading,
    error,
    lastUpdated: data?.meta?.lastUpdated || null,
    refresh,
  }
}
