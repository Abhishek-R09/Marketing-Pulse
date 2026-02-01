import { google } from 'googleapis'
import { Story, CacheData } from './types'
import { generateStoryId } from './utils'

// In-memory cache for stories
let storiesCache: CacheData<Story[]> | null = null

const CACHE_DURATION = parseInt(process.env.CACHE_DURATION_MS || '600000', 10) // 10 minutes default

/**
 * Initialize Google Sheets API client
 */
function getGoogleSheetsClient() {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!clientEmail || !privateKey) {
    throw new Error('Google API credentials not configured. Please set GOOGLE_CLIENT_EMAIL and GOOGLE_PRIVATE_KEY environment variables.')
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })

  return google.sheets({ version: 'v4', auth })
}

/**
 * Parse a row from the Google Sheet into a Story object
 */
function parseRow(row: string[]): Omit<Story, 'id'> | null {
  // Expected columns: Date, Headline, Summary, Resource Name, Link, Shared by
  if (!row || row.length < 5) {
    return null
  }

  const [date, headline, summary, source, link, contributor] = row

  // Skip rows without required fields
  if (!date || !headline) {
    return null
  }

  // Parse and normalize the date
  let normalizedDate: string
  try {
    const parsedDate = new Date(date)
    if (isNaN(parsedDate.getTime())) {
      return null
    }
    normalizedDate = parsedDate.toISOString().split('T')[0]
  } catch {
    return null
  }

  return {
    date: normalizedDate,
    headline: headline.trim(),
    summary: summary?.trim() || '',
    source: source?.trim() || 'Unknown',
    link: link?.trim() || '#',
    contributor: contributor?.trim() || 'Anonymous',
  }
}

/**
 * Fetch stories from Google Sheets
 */
export async function fetchStoriesFromSheet(): Promise<Story[]> {
  const sheetId = process.env.GOOGLE_SHEET_ID
  const sheetName = process.env.GOOGLE_SHEET_NAME || 'Sheet1'

  if (!sheetId) {
    throw new Error('GOOGLE_SHEET_ID environment variable not configured.')
  }

  const sheets = getGoogleSheetsClient()

  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: sheetId,
      range: `${sheetName}!A:F`, // Columns A through F
    })

    const rows = response.data.values

    if (!rows || rows.length === 0) {
      return []
    }

    // Skip header row (first row) and parse data
    const stories: Story[] = []

    for (let i = 1; i < rows.length; i++) {
      const parsed = parseRow(rows[i])
      if (parsed) {
        stories.push({
          ...parsed,
          id: generateStoryId(parsed),
        })
      }
    }

    return stories
  } catch (error) {
    console.error('Error fetching from Google Sheets:', error)
    throw new Error('Failed to fetch stories from Google Sheets. Please check your credentials and sheet ID.')
  }
}

/**
 * Get stories with caching
 */
export async function getStories(forceRefresh = false): Promise<Story[]> {
  const now = Date.now()

  // Return cached data if valid and not forcing refresh
  if (!forceRefresh && storiesCache && (now - storiesCache.timestamp) < CACHE_DURATION) {
    return storiesCache.data
  }

  // Fetch fresh data
  const stories = await fetchStoriesFromSheet()

  // Update cache
  storiesCache = {
    data: stories,
    timestamp: now,
  }

  return stories
}

/**
 * Clear the stories cache
 */
export function clearStoriesCache(): void {
  storiesCache = null
}

/**
 * Get cache status
 */
export function getCacheStatus(): { isCached: boolean; age: number | null; expiresIn: number | null } {
  if (!storiesCache) {
    return { isCached: false, age: null, expiresIn: null }
  }

  const now = Date.now()
  const age = now - storiesCache.timestamp
  const expiresIn = Math.max(0, CACHE_DURATION - age)

  return {
    isCached: true,
    age,
    expiresIn,
  }
}
