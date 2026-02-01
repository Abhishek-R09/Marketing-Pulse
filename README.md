# Marketing Pulse

A modern, production-ready web application that automatically pulls curated marketing news from a Google Sheet and displays them as filterable, searchable story cards. Built with Next.js 14, TypeScript, and Tailwind CSS.

![Marketing Pulse](https://via.placeholder.com/800x400?text=Marketing+Pulse)

## Features

### Core Features
- **Story Cards**: Beautiful card-based UI for browsing marketing news
- **Real-time Filtering**: Client-side search and filtering for instant results
- **Trending Stories**: Smart trending algorithm based on recency, source frequency, and keywords
- **Weekly Digest Mode**: Grouped view of weekly stories with copy-to-clipboard functionality
- **Responsive Design**: Mobile-first design that works on all devices

### Additional Features
- **Dark Mode**: Toggle between light and dark themes
- **Bookmarks**: Save stories locally using localStorage
- **Contributor Leaderboard**: See top contributors and their story counts
- **Auto-caching**: 10-minute cache for Google Sheets API calls
- **Skeleton Loading**: Beautiful loading states

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **API**: Google Sheets API v4
- **Deployment**: Optimized for Vercel

## Project Structure

```
Marketing-Pulse/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── stories/
│   │   │       └── route.ts      # API endpoint for fetching stories
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Main page component
│   ├── components/
│   │   ├── ContributorsSidebar.tsx
│   │   ├── FilterBar.tsx
│   │   ├── Header.tsx
│   │   ├── StoryCard.tsx
│   │   ├── TrendingSection.tsx
│   │   └── WeeklyDigest.tsx
│   ├── hooks/
│   │   ├── useBookmarks.ts       # Bookmark state management
│   │   ├── useDarkMode.ts        # Dark mode state management
│   │   └── useStories.ts         # Stories data fetching
│   └── lib/
│       ├── google-sheets.ts      # Google Sheets API integration
│       ├── trending.ts           # Trending score algorithm
│       ├── types.ts              # TypeScript type definitions
│       └── utils.ts              # Utility functions
├── public/
├── .env.example                  # Environment variables template
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- A Google Cloud Platform account
- A Google Sheet with marketing news data

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd Marketing-Pulse
npm install
```

### 2. Create Google API Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable the **Google Sheets API**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

4. Create a Service Account:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Fill in the service account details
   - Click "Create and Continue"
   - Skip role assignment (optional) and click "Continue"
   - Click "Done"

5. Generate a Key:
   - Click on the newly created service account
   - Go to the "Keys" tab
   - Click "Add Key" > "Create new key"
   - Select "JSON" and click "Create"
   - Save the downloaded JSON file securely

6. Share Your Google Sheet:
   - Open your Google Sheet
   - Click "Share"
   - Add the service account email (ends with `@...iam.gserviceaccount.com`)
   - Give it "Viewer" access

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Copy from the downloaded JSON key file
GOOGLE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Get this from your Google Sheet URL
# Example: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit
GOOGLE_SHEET_ID=your-google-sheet-id

# Optional: Specify sheet name (defaults to first sheet)
GOOGLE_SHEET_NAME=Sheet1

# Optional: Cache duration in milliseconds (default: 600000 = 10 minutes)
CACHE_DURATION_MS=600000
```

**Important**: When copying `GOOGLE_PRIVATE_KEY`, make sure to:
- Include the quotes around the entire key
- Replace actual newlines with `\n` characters

### 4. Google Sheet Format

Your Google Sheet should have these columns (in order):

| Column | Header | Description |
|--------|--------|-------------|
| A | Date | Date story was added (any date format) |
| B | Headline | Title of the marketing news |
| C | Summary | 2-4 line summary |
| D | Resource Name | Source publication (e.g., AdAge, Forbes) |
| E | Link | URL to the original article |
| F | Shared by | Name of the contributor |

The first row should be headers.

### 5. Run Locally

```bash
# Development mode
npm run dev

# Open http://localhost:3000
```

### 6. Build for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables in Project Settings
5. Deploy

### Environment Variables on Vercel

Add these in your Vercel project settings:
- `GOOGLE_CLIENT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_SHEET_ID`
- `GOOGLE_SHEET_NAME` (optional)
- `CACHE_DURATION_MS` (optional)

## Trending Algorithm

Stories are scored based on three factors:

1. **Recency (0-50 points)**: Newer stories score higher
   - Today: 50 points
   - Each day older: -5 points

2. **Source Frequency (0-25 points)**: Sources appearing more often recently get boosted

3. **Keywords (0-25 points)**: Headlines containing trending keywords get boosted
   - Keywords: AI, viral, launch, partnership, billion, etc.

## API Reference

### GET /api/stories

Fetch all stories with trending scores.

**Query Parameters:**
- `refresh=true` - Force refresh from Google Sheets (bypass cache)

**Response:**
```json
{
  "success": true,
  "data": {
    "stories": [...],
    "trending": [...],
    "filters": {
      "sources": [...],
      "contributors": [...]
    },
    "contributorStats": [...],
    "meta": {
      "totalCount": 50,
      "lastUpdated": "2024-01-15T10:30:00.000Z",
      "cacheStatus": {
        "isCached": true,
        "ageSeconds": 120,
        "expiresInSeconds": 480
      }
    }
  }
}
```

## Customization

### Adding Source Colors

Edit `src/lib/utils.ts` to add custom colors for sources:

```typescript
const colors: { [key: string]: string } = {
  'AdAge': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  'Your Source': 'bg-custom-100 text-custom-800 dark:bg-custom-900 dark:text-custom-200',
  // Add more...
}
```

### Modifying Trending Keywords

Edit `src/lib/trending.ts` to customize trending keywords:

```typescript
const TRENDING_KEYWORDS = [
  'ai', 'viral', 'launch', 'partnership',
  // Add your keywords...
]
```

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
