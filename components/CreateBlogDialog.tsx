'use client'

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Plus, Loader2, AlertCircle } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const blogSchema = z.object({
  title: z.string().min(1, 'Title is required').min(5, 'Title must be at least 5 characters'),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(1, 'Description is required').min(10, 'Description must be at least 10 characters'),
  content: z.string().min(1, 'Content is required').min(20, 'Content must be at least 20 characters'),
  coverImage: z.string().url('Must be a valid URL'),
})

type BlogFormData = z.infer<typeof blogSchema>

interface CreateBlogDialogProps {
  onBlogCreated: () => void
}

export default function CreateBlogDialog({ onBlogCreated }: CreateBlogDialogProps) {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BlogFormData>({
    resolver: zodResolver(blogSchema),
  })

  const createMutation = useMutation({
    mutationFn: async (data: BlogFormData) => {
      const response = await fetch('http://localhost:3001/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          category: [data.category],
          date: new Date().toISOString(),
        }),
      })
      if (!response.ok) {
        throw new Error('Failed to create blog')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      reset()
      setOpen(false)
      onBlogCreated()
    },
  })

  const onSubmit = (data: BlogFormData) => {
    createMutation.mutate(data)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Blog
        </Button>
      </DialogTrigger>
      <DialogContent className="border-slate-700 bg-slate-800 sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-white">Create New Blog</DialogTitle>
          <DialogDescription className="text-slate-400">
            Add a new article to the CA Monk Blog
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-slate-200">
              Title
            </Label>
            <Input
              id="title"
              placeholder="Blog title"
              {...register('title')}
              className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
            />
            {errors.title && (
              <p className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-slate-200">
              Category
            </Label>
            <Input
              id="category"
              placeholder="e.g., FINANCE, TECH"
              {...register('category')}
              className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
            />
            {errors.category && (
              <p className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                {errors.category.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-200">
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="Brief description of the blog"
              {...register('description')}
              className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
            />
            {errors.description && (
              <p className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="coverImage" className="text-slate-200">
              Cover Image URL
            </Label>
            <Input
              id="coverImage"
              placeholder="https://example.com/image.jpg"
              {...register('coverImage')}
              className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500"
            />
            {errors.coverImage && (
              <p className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                {errors.coverImage.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content" className="text-slate-200">
              Content
            </Label>
            <Textarea
              id="content"
              placeholder="Full blog content"
              {...register('content')}
              className="border-slate-600 bg-slate-700 text-white placeholder:text-slate-500 min-h-32"
            />
            {errors.content && (
              <p className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-4 w-4" />
                {errors.content.message}
              </p>
            )}
          </div>

          {createMutation.error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-400">
              <AlertCircle className="h-4 w-4" />
              {createMutation.error instanceof Error ? createMutation.error.message : 'Failed to create blog'}
            </div>
          )}

          <div className="flex gap-3 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-slate-600 text-slate-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createMutation.isPending}
              className="gap-2"
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Blog'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
