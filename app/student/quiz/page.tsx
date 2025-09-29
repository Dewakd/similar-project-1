'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  Brain,
  Zap,
  Target,
  Clock,
  Star,
  Trophy,
  BookOpen,
  FileText,
  Shuffle,
  RotateCcw,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Settings,
  Download,
  Share,
  Heart,
  Lightbulb,
  TrendingUp,
  Award,
  Filter,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Calendar,
  Users,
  Bookmark,
  RefreshCw,
  Volume2,
  VolumeX,
  Timer,
  CheckCircle,
  XCircle,
  AlertCircle,
  Info
} from 'lucide-react'

// Mock data based on ERD structure
interface Quiz {
  id: string
  title: string
  description: string
  courseId: string
  unitId?: string
  createdBy: 'ai' | 'lecturer' | 'student'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
  totalQuestions: number
  timeLimit?: number // in minutes
  passingScore: number
  attempts: number
  bestScore?: number
  lastAttempt?: string
  tags: string[]
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

interface Question {
  id: string
  quizId: string
  type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'short_answer'
  question: string
  options?: string[]
  correctAnswer: string | string[]
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  points: number
  timeLimit?: number
  tags: string[]
}

interface FlashcardSet {
  id: string
  title: string
  description: string
  courseId: string
  unitId?: string
  createdBy: 'ai' | 'lecturer' | 'student'
  category: string
  totalCards: number
  studyProgress: number
  masteredCards: number
  tags: string[]
  isPublic: boolean
  createdAt: string
  updatedAt: string
}

interface Flashcard {
  id: string
  setId: string
  front: string
  back: string
  difficulty: 'easy' | 'medium' | 'hard'
  masteryLevel: number // 0-5
  lastReviewed?: string
  nextReview?: string
  tags: string[]
}

interface StudySession {
  id: string
  type: 'quiz' | 'flashcard'
  contentId: string
  startTime: string
  endTime?: string
  score?: number
  correctAnswers: number
  totalQuestions: number
  timeSpent: number
  completed: boolean
}

export default function QuizFlashcardPage() {
  const [activeTab, setActiveTab] = useState<'quizzes' | 'flashcards' | 'create' | 'history'>('quizzes')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createType, setCreateType] = useState<'quiz' | 'flashcard'>('quiz')
  const [generateTopic, setGenerateTopic] = useState('')
  const [generateOptions, setGenerateOptions] = useState({
    difficulty: 'intermediate',
    questionCount: 10,
    timeLimit: 15,
    includeExplanations: true
  })

  // Mock data
  const quizzes: Quiz[] = [
    {
      id: 'quiz-1',
      title: 'React Hooks Fundamentals',
      description: 'Test your knowledge of React hooks including useState, useEffect, and custom hooks',
      courseId: 'course-1',
      unitId: 'unit-2',
      createdBy: 'ai',
      difficulty: 'intermediate',
      category: 'React',
      totalQuestions: 15,
      timeLimit: 20,
      passingScore: 70,
      attempts: 3,
      bestScore: 85,
      lastAttempt: '2024-03-14T10:30:00Z',
      tags: ['hooks', 'react', 'frontend'],
      isPublic: true,
      createdAt: '2024-03-01T09:00:00Z',
      updatedAt: '2024-03-14T10:30:00Z'
    },
    {
      id: 'quiz-2',
      title: 'JavaScript ES6+ Features',
      description: 'Comprehensive quiz covering modern JavaScript features and syntax',
      courseId: 'course-1',
      createdBy: 'lecturer',
      difficulty: 'advanced',
      category: 'JavaScript',
      totalQuestions: 25,
      timeLimit: 30,
      passingScore: 75,
      attempts: 1,
      bestScore: 92,
      lastAttempt: '2024-03-12T14:15:00Z',
      tags: ['javascript', 'es6', 'modern-js'],
      isPublic: true,
      createdAt: '2024-02-28T11:00:00Z',
      updatedAt: '2024-03-12T14:15:00Z'
    },
    {
      id: 'quiz-3',
      title: 'CSS Grid & Flexbox',
      description: 'Master CSS layout techniques with Grid and Flexbox',
      courseId: 'course-2',
      unitId: 'unit-4',
      createdBy: 'ai',
      difficulty: 'beginner',
      category: 'CSS',
      totalQuestions: 12,
      timeLimit: 15,
      passingScore: 65,
      attempts: 2,
      bestScore: 78,
      lastAttempt: '2024-03-13T16:45:00Z',
      tags: ['css', 'layout', 'grid', 'flexbox'],
      isPublic: false,
      createdAt: '2024-03-05T13:30:00Z',
      updatedAt: '2024-03-13T16:45:00Z'
    }
  ]

