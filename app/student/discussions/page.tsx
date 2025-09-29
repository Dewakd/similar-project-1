'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  MessageSquare,
  Users,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Pin,
  Lock,
  Eye,
  Search,
  Filter,
  Plus,
  Send,
  Paperclip,
  Image,
  Video,
  FileText,
  MoreHorizontal,
  Flag,
  Bookmark,
  Share,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp,
  Star,
  Award,
  TrendingUp,
  Calendar,
  Hash,
  AtSign,
  AlertCircle,
  CheckCircle,
  Info,
  HelpCircle,
  Lightbulb,
  BookOpen,
  Target,
  Zap,
  Heart,
  MessageCircle,
  UserCheck,
  Crown,
  Shield
} from 'lucide-react'

// Mock data based on ERD structure
interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'student' | 'lecturer' | 'admin'
  reputation: number
  badges: string[]
  joinedAt: string
}

interface Course {
  id: string
  title: string
  code: string
}

interface DiscussionCategory {
  id: string
  name: string
  description: string
  color: string
  icon: string
  postCount: number
  isModerated: boolean
}

interface DiscussionPost {
  id: string
  title: string
  content: string
  categoryId: string
  courseId?: string
  authorId: string
  author: User
  isPinned: boolean
  isLocked: boolean
  isResolved: boolean
  tags: string[]
  upvotes: number
  downvotes: number
  replyCount: number
  viewCount: number
  lastActivity: string
  createdAt: string
  updatedAt: string
  attachments?: {
    id: string
    name: string
    type: 'image' | 'video' | 'document'
    url: string
    size: number
  }[]
}

interface DiscussionReply {
  id: string
  postId: string
  content: string
  authorId: string
  author: User
  parentReplyId?: string
  upvotes: number
  downvotes: number
  isAcceptedAnswer: boolean
  createdAt: string
  updatedAt: string
  attachments?: {
    id: string
    name: string
    type: 'image' | 'video' | 'document'
    url: string
    size: number
  }[]
}

