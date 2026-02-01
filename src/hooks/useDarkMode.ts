'use client'

import { useState, useEffect, useCallback } from 'react'

const DARK_MODE_STORAGE_KEY = 'marketing-pulse-dark-mode'

export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load preference from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(DARK_MODE_STORAGE_KEY)

      if (stored !== null) {
        setIsDarkMode(stored === 'true')
      } else {
        // Check system preference
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        setIsDarkMode(systemPrefersDark)
      }
    } catch (error) {
      console.error('Failed to load dark mode preference:', error)
    }
    setIsLoaded(true)
  }, [])

  // Update document class and localStorage when dark mode changes
  useEffect(() => {
    if (isLoaded) {
      if (isDarkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }

      try {
        localStorage.setItem(DARK_MODE_STORAGE_KEY, String(isDarkMode))
      } catch (error) {
        console.error('Failed to save dark mode preference:', error)
      }
    }
  }, [isDarkMode, isLoaded])

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode((prev) => !prev)
  }, [])

  return {
    isDarkMode,
    toggleDarkMode,
    isLoaded,
  }
}
