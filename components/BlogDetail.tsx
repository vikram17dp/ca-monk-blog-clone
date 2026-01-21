'use client'

import { useQuery } from '@tanstack/react-query'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

export default function BlogDetail({ blogId }: { blogId: number }) {
  const { data: blog, isLoading, error } = useQuery<Blog>({
    queryKey: ['blog', blogId],
    queryFn: async () => {
      const response = await fetch(`http://localhost:3001/blogs/${blogId}`)
      if (!response.ok) {
        throw new Error('Failed to fetch blog')
      }
      return response.json()
    },
  })

  if (isLoading) {
    return (
      <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    )
  }

  if (error || !blog) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-red-500/50 bg-red-500/10 p-4">
        <AlertCircle className="h-5 w-5 text-red-500" />
        <div className="text-sm text-red-400">Failed to load blog details.</div>
      </div>
    )
  }

  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800/50 overflow-hidden">
      <div className="relative h-96 overflow-hidden">
        <img
          src={blog.coverImage || "/placeholder.svg"}
          alt={blog.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
      </div>

      <div className="p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h1 className="mb-3 text-3xl font-bold text-white">{blog.title}</h1>
            <div className="mb-4 flex flex-wrap gap-2">
              {blog.category.map((cat) => (
                <Badge key={cat} variant="default" className="bg-blue-600">
                  {cat}
                </Badge>
              ))}
            </div>
          </div>
          <Button size="sm" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>

        <div className="mb-6 flex items-center gap-4 border-y border-slate-700 py-4 text-sm text-slate-400">
          <span className="uppercase tracking-wide">
            {blog.category[0]} • {Math.ceil(blog.content.split(' ').length / 200)} min read
          </span>
          <span>{new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}</span>
        </div>

        <div className="mb-6">
          <p className="mb-6 text-lg text-slate-300">{blog.description}</p>
          <div className="prose prose-invert max-w-none">
            <div className="space-y-4 text-slate-200">
              {blog.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
              <span className="text-sm font-bold text-white">AM</span>
            </div>
            <div>
              <p className="font-semibold text-white">Written by Arjun Mehta</p>
              <p className="text-sm text-slate-400">Senior Financial Analyst</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
