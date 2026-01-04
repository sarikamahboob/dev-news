# Dev News - News Aggregation Platform

A modern, multilingual news aggregation platform built with Next.js 14, featuring dynamic news cards, modal-based detail views, and comprehensive API endpoints.

## 🚀 Features

### Core Functionality

- **Dynamic News Display**: News cards displayed with dynamic data import
- **Modal & Page Views**: Intercepting routes for modal views, full page on refresh
- **Multi-language Support**: Bengali (bn) and English (en) with auto-detection
- **RESTful API**: Complete CRUD operations for news management
- **Responsive Design**: Modern UI with dark theme and smooth animations

### Technical Features

- **Next.js 14** with App Router
- **Intercepting Routes** for seamless modal navigation
- **Parallel Routing** for optimized performance
- **Dynamic Imports** for JSON data
- **Server Components** for optimal performance
- **Custom Fonts**: DM Sans and Sora from Google Fonts

## 📋 Project Structure

```
assignment-7-dev-news/
├── app/
│   ├── [lang]/                    # Language-based routing
│   │   ├── (.)news/               # Intercepting route for modals
│   │   │   └── [slug]/
│   │   │       └── page.js
│   │   ├── news/                  # News routes
│   │   │   ├── [slug]/
│   │   │   │   ├── page.js        # Full page view
│   │   │   │   └── not-found.js   # News-specific 404
│   │   │   └── component/
│   │   ├── dictionaries/           # Translation files
│   │   ├── layout.js              # Root layout
│   │   ├── page.js                # Home page
│   │   └── not-found.js           # General 404
│   ├── api/
│   │   └── news/
│   │       ├── route.js           # GET all news
│   │       └── [slug]/
│   │           └── route.js       # GET, PATCH, DELETE
│   └── globals.css                # Global styles
├── components/
│   └── common/
│       ├── Header.js              # App header
│       └── Modal.js               # Modal component
├── data/
│   └── data.json                  # News data source
├── utils/
│   └── helper.js                  # Utility functions
├── middleware.js                  # Language detection
└── public/
    └── images/                    # News images
```

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd assignment-7-dev-news
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📡 API Endpoints

### GET `/api/news`

Returns all news articles.

**Response:**

```json
[
  {
    "id": 1,
    "slug": "news-slug",
    "title": "News Title",
    "description": "News description...",
    "author_name": "Author Name",
    "author_avatar": "avatar.jpg",
    "published_date": "2025-12-08",
    "tags": ["Tag1", "Tag2"],
    "upvotes": "3602",
    "downvotes": "10",
    "views": "88702",
    "thumbnail": "thumbnail.webp"
  }
]
```

### GET `/api/news/{slug}`

Returns a specific news article by slug.

**Response:**

```json
{
  "id": 1,
  "slug": "news-slug",
  "title": "News Title",
  ...
}
```

**Error Response (404):**

```json
{
  "error": "News not found"
}
```

### PATCH `/api/news/{slug}`

Updates the `title` and/or `description` of a news article.

**Request Body:**

```json
{
  "title": "Updated Title",
  "description": "Updated description"
}
```

**Response:**
Returns the updated news object.

**Error Responses:**

- `400`: Invalid fields provided (only `title` and `description` allowed)
- `404`: News not found

### DELETE `/api/news/{slug}`

Deletes a news article.

**Response:**
Returns the deleted news object.

**Error Response (404):**

```json
{
  "error": "News not found"
}
```

## 🌐 Multi-language Support

The application supports two languages:

- **English (en)**: Default language
- **Bengali (bn)**: Full translation support

### Language Detection

- Automatically detects browser language preference
- Redirects to appropriate language route (`/en` or `/bn`)
- Manual language switching via URL

### Dictionary Files

- `app/[lang]/dictionaries/en.json` - English translations
- `app/[lang]/dictionaries/bn.json` - Bengali translations

## 🎨 UI Features

### News Cards

- Responsive grid layout (1 column mobile, 2 tablet, 3 desktop)
- Hover animations
- Formatted numbers (2.5K, 1.2M)
- Relative time display (1 day ago, 2 weeks ago)
- Tag badges with custom styling

### Modal View

- Opens on news card click
- Intercepting route pattern: `(.)news/[slug]`
- URL updates to `/news/{slug}`
- Backdrop blur effect
- Close on escape key or backdrop click

### Full Page View

- Accessible via direct URL or page refresh
- Complete news details with engagement metrics
- Author information
- Tag display

## 🔧 Key Technologies

- **Next.js 14**: React framework with App Router
- **React 18**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Next.js Fonts**: Optimized font loading (DM Sans, Sora)
- **Server Components**: Server-side rendering
- **Dynamic Imports**: Runtime data loading

## 📝 Utility Functions

### `formatNumber(num)`

Formats numbers with K/M suffixes.

- `2500` → `2.5K`
- `1200000` → `1.2M`

### `formatTimeAgo(dateString)`

Converts dates to relative time.

- `"1 day ago"`
- `"2 weeks ago"`
- `"1 month ago"`

### `renderTags(tags)`

Renders tag badges with custom styling.

## 🚨 Error Handling

### Not Found Pages

1. **General 404**: For non-existent routes

   - Location: `app/[lang]/not-found.js`
   - Shows generic "Page Not Found" message

2. **News-Specific 404**: For invalid news slugs
   - Location: `app/[lang]/news/[slug]/not-found.js`
   - Shows: "This News with {slug} id was not found!"

## 🎯 Assignment Requirements Checklist

✅ **API Endpoints**

- [x] GET `/api/news` - Returns all news
- [x] GET `/api/news/{slug}` - Returns specific news
- [x] PATCH `/api/news/{slug}` - Updates title/description only
- [x] DELETE `/api/news/{slug}` - Deletes news

✅ **UI Features**

- [x] Dynamic import of `data.json`
- [x] News cards with formatted dates and vote counts
- [x] Modal view on card click
- [x] Full page view on refresh
- [x] Intercepting routes implementation
- [x] Parallel routing

✅ **Error Handling**

- [x] General not-found page
- [x] News-specific not-found page
- [x] API error responses

✅ **Multi-language**

- [x] Bengali and English support
- [x] Auto language detection
- [x] Dictionary-based translations

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy on Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and configure the build

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Intercepting Routes](https://nextjs.org/docs/app/building-your-application/routing/intercepting-routes)
- [Parallel Routes](https://nextjs.org/docs/app/building-your-application/routing/parallel-routes)

## 👨‍💻 Development

### Project Dependencies

- `next`: ^14.0.0
- `react`: ^18.0.0
- `react-dom`: ^18.0.0
- `@formatjs/intl-localematcher`: For language matching
- `negotiator`: For language negotiation

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is part of a learning assignment.

---

**Built with ❤️ using Next.js 14**
