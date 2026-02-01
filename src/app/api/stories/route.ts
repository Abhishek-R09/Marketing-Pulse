import { NextRequest, NextResponse } from 'next/server'
import { getStories, getCacheStatus, clearStoriesCache } from '@/lib/google-sheets'
import { calculateAllTrendingScores, getTopTrendingStories } from '@/lib/trending'
import { sortStoriesByDate, getUniqueSources, getUniqueContributors, getContributorStats } from '@/lib/utils'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const refresh = searchParams.get('refresh') === 'true'

    // Clear cache if refresh requested
    if (refresh) {
      clearStoriesCache()
    }

    // Fetch stories from Google Sheets (with caching)
    const rawStories = await getStories(refresh)

    // Calculate trending scores and sort by date
    const storiesWithScores = calculateAllTrendingScores(rawStories)
    const sortedStories = sortStoriesByDate(storiesWithScores)

    // Get top trending stories
    const trendingStories = getTopTrendingStories(rawStories, 3)

    // Get filter options
    const sources = getUniqueSources(rawStories)
    const contributors = getUniqueContributors(rawStories)

    // Get contributor stats
    const contributorStats = getContributorStats(rawStories)

    // Get cache status
    const cacheStatus = getCacheStatus()

    return NextResponse.json({
      success: true,
      data: {
        stories: sortedStories,
        trending: trendingStories,
        filters: {
          sources,
          contributors,
        },
        contributorStats,
        meta: {
          totalCount: sortedStories.length,
          lastUpdated: new Date().toISOString(),
          cacheStatus: {
            isCached: cacheStatus.isCached,
            ageSeconds: cacheStatus.age ? Math.floor(cacheStatus.age / 1000) : null,
            expiresInSeconds: cacheStatus.expiresIn ? Math.floor(cacheStatus.expiresIn / 1000) : null,
          },
        },
      },
    })
  } catch (error) {
    console.error('API Error:', error)

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        data: null,
      },
      { status: 500 }
    )
  }
}
