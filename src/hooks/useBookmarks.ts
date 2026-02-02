'use client'

import { useState, useEffect, useCallback } from 'react'

const BOOKMARKS_STORAGE_KEY = 'marketing-pulse-bookmarks'

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set())
  const [isLoaded, setIsLoaded] = useState(false)

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(BOOKMARKS_STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setBookmarkedIds(new Set(parsed))
        }
      }
    } catch (error) {
      console.error('Failed to load bookmarks:', error)
    }
    setIsLoaded(true)
  }, [])

  // Save bookmarks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(
          BOOKMARKS_STORAGE_KEY,
          JSON.stringify(Array.from(bookmarkedIds))
        )
      } catch (error) {
        console.error('Failed to save bookmarks:', error)
      }
    }
  }, [bookmarkedIds, isLoaded])

  const toggleBookmark = useCallback((storyId: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev)
      if (next.has(storyId)) {
        next.delete(storyId)
      } else {
        next.add(storyId)
      }
      return next
    })
  }, [])

  const isBookmarked = useCallback(
    (storyId: string) => bookmarkedIds.has(storyId),
    [bookmarkedIds]
  )

  const clearAllBookmarks = useCallback(() => {
    setBookmarkedIds(new Set())
  }, [])

  return {
    bookmarkedIds,
    toggleBookmark,
    isBookmarked,
    clearAllBookmarks,
    bookmarkCount: bookmarkedIds.size,
  }
}