  const flashcardSets: FlashcardSet[] = [
    {
      id: 'set-1',
      title: 'React Component Lifecycle',
      description: 'Key concepts and methods in React component lifecycle',
      courseId: 'course-1',
      unitId: 'unit-1',
      createdBy: 'ai',
      category: 'React',
      totalCards: 20,
      studyProgress: 75,
      masteredCards: 15,
      tags: ['react', 'lifecycle', 'components'],
      isPublic: true,
      createdAt: '2024-03-01T08:00:00Z',
      updatedAt: '2024-03-14T09:15:00Z'
    },
    {
      id: 'set-2',
      title: 'TypeScript Types & Interfaces',
      description: 'Essential TypeScript type definitions and interface patterns',
      courseId: 'course-1',
      unitId: 'unit-3',
      createdBy: 'student',
      category: 'TypeScript',
      totalCards: 18,
      studyProgress: 45,
      masteredCards: 8,
      tags: ['typescript', 'types', 'interfaces'],
      isPublic: false,
      createdAt: '2024-03-03T10:20:00Z',
      updatedAt: '2024-03-13T11:30:00Z'
    },
    {
      id: 'set-3',
      title: 'Web Performance Optimization',
      description: 'Techniques and best practices for optimizing web performance',
      courseId: 'course-2',
      createdBy: 'lecturer',
      category: 'Performance',
      totalCards: 25,
      studyProgress: 60,
      masteredCards: 12,
      tags: ['performance', 'optimization', 'web'],
      isPublic: true,
      createdAt: '2024-02-25T14:00:00Z',
      updatedAt: '2024-03-12T16:20:00Z'
    }
  ]

  const studyHistory: StudySession[] = [
    {
      id: 'session-1',
      type: 'quiz',
      contentId: 'quiz-1',
      startTime: '2024-03-14T10:30:00Z',
      endTime: '2024-03-14T10:50:00Z',
      score: 85,
      correctAnswers: 13,
      totalQuestions: 15,
      timeSpent: 1200, // 20 minutes
      completed: true
    },
    {
      id: 'session-2',
      type: 'flashcard',
      contentId: 'set-1',
      startTime: '2024-03-14T09:15:00Z',
      endTime: '2024-03-14T09:35:00Z',
      correctAnswers: 18,
      totalQuestions: 20,
      timeSpent: 1200, // 20 minutes
      completed: true
    },
    {
      id: 'session-3',
      type: 'quiz',
      contentId: 'quiz-2',
      startTime: '2024-03-12T14:15:00Z',
      endTime: '2024-03-12T14:45:00Z',
      score: 92,
      correctAnswers: 23,
      totalQuestions: 25,
      timeSpent: 1800, // 30 minutes
      completed: true
    }
  ]