export default function DiscussionsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'my-posts' | 'bookmarked' | 'trending'>('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'unanswered' | 'resolved'>('latest')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<DiscussionPost | null>(null)
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostContent, setNewPostContent] = useState('')
  const [newPostCategory, setNewPostCategory] = useState('')
  const [newPostTags, setNewPostTags] = useState('')
  const [replyContent, setReplyContent] = useState('')
  const [showReplies, setShowReplies] = useState<Record<string, boolean>>({})

  // Mock data
  const currentUser: User = {
    id: 'user-1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20student%20avatar%20friendly%20smile&image_size=square',
    role: 'student',
    reputation: 1250,
    badges: ['Active Contributor', 'Helpful'],
    joinedAt: '2024-01-15T00:00:00Z'
  }

  const categories: DiscussionCategory[] = [
    {
      id: 'general',
      name: 'General Discussion',
      description: 'General course-related discussions',
      color: 'blue',
      icon: 'MessageSquare',
      postCount: 156,
      isModerated: false
    },
    {
      id: 'questions',
      name: 'Q&A',
      description: 'Ask questions and get help',
      color: 'green',
      icon: 'HelpCircle',
      postCount: 89,
      isModerated: true
    },
    {
      id: 'assignments',
      name: 'Assignments',
      description: 'Assignment-related discussions',
      color: 'orange',
      icon: 'FileText',
      postCount: 45,
      isModerated: true
    },
    {
      id: 'projects',
      name: 'Projects',
      description: 'Project collaboration and showcase',
      color: 'purple',
      icon: 'Target',
      postCount: 32,
      isModerated: false
    },
    {
      id: 'resources',
      name: 'Resources',
      description: 'Share useful resources and materials',
      color: 'indigo',
      icon: 'BookOpen',
      postCount: 67,
      isModerated: false
    },
    {
      id: 'announcements',
      name: 'Announcements',
      description: 'Important course announcements',
      color: 'red',
      icon: 'AlertCircle',
      postCount: 12,
      isModerated: true
    }
  ]

  const posts: DiscussionPost[] = [
    {
      id: 'post-1',
      title: 'How to implement custom React hooks effectively?',
      content: 'I\'m working on a project and need to create custom hooks for state management. What are the best practices for creating reusable and efficient custom hooks?',
      categoryId: 'questions',
      courseId: 'course-1',
      authorId: 'user-2',
      author: {
        id: 'user-2',
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=female%20student%20avatar%20professional&image_size=square',
        role: 'student',
        reputation: 890,
        badges: ['Quick Learner'],
        joinedAt: '2024-02-01T00:00:00Z'
      },
      isPinned: false,
      isLocked: false,
      isResolved: false,
      tags: ['react', 'hooks', 'custom-hooks', 'state-management'],
      upvotes: 15,
      downvotes: 2,
      replyCount: 8,
      viewCount: 124,
      lastActivity: '2024-03-14T14:30:00Z',
      createdAt: '2024-03-13T09:15:00Z',
      updatedAt: '2024-03-13T09:15:00Z'
    },
    {
      id: 'post-2',
      title: 'Assignment 3: React Component Architecture - Discussion',
      content: 'Let\'s discuss the best approaches for the component architecture assignment. Share your ideas and get feedback from peers.',
      categoryId: 'assignments',
      courseId: 'course-1',
      authorId: 'lecturer-1',
      author: {
        id: 'lecturer-1',
        name: 'Dr. Michael Chen',
        email: 'michael.chen@university.edu',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professor%20avatar%20professional%20friendly&image_size=square',
        role: 'lecturer',
        reputation: 2500,
        badges: ['Expert', 'Mentor'],
        joinedAt: '2023-08-01T00:00:00Z'
      },
      isPinned: true,
      isLocked: false,
      isResolved: false,
      tags: ['assignment', 'architecture', 'components'],
      upvotes: 23,
      downvotes: 0,
      replyCount: 15,
      viewCount: 89,
      lastActivity: '2024-03-14T16:45:00Z',
      createdAt: '2024-03-12T10:00:00Z',
      updatedAt: '2024-03-12T10:00:00Z'
    },
    {
      id: 'post-3',
      title: 'Useful TypeScript resources and cheat sheets',
      content: 'I\'ve compiled a list of helpful TypeScript resources that have helped me throughout the course. Feel free to add your own recommendations!',
      categoryId: 'resources',
      courseId: 'course-1',
      authorId: 'user-3',
      author: {
        id: 'user-3',
        name: 'Alex Rodriguez',
        email: 'alex@example.com',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20helpful%20contributor&image_size=square',
        role: 'student',
        reputation: 1450,
        badges: ['Resource Contributor', 'Helpful'],
        joinedAt: '2024-01-20T00:00:00Z'
      },
      isPinned: false,
      isLocked: false,
      isResolved: false,
      tags: ['typescript', 'resources', 'cheat-sheet', 'learning'],
      upvotes: 31,
      downvotes: 1,
      replyCount: 12,
      viewCount: 203,
      lastActivity: '2024-03-14T11:20:00Z',
      createdAt: '2024-03-11T15:30:00Z',
      updatedAt: '2024-03-11T15:30:00Z'
    },
    {
      id: 'post-4',
      title: 'Study group for final project - React E-commerce App',
      content: 'Looking to form a study group for the final project. We can share ideas, review each other\'s code, and help troubleshoot issues together.',
      categoryId: 'projects',
      courseId: 'course-1',
      authorId: 'user-4',
      author: {
        id: 'user-4',
        name: 'Emma Thompson',
        email: 'emma@example.com',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=female%20student%20collaborative%20team%20player&image_size=square',
        role: 'student',
        reputation: 720,
        badges: ['Team Player'],
        joinedAt: '2024-02-10T00:00:00Z'
      },
      isPinned: false,
      isLocked: false,
      isResolved: true,
      tags: ['study-group', 'final-project', 'collaboration', 'e-commerce'],
      upvotes: 18,
      downvotes: 0,
      replyCount: 9,
      viewCount: 67,
      lastActivity: '2024-03-13T20:15:00Z',
      createdAt: '2024-03-10T14:45:00Z',
      updatedAt: '2024-03-10T14:45:00Z'
    }
  ]

  const replies: DiscussionReply[] = [
    {
      id: 'reply-1',
      postId: 'post-1',
      content: 'Great question! Here are some best practices I\'ve learned: 1) Keep hooks focused on a single responsibility, 2) Use proper dependency arrays, 3) Consider performance implications with useMemo and useCallback.',
      authorId: 'user-5',
      author: {
        id: 'user-5',
        name: 'David Kim',
        email: 'david@example.com',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=male%20student%20helpful%20expert&image_size=square',
        role: 'student',
        reputation: 1680,
        badges: ['Expert Helper', 'React Specialist'],
        joinedAt: '2023-12-01T00:00:00Z'
      },
      upvotes: 12,
      downvotes: 0,
      isAcceptedAnswer: true,
      createdAt: '2024-03-13T10:30:00Z',
      updatedAt: '2024-03-13T10:30:00Z'
    },
    {
      id: 'reply-2',
      postId: 'post-1',
      content: 'I\'d also recommend checking out the React documentation on custom hooks. They have some excellent examples and patterns to follow.',
      authorId: 'lecturer-1',
      author: {
        id: 'lecturer-1',
        name: 'Dr. Michael Chen',
        email: 'michael.chen@university.edu',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professor%20avatar%20professional%20friendly&image_size=square',
        role: 'lecturer',
        reputation: 2500,
        badges: ['Expert', 'Mentor'],
        joinedAt: '2023-08-01T00:00:00Z'
      },
      upvotes: 8,
      downvotes: 0,
      isAcceptedAnswer: false,
      createdAt: '2024-03-13T14:15:00Z',
      updatedAt: '2024-03-13T14:15:00Z'
    }
  ]

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || post.categoryId === selectedCategory
    
    if (activeTab === 'my-posts') {
      return matchesSearch && matchesCategory && post.authorId === currentUser.id
    }
    
    return matchesSearch && matchesCategory
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes)
      case 'unanswered':
        return a.replyCount - b.replyCount
      case 'resolved':
        return Number(b.isResolved) - Number(a.isResolved)
      default: // latest
        return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
    }
  })

  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    return category?.color || 'gray'
  }

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId)
    switch (category?.icon) {
      case 'HelpCircle': return HelpCircle
      case 'FileText': return FileText
      case 'Target': return Target
      case 'BookOpen': return BookOpen
      case 'AlertCircle': return AlertCircle
      default: return MessageSquare
    }
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Just now'
    if (diffInHours < 24) return `${diffInHours}h ago`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`
    return date.toLocaleDateString()
  }

  const handleCreatePost = () => {
    // Create post logic would go here
    console.log('Creating post:', { newPostTitle, newPostContent, newPostCategory, newPostTags })
    setShowCreateModal(false)
    setNewPostTitle('')
    setNewPostContent('')
    setNewPostCategory('')
    setNewPostTags('')
  }

  const handleReply = (postId: string) => {
    // Reply logic would go here
    console.log('Replying to post:', postId, replyContent)
    setReplyContent('')
  }

  const toggleReplies = (postId: string) => {
    setShowReplies(prev => ({ ...prev, [postId]: !prev[postId] }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Course Discussions</h1>
              <p className="text-gray-600 mt-1">Connect with peers and get help from instructors</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                New Post
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <MessageSquare className="h-4 w-4" />
                        <span>All Categories</span>
                      </div>
                      <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                        {posts.length}
                      </span>
                    </div>
                  </button>
                  {categories.map((category) => {
                    const Icon = getCategoryIcon(category.id)
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedCategory === category.id
                            ? `bg-${category.color}-100 text-${category.color}-700`
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon className="h-4 w-4" />
                            <span>{category.name}</span>
                          </div>
                          <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                            {category.postCount}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* User Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Activity</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Reputation</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium">{currentUser.reputation}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Posts Created</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Helpful Answers</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-sm text-gray-600 mb-2">Badges</div>
                    <div className="flex flex-wrap gap-1">
                      {currentUser.badges.map((badge) => (
                        <Badge key={badge} className="bg-yellow-100 text-yellow-800 text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Navigation Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                {[
                  { id: 'all', label: 'All Posts', count: posts.length },
                  { id: 'my-posts', label: 'My Posts', count: posts.filter(p => p.authorId === currentUser.id).length },
                  { id: 'bookmarked', label: 'Bookmarked', count: 3 },
                  { id: 'trending', label: 'Trending', count: 5 }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <Badge className="bg-gray-100 text-gray-600 text-xs">
                      {tab.count}
                    </Badge>
                  </button>
                ))}
              </nav>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search discussions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="latest">Latest Activity</option>
                <option value="popular">Most Popular</option>
                <option value="unanswered">Unanswered</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>

            {/* Posts List */}
            <div className="space-y-4">
              {sortedPosts.map((post) => {
                const categoryColor = getCategoryColor(post.categoryId)
                const CategoryIcon = getCategoryIcon(post.categoryId)
                const postReplies = replies.filter(r => r.postId === post.id)
                
                return (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* Author Avatar */}
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-10 h-10 rounded-full"
                        />
                        
                        {/* Post Content */}
                        <div className="flex-1 min-w-0">
                          {/* Post Header */}
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              {post.isPinned && <Pin className="h-4 w-4 text-blue-500" />}
                              {post.isLocked && <Lock className="h-4 w-4 text-gray-500" />}
                              {post.isResolved && <CheckCircle className="h-4 w-4 text-green-500" />}
                              <h3 className="text-lg font-semibold text-gray-900 cursor-pointer hover:text-blue-600">
                                {post.title}
                              </h3>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className={`bg-${categoryColor}-100 text-${categoryColor}-800`}>
                                <CategoryIcon className="mr-1 h-3 w-3" />
                                {categories.find(c => c.id === post.categoryId)?.name}
                              </Badge>
                              <Button variant="outline" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          
                          {/* Post Meta */}
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                            <div className="flex items-center space-x-1">
                              <span className="font-medium text-gray-700">{post.author.name}</span>
                              {post.author.role === 'lecturer' && (
                                <Crown className="h-3 w-3 text-yellow-500" />
                              )}
                            </div>
                            <span>•</span>
                            <span>{formatTimeAgo(post.createdAt)}</span>
                            <span>•</span>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-3 w-3" />
                              <span>{post.viewCount} views</span>
                            </div>
                          </div>
                          
                          {/* Post Content */}
                          <p className="text-gray-700 mb-4 line-clamp-3">{post.content}</p>
                          
                          {/* Tags */}
                          {post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-4">
                              {post.tags.map((tag) => (
                                <Badge key={tag} className="bg-gray-100 text-gray-600 text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                          
                          {/* Post Actions */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Button variant="outline" size="sm">
                                  <ThumbsUp className="h-4 w-4" />
                                  <span className="ml-1">{post.upvotes}</span>
                                </Button>
                                <Button variant="outline" size="sm">
                                  <ThumbsDown className="h-4 w-4" />
                                  <span className="ml-1">{post.downvotes}</span>
                                </Button>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => toggleReplies(post.id)}
                              >
                                <MessageCircle className="h-4 w-4" />
                                <span className="ml-1">{post.replyCount} replies</span>
                              </Button>
                              <Button variant="outline" size="sm">
                                <Bookmark className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Share className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="text-sm text-gray-500">
                              Last activity {formatTimeAgo(post.lastActivity)}
                            </div>
                          </div>
                          
                          {/* Replies Section */}
                          {showReplies[post.id] && (
                            <div className="mt-6 border-t pt-4">
                              {/* Existing Replies */}
                              <div className="space-y-4 mb-4">
                                {postReplies.map((reply) => (
                                  <div key={reply.id} className="flex items-start space-x-3 pl-4 border-l-2 border-gray-200">
                                    <img
                                      src={reply.author.avatar}
                                      alt={reply.author.name}
                                      className="w-8 h-8 rounded-full"
                                    />
                                    <div className="flex-1">
                                      <div className="flex items-center space-x-2 mb-1">
                                        <span className="font-medium text-sm text-gray-900">
                                          {reply.author.name}
                                        </span>
                                        {reply.author.role === 'lecturer' && (
                                          <Crown className="h-3 w-3 text-yellow-500" />
                                        )}
                                        {reply.isAcceptedAnswer && (
                                          <Badge className="bg-green-100 text-green-800 text-xs">
                                            <CheckCircle className="mr-1 h-3 w-3" />
                                            Accepted Answer
                                          </Badge>
                                        )}
                                        <span className="text-xs text-gray-500">
                                          {formatTimeAgo(reply.createdAt)}
                                        </span>
                                      </div>
                                      <p className="text-sm text-gray-700 mb-2">{reply.content}</p>
                                      <div className="flex items-center space-x-2">
                                        <Button variant="outline" size="sm">
                                          <ThumbsUp className="h-3 w-3" />
                                          <span className="ml-1">{reply.upvotes}</span>
                                        </Button>
                                        <Button variant="outline" size="sm">
                                          <Reply className="h-3 w-3" />
                                          Reply
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              
                              {/* Reply Form */}
                              <div className="flex items-start space-x-3">
                                <img
                                  src={currentUser.avatar}
                                  alt={currentUser.name}
                                  className="w-8 h-8 rounded-full"
                                />
                                <div className="flex-1">
                                  <textarea
                                    value={replyContent}
                                    onChange={(e) => setReplyContent(e.target.value)}
                                    placeholder="Write a reply..."
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                  />
                                  <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center space-x-2">
                                      <Button variant="outline" size="sm">
                                        <Paperclip className="h-4 w-4" />
                                      </Button>
                                      <Button variant="outline" size="sm">
                                        <Image className="h-4 w-4" />
                                      </Button>
                                    </div>
                                    <Button 
                                      size="sm" 
                                      onClick={() => handleReply(post.id)}
                                      disabled={!replyContent.trim()}
                                    >
                                      <Send className="h-4 w-4 mr-1" />
                                      Reply
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create New Post</h3>
              <Button variant="outline" size="sm" onClick={() => setShowCreateModal(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <Input
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  placeholder="Enter post title..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select 
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content
                </label>
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Write your post content..."
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (comma-separated)
                </label>
                <Input
                  value={newPostTags}
                  onChange={(e) => setNewPostTags(e.target.value)}
                  placeholder="react, javascript, help..."
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Paperclip className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">Attach files (optional)</span>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreatePost}
                disabled={!newPostTitle.trim() || !newPostContent.trim() || !newPostCategory}
              >
                <Send className="mr-2 h-4 w-4" />
                Create Post
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}