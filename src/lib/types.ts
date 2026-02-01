export interface Story {
  id: string
  date: string
  headline: string
  summary: string
  source: string
  link: string
  contributor: string
  trendingScore?: number
  isBookmarked?: boolean
}

export interface FilterState {
  searchQuery: string
  sources: string[]
  contributors: string[]
  dateRange: DateRangeOption
  customDateStart?: string
  customDateEnd?: string
}

export type DateRangeOption = 'all' | 'last7days' | 'last30days' | 'custom'

export interface StoryFilters {
  sources: string[]
  contributors: string[]
}

export interface WeeklyDigestGroup {
  date: string
  stories: Story[]
}

export interface ContributorStats {
  name: string
  count: number
  recentCount: number
}

export interface CacheData<T> {
  data: T
  timestamp: number
}
