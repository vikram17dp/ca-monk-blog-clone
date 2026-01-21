'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import Header from '@/components/Header'
import BlogGrid from '@/components/BlogGrid'
import BlogDetail from '@/components/BlogDetail'
import CreateBlogDialog from '@/components/CreateBlogDialog'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
})

export default function Home() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleBlogCreated = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white">CA Monk Blog</h1>
              <p className="mt-2 text-slate-400">
                Stay updated with the latest trends in finance, accounting, and career growth
              </p>
            </div>
            <CreateBlogDialog onBlogCreated={handleBlogCreated} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <BlogGrid
                onSelectBlog={setSelectedBlogId}
                selectedId={selectedBlogId}
                refreshTrigger={refreshTrigger}
              />
            </div>
            <div className="lg:col-span-2">
              {selectedBlogId ? (
                <BlogDetail blogId={selectedBlogId} />
              ) : (
                <div className="flex h-96 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50">
                  <p className="text-slate-400">Select a blog to view details</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  )
}
