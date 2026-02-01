import { Story } from './types'
import { differenceInDays, parseISO } from 'date-fns'

// Keywords that boost trending score
const TRENDING_KEYWORDS = [
  'ai', 'artificial intelligence', 'viral', 'breaking', 'exclusive',
  'launch', 'announces', 'partnership', 'acquisition', 'billion',
  'million', 'growth', 'record', 'first', 'new', 'innovation',
  'disruption', 'transformation', 'digital', 'social media',
  'influencer', 'brand', 'campaign', 'marketing', 'strategy'
]

interface SourceFrequency {
  [source: string]: number
}

/**
 * Calculate trending score for a story based on:
 * - Recency (newer stories score higher)
 * - Source frequency (popular sources in recent data)
 * - Keyword presence in headline
 */
export function calculateTrendingScore(
  story: Story,
  allStories: Story[],
  sourceFrequency: SourceFrequency
): number {
  let score = 0

  // 1. Recency Score (0-50 points)
  // Stories from today get 50 points, decreasing by 5 points per day
  const storyDate = parseISO(story.date)
  const today = new Date()
  const daysDiff = differenceInDays(today, storyDate)
  const recencyScore = Math.max(0, 50 - (daysDiff * 5))
  score += recencyScore

  // 2. Source Frequency Score (0-25 points)
  // Sources that appear more frequently in recent data get higher scores
  const maxFrequency = Math.max(...Object.values(sourceFrequency), 1)
  const sourceScore = ((sourceFrequency[story.source] || 0) / maxFrequency) * 25
  score += sourceScore

  // 3. Keyword Score (0-25 points)
  // Check for trending keywords in headline and summary
  const textToSearch = `${story.headline} ${story.summary}`.toLowerCase()
  let keywordMatches = 0

  TRENDING_KEYWORDS.forEach(keyword => {
    if (textToSearch.includes(keyword.toLowerCase())) {
      keywordMatches++
    }
  })

  // Cap at 5 keyword matches for maximum points
  const keywordScore = Math.min(keywordMatches, 5) * 5
  score += keywordScore

  return Math.round(score * 100) / 100
}

/**
 * Calculate source frequency from recent stories (last 14 days)
 */
export function calculateSourceFrequency(stories: Story[]): SourceFrequency {
  const frequency: SourceFrequency = {}
  const today = new Date()
  const twoWeeksAgo = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000)

  stories.forEach(story => {
    const storyDate = parseISO(story.date)
    if (storyDate >= twoWeeksAgo) {
      frequency[story.source] = (frequency[story.source] || 0) + 1
    }
  })

  return frequency
}

/**
 * Get top trending stories
 */
export function getTopTrendingStories(stories: Story[], count: number = 3): Story[] {
  const sourceFrequency = calculateSourceFrequency(stories)

  const storiesWithScores = stories.map(story => ({
    ...story,
    trendingScore: calculateTrendingScore(story, stories, sourceFrequency)
  }))

  return storiesWithScores
    .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
    .slice(0, count)
}

/**
 * Calculate all trending scores for stories
 */
export function calculateAllTrendingScores(stories: Story[]): Story[] {
  const sourceFrequency = calculateSourceFrequency(stories)

  return stories.map(story => ({
    ...story,
    trendingScore: calculateTrendingScore(story, stories, sourceFrequency)
  }))
}
