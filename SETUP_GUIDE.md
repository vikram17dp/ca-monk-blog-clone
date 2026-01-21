# CA Monk Blog Application - Setup Guide

## Overview
A modern, fully-featured blog application built with Next.js, React, TanStack Query, Tailwind CSS, and shadcn/ui components.

## Tech Stack
- **Framework**: Next.js 16 with React 19
- **State Management**: TanStack Query v5
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Form Handling**: React Hook Form + Zod validation
- **API Client**: Fetch API
- **Backend**: JSON Server

## Prerequisites
- Node.js v18 or higher
- Git
- npm or yarn

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd ca-monk-blog
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start JSON Server (Backend API)
In a separate terminal window:
```bash
npm run server
```
The API will run on: `http://localhost:3001`

### 4. Start Development Server
```bash
npm run dev
```
The application will run on: `http://localhost:3173`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page with QueryClientProvider
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header with CA Monk branding
│   ├── BlogGrid.tsx        # Blog list component with TanStack Query
│   ├── BlogDetail.tsx      # Blog detail view component
│   ├── CreateBlogDialog.tsx # Form for creating new blogs
│   └── ui/                 # shadcn/ui components
└── lib/
    └── utils.ts            # Utility functions
```

## Features Implemented

### ✅ Get All Blogs
- Fetches blogs from `GET /blogs` endpoint
- Uses TanStack Query for caching and state management
- Displays loading skeleton states
- Error handling with user-friendly messages

### ✅ Get Blog by ID
- Single blog view using `GET /blogs/:id` endpoint
- TanStack Query caching for individual blogs
- Shows blog cover image, full content, metadata
- Author information display

### ✅ Create New Blog
- Form with POST `/blogs` endpoint
- Form validation using Zod + React Hook Form
- Optimistic query invalidation
- Error handling and loading states
- Modal dialog interface

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get a specific blog by ID |
| POST | `/blogs` | Create a new blog |

## Sample Blog Object

```json
{
  "id": 1,
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content..."
}
```

## Key Implementation Details

### TanStack Query Setup
- QueryClientProvider wraps the entire application
- Configured with 5-minute staleTime and 10-minute gcTime
- Automatic cache invalidation on blog creation
- Loading and error state management

### Styling
- Dark theme with slate color palette
- Gradient backgrounds for modern appearance
- Responsive grid layout (mobile-first design)
- Smooth transitions and hover effects

### Component Hierarchy
```
Page (QueryClientProvider)
├── Header (CA Monk branding & navigation)
├── BlogGrid (Left panel)
│   └── Blog Cards (TanStack Query)
├── CreateBlogDialog (Form modal)
└── BlogDetail (Right panel - TanStack Query)
```

## Validation Rules

Blog creation form validates:
- ✅ Title: minimum 5 characters
- ✅ Category: required
- ✅ Description: minimum 10 characters
- ✅ Content: minimum 20 characters
- ✅ Cover Image: valid URL format

## Error Handling

- Network errors display user-friendly messages
- JSON Server connection errors show helpful guidance
- Form validation errors displayed per field
- Fallback UI when no blog is selected

## Performance Optimizations

- TanStack Query caching prevents unnecessary API calls
- Skeleton loaders for better UX during loading
- Image lazy loading for cover images
- Efficient component re-renders with proper memoization

## Responsive Design

- Mobile-first approach
- Responsive grid (1 column on mobile, 2 columns on lg screens)
- Touch-friendly buttons and interactive elements
- Adaptive typography and spacing

## Development Notes

- All components are client-side ('use client') due to form interactions
- TanStack Query handles all server state management
- Form state is managed by React Hook Form (lightweight and performant)
- No localStorage used - all data persists via JSON Server

## Troubleshooting

### "Failed to fetch blogs" error
Make sure JSON Server is running:
```bash
npm run server
```

### Port conflicts
If port 3001 is already in use, update the fetch URLs in:
- `components/BlogGrid.tsx`
- `components/BlogDetail.tsx`
- `components/CreateBlogDialog.tsx`

### Form submission fails
Ensure:
1. JSON Server is running on port 3001
2. All required fields are filled
3. Cover image URL is valid
4. Content is at least 20 characters

## Next Steps

- Customize styling with your brand colors
- Add more blog categories
- Implement blog search and filtering
- Add edit/delete blog functionality
- Deploy to Vercel

## Support

For issues or questions, reach out to: developer@camonk.com

---

Built with ❤️ for CA Monk