  const categories = ['All', 'React', 'JavaScript', 'TypeScript', 'CSS', 'Performance', 'Node.js', 'Database']
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || quiz.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesDifficulty = selectedDifficulty === 'all' || quiz.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const filteredFlashcards = flashcardSets.filter(set => {
    const matchesSearch = set.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         set.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         set.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || set.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': case 'easy': return 'bg-green-100 text-green-800'
      case 'intermediate': case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCreatorIcon = (createdBy: string) => {
    switch (createdBy) {
      case 'ai': return <Brain className="h-4 w-4" />
      case 'lecturer': return <Users className="h-4 w-4" />
      case 'student': return <BookOpen className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const handleGenerateContent = () => {
    // AI generation logic would go here
    console.log('Generating content:', { generateTopic, generateOptions, createType })
    setShowCreateModal(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI-Powered Learning</h1>
              <p className="text-gray-600 mt-1">Practice with quizzes and flashcards generated by AI</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Generate Content
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'quizzes', label: 'Quizzes', icon: Target, count: quizzes.length },
              { id: 'flashcards', label: 'Flashcards', icon: Zap, count: flashcardSets.length },
              { id: 'create', label: 'AI Generator', icon: Brain },
              { id: 'history', label: 'Study History', icon: BarChart3, count: studyHistory.length }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <Badge className="bg-gray-100 text-gray-600 text-xs">
                      {tab.count}
                    </Badge>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Filters and Search */}
        {(activeTab === 'quizzes' || activeTab === 'flashcards') && (
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={`Search ${activeTab}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category.toLowerCase()}>
                  {category}
                </option>
              ))}
            </select>
            {activeTab === 'quizzes' && (
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty.toLowerCase()}>
                    {difficulty}
                  </option>
                ))}
              </select>
            )}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                List
              </Button>
            </div>
          </div>
        )}

        {/* Quizzes Tab */}
        {activeTab === 'quizzes' && (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredQuizzes.map((quiz) => (
              <Card key={quiz.id} className={`hover:shadow-lg transition-shadow cursor-pointer ${
                viewMode === 'list' ? 'flex items-center p-4' : ''
              }`}>
                <CardHeader className={viewMode === 'list' ? 'flex-1 pb-0' : ''}>
                  <div className="flex items-start justify-between">
                    <div className={viewMode === 'list' ? 'flex items-center space-x-4 flex-1' : ''}>
                      <div className={viewMode === 'list' ? 'flex-1' : ''}>
                        <CardTitle className="text-lg">{quiz.title}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
                      </div>
                      {viewMode === 'list' && (
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>{quiz.totalQuestions} questions</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{quiz.timeLimit}min</span>
                          </div>
                          {quiz.bestScore && (
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4" />
                              <span>{quiz.bestScore}%</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {getCreatorIcon(quiz.createdBy)}
                      <Badge className={getDifficultyColor(quiz.difficulty)}>
                        {quiz.difficulty}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                {viewMode === 'grid' && (
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Target className="h-4 w-4" />
                            <span>{quiz.totalQuestions} questions</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{quiz.timeLimit}min</span>
                          </div>
                        </div>
                        {quiz.bestScore && (
                          <div className="flex items-center space-x-1 text-green-600">
                            <Star className="h-4 w-4" />
                            <span className="font-medium">{quiz.bestScore}%</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {quiz.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} className="bg-blue-50 text-blue-700 text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {quiz.tags.length > 3 && (
                          <Badge className="bg-gray-50 text-gray-600 text-xs">
                            +{quiz.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-xs text-gray-500">
                          {quiz.attempts} attempt{quiz.attempts !== 1 ? 's' : ''}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-1 h-3 w-3" />
                            Preview
                          </Button>
                          <Button size="sm">
                            <Play className="mr-1 h-3 w-3" />
                            Start
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
                {viewMode === 'list' && (
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-1 h-3 w-3" />
                      Preview
                    </Button>
                    <Button size="sm">
                      <Play className="mr-1 h-3 w-3" />
                      Start
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Flashcards Tab */}
        {activeTab === 'flashcards' && (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredFlashcards.map((set) => (
              <Card key={set.id} className={`hover:shadow-lg transition-shadow cursor-pointer ${
                viewMode === 'list' ? 'flex items-center p-4' : ''
              }`}>
                <CardHeader className={viewMode === 'list' ? 'flex-1 pb-0' : ''}>
                  <div className="flex items-start justify-between">
                    <div className={viewMode === 'list' ? 'flex items-center space-x-4 flex-1' : ''}>
                      <div className={viewMode === 'list' ? 'flex-1' : ''}>
                        <CardTitle className="text-lg">{set.title}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{set.description}</p>
                      </div>
                      {viewMode === 'list' && (
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Zap className="h-4 w-4" />
                            <span>{set.totalCards} cards</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="h-4 w-4" />
                            <span>{set.studyProgress}% progress</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>{set.masteredCards} mastered</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {getCreatorIcon(set.createdBy)}
                      <Badge className="bg-purple-100 text-purple-800">
                        {set.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                {viewMode === 'grid' && (
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Zap className="h-4 w-4" />
                            <span>{set.totalCards} cards</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>{set.masteredCards} mastered</span>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Study Progress</span>
                          <span className="font-medium text-blue-600">{set.studyProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${set.studyProgress}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {set.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} className="bg-purple-50 text-purple-700 text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {set.tags.length > 3 && (
                          <Badge className="bg-gray-50 text-gray-600 text-xs">
                            +{set.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between pt-2">
                        <div className="text-xs text-gray-500">
                          Last studied {new Date(set.updatedAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-1 h-3 w-3" />
                            Preview
                          </Button>
                          <Button size="sm">
                            <Play className="mr-1 h-3 w-3" />
                            Study
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                )}
                {viewMode === 'list' && (
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="outline" size="sm">
                      <Eye className="mr-1 h-3 w-3" />
                      Preview
                    </Button>
                    <Button size="sm">
                      <Play className="mr-1 h-3 w-3" />
                      Study
                    </Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* AI Generator Tab */}
        {activeTab === 'create' && (
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Generate Quiz */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle>Generate Quiz</CardTitle>
                      <p className="text-sm text-gray-600">Create AI-powered quizzes from any topic</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Topic or Content
                      </label>
                      <textarea
                        placeholder="Enter a topic, paste content, or describe what you want to be quizzed on..."
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Difficulty
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="beginner">Beginner</option>
                          <option value="intermediate">Intermediate</option>
                          <option value="advanced">Advanced</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Questions
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                          <option value="5">5 questions</option>
                          <option value="10">10 questions</option>
                          <option value="15">15 questions</option>
                          <option value="20">20 questions</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="explanations" className="rounded" />
                      <label htmlFor="explanations" className="text-sm text-gray-700">
                        Include explanations for answers
                      </label>
                    </div>
                    
                    <Button className="w-full" onClick={() => { setCreateType('quiz'); setShowCreateModal(true); }}>
                      <Brain className="mr-2 h-4 w-4" />
                      Generate Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Generate Flashcards */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Zap className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <CardTitle>Generate Flashcards</CardTitle>
                      <p className="text-sm text-gray-600">Create AI-powered flashcards for spaced repetition</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Topic or Content
                      </label>
                      <textarea
                        placeholder="Enter a topic, paste content, or describe what you want to study..."
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Count
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option value="10">10 cards</option>
                          <option value="15">15 cards</option>
                          <option value="20">20 cards</option>
                          <option value="25">25 cards</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Type
                        </label>
                        <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option value="definition">Term & Definition</option>
                          <option value="qa">Question & Answer</option>
                          <option value="concept">Concept & Example</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="images" className="rounded" />
                      <label htmlFor="images" className="text-sm text-gray-700">
                        Include relevant images when possible
                      </label>
                    </div>
                    
                    <Button className="w-full" onClick={() => { setCreateType('flashcard'); setShowCreateModal(true); }}>
                      <Brain className="mr-2 h-4 w-4" />
                      Generate Flashcards
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Features */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>AI-Powered Features</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="p-3 bg-blue-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <Brain className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Smart Content Analysis</h3>
                    <p className="text-sm text-gray-600">AI analyzes your content to create relevant and challenging questions</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-green-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Adaptive Difficulty</h3>
                    <p className="text-sm text-gray-600">Questions adapt to your performance and learning progress</p>
                  </div>
                  <div className="text-center">
                    <div className="p-3 bg-purple-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                      <Lightbulb className="h-6 w-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Intelligent Explanations</h3>
                    <p className="text-sm text-gray-600">Detailed explanations help you understand concepts better</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Study History Tab */}
        {activeTab === 'history' && (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-blue-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Target className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">24</div>
                  <div className="text-sm text-gray-600">Quizzes Completed</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-purple-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">156</div>
                  <div className="text-sm text-gray-600">Cards Studied</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-green-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">87%</div>
                  <div className="text-sm text-gray-600">Average Score</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-yellow-100 rounded-full w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">12.5</div>
                  <div className="text-sm text-gray-600">Hours Studied</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Sessions */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Study Sessions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {studyHistory.map((session) => {
                    const quiz = quizzes.find(q => q.id === session.contentId)
                    const flashcardSet = flashcardSets.find(s => s.id === session.contentId)
                    const content = quiz || flashcardSet
                    
                    return (
                      <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-2 rounded-lg ${
                            session.type === 'quiz' ? 'bg-blue-100' : 'bg-purple-100'
                          }`}>
                            {session.type === 'quiz' ? (
                              <Target className={`h-5 w-5 ${
                                session.type === 'quiz' ? 'text-blue-600' : 'text-purple-600'
                              }`} />
                            ) : (
                              <Zap className={`h-5 w-5 ${
                                session.type === 'quiz' ? 'text-blue-600' : 'text-purple-600'
                              }`} />
                            )}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {content?.title || 'Unknown Content'}
                            </div>
                            <div className="text-sm text-gray-600">
                              {session.type === 'quiz' ? 'Quiz' : 'Flashcard Study'} • 
                              {new Date(session.startTime).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-6 text-sm">
                          <div className="text-center">
                            <div className="font-medium text-gray-900">
                              {session.score ? `${session.score}%` : `${session.correctAnswers}/${session.totalQuestions}`}
                            </div>
                            <div className="text-gray-600">Score</div>
                          </div>
                          <div className="text-center">
                            <div className="font-medium text-gray-900">
                              {formatTime(session.timeSpent)}
                            </div>
                            <div className="text-gray-600">Time</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {session.completed ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-500" />
                            )}
                            <span className={`text-sm ${
                              session.completed ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {session.completed ? 'Completed' : 'Incomplete'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Create Content Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Generate {createType === 'quiz' ? 'Quiz' : 'Flashcards'}
              </h3>
              <Button variant="outline" size="sm" onClick={() => setShowCreateModal(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Topic
                </label>
                <Input
                  value={generateTopic}
                  onChange={(e) => setGenerateTopic(e.target.value)}
                  placeholder="Enter topic or paste content..."
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty
                  </label>
                  <select 
                    value={generateOptions.difficulty}
                    onChange={(e) => setGenerateOptions(prev => ({ ...prev, difficulty: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {createType === 'quiz' ? 'Questions' : 'Cards'}
                  </label>
                  <select 
                    value={generateOptions.questionCount}
                    onChange={(e) => setGenerateOptions(prev => ({ ...prev, questionCount: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="explanations-modal" 
                  checked={generateOptions.includeExplanations}
                  onChange={(e) => setGenerateOptions(prev => ({ ...prev, includeExplanations: e.target.checked }))}
                  className="rounded" 
                />
                <label htmlFor="explanations-modal" className="text-sm text-gray-700">
                  Include explanations
                </label>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 mt-6">
              <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleGenerateContent}>
                <Brain className="mr-2 h-4 w-4" />
                Generate
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}