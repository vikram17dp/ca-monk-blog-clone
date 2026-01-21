'use client'

import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { AlertCircle } from 'lucide-react'
import { useEffect } from 'react'

interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

interface BlogGridProps {
  onSelectBlog: (id: number) => void
  selectedId: number | null
  refreshTrigger: number
}

export default function BlogGrid({ onSelectBlog, selectedId, refreshTrigger }: BlogGridProps) {
  const { data: blogs, isLoading, error, refetch } = useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: async () => {
      const response = await fetch('http://localhost:3001/blogs')
      if (!response.ok) {
        throw new Error('Failed to fetch blogs')
      }
      return response.json()
    },
  })

  useEffect(() => {
    refetch()
  }, [refreshTrigger, refetch])

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-red-500/50 bg-red-500/10 p-4">
        <AlertCircle className="h-5 w-5 text-red-500" />
        <div className="text-sm text-red-400">Failed to load blogs. Make sure JSON Server is running on port 3001.</div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold text-white">Latest Articles</h2>
      <div className="space-y-3">
        {blogs?.map((blog) => (
          <Card
            key={blog.id}
            onClick={() => onSelectBlog(blog.id)}
            className={`cursor-pointer border transition-all ${
              selectedId === blog.id
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
            }`}
          >
            <div className="p-4">
              <div className="mb-2 flex flex-wrap gap-2">
                {blog.category.map((cat) => (
                  <Badge key={cat} variant="secondary" className="bg-slate-700 text-xs">
                    {cat}
                  </Badge>
                ))}
              </div>
              <h3 className="mb-2 font-semibold text-white line-clamp-2">{blog.title}</h3>
              <p className="mb-3 text-sm text-slate-400 line-clamp-2">{blog.description}</p>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{new Date(blog.date).toLocaleDateString()}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
