'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { 
  BookOpen, 
  FileText, 
  ClipboardList, 
  HelpCircle, 
  Zap, 
  Plus, 
  Eye, 
  Edit, 
  Settings,
  Search,
  Filter,
  MoreVertical,
  Calendar,
  Clock,
  TrendingUp,
  Award,
  Lock,
  Globe,
  UserCheck,
  Trash2,
  Copy,
  Archive,
  ArrowLeft,
  Play,
  Pause,
  CheckCircle,
  Circle,
  FileIcon,
  Download,
  Upload,
  Link,
  Video,
  Image,
  Mic,
  Code,
  Type,
  BarChart3,
  Users,
  Star,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  Paperclip,
  Send,
  Save,
  RefreshCw,
  AlertCircle,
  Info,
  CheckSquare,
  Square,
  Timer,
  Target,
  Brain,
  Lightbulb
} from 'lucide-react'

interface ContentItem {
  id: string
  type: 'document' | 'assignment' | 'quiz' | 'flashcard_set'
  title: string
  description: string
  orderIndex: number
  status: 'draft' | 'published' | 'archived'
  createdDate: string
  lastModified: string
  fileSize?: string
  fileType?: string
  downloadUrl?: string
  studentInteractions?: {
    views: number
    downloads: number
    completions: number
    averageRating: number
    comments: number
  }
  settings?: {
    allowDownload: boolean
    requireCompletion: boolean
    timeLimit?: number
    attempts?: number
    passingScore?: number
  }
}

interface LearningUnit {
  id: string
  title: string
  description: string
  courseId: string
  courseTitle: string
  orderIndex: number
  status: 'draft' | 'published' | 'archived'
  estimatedMinutes: number
  difficultyLevel: 'easy' | 'medium' | 'hard'
}

export default async function UnitContentPage({ 
  params 
}: { 
  params: Promise<{ courseId: string; unitId: string }> 
}) {
  const { courseId, unitId } = await params
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedContentType, setSelectedContentType] = useState<string>('')
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showPreviewModal, setShowPreviewModal] = useState(false)

  // Mock unit data based on ERD structure
  const unit: LearningUnit = {
    id: unitId,
    title: 'Introduction to Programming',
    description: 'Basic concepts of programming including variables, data types, and control structures.',
    courseId: courseId,
    courseTitle: 'Introduction to Computer Science',
    orderIndex: 1,
    status: 'published',
    estimatedMinutes: 120,
    difficultyLevel: 'easy'
  }

  // Mock content data based on ERD structure
  const contentItems: ContentItem[] = [
    {
      id: 'doc-1',
      type: 'document',
      title: 'Programming Fundamentals Guide',
      description: 'Comprehensive guide covering basic programming concepts and syntax.',
      orderIndex: 1,
      status: 'published',
      createdDate: '2024-01-15',
      lastModified: '2024-01-20',
      fileSize: '2.5 MB',
      fileType: 'PDF',
      downloadUrl: '/documents/programming-fundamentals.pdf',
      studentInteractions: {
        views: 142,
        downloads: 89,
        completions: 76,
        averageRating: 4.3,
        comments: 12
      },
      settings: {
        allowDownload: true,
        requireCompletion: true
      }
    },
    {
      id: 'doc-2',
      type: 'document',
      title: 'Code Examples and Exercises',
      description: 'Collection of practical code examples with step-by-step explanations.',
      orderIndex: 2,
      status: 'published',
      createdDate: '2024-01-16',
      lastModified: '2024-01-21',
      fileSize: '1.8 MB',
      fileType: 'PDF',
      downloadUrl: '/documents/code-examples.pdf',
      studentInteractions: {
        views: 128,
        downloads: 95,
        completions: 82,
        averageRating: 4.5,
        comments: 8
      },
      settings: {
        allowDownload: true,
        requireCompletion: false
      }
    },
    {
      id: 'assign-1',
      type: 'assignment',
      title: 'Basic Programming Exercise',
      description: 'Write a simple program that demonstrates variables and basic operations.',
      orderIndex: 3,
      status: 'published',
      createdDate: '2024-01-17',
      lastModified: '2024-01-22',
      studentInteractions: {
        views: 98,
        downloads: 0,
        completions: 67,
        averageRating: 4.1,
        comments: 15
      },
      settings: {
        allowDownload: false,
        requireCompletion: true,
        timeLimit: 120,
        attempts: 3
      }
    },
    {
      id: 'assign-2',
      type: 'assignment',
      title: 'Control Structures Practice',
      description: 'Implement various control structures including loops and conditionals.',
      orderIndex: 4,
      status: 'published',
      createdDate: '2024-01-18',
      lastModified: '2024-01-23',
      studentInteractions: {
        views: 85,
        downloads: 0,
        completions: 52,
        averageRating: 3.9,
        comments: 22
      },
      settings: {
        allowDownload: false,
        requireCompletion: true,
        timeLimit: 180,
        attempts: 2
      }
    },
    {
      id: 'quiz-1',
      type: 'quiz',
      title: 'Programming Concepts Quiz',
      description: 'Test your understanding of basic programming concepts and terminology.',
      orderIndex: 5,
      status: 'published',
      createdDate: '2024-01-19',
      lastModified: '2024-01-24',
      studentInteractions: {
        views: 112,
        downloads: 0,
        completions: 89,
        averageRating: 4.2,
        comments: 6
      },
      settings: {
        allowDownload: false,
        requireCompletion: true,
        timeLimit: 30,
        attempts: 2,
        passingScore: 70
      }
    },
    {
      id: 'flash-1',
      type: 'flashcard_set',
      title: 'Programming Terminology',
      description: 'Key programming terms and definitions for quick review.',
      orderIndex: 6,
      status: 'published',
      createdDate: '2024-01-20',
      lastModified: '2024-01-25',
      studentInteractions: {
        views: 156,
        downloads: 0,
        completions: 94,
        averageRating: 4.6,
        comments: 4
      },
      settings: {
        allowDownload: false,
        requireCompletion: false
      }
    },
    {
      id: 'doc-3',
      type: 'document',
      title: 'Advanced Topics Preview',
      description: 'Introduction to more advanced programming concepts for curious students.',
      orderIndex: 7,
      status: 'draft',
      createdDate: '2024-01-21',
      lastModified: '2024-01-26',
      fileSize: '3.2 MB',
      fileType: 'PDF',
      studentInteractions: {
        views: 0,
        downloads: 0,
        completions: 0,
        averageRating: 0,
        comments: 0
      },
      settings: {
        allowDownload: true,
        requireCompletion: false
      }
    }
  ]

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab = activeTab === 'all' || item.type === activeTab
    
    return matchesSearch && matchesTab
  }).sort((a, b) => a.orderIndex - b.orderIndex)

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'document': return FileText
      case 'assignment': return ClipboardList
      case 'quiz': return HelpCircle
      case 'flashcard_set': return Zap
      default: return FileIcon
    }
  }

  const getContentTypeColor = (type: string) => {
    switch (type) {
      case 'document': return 'text-blue-600 bg-blue-100'
      case 'assignment': return 'text-green-600 bg-green-100'
      case 'quiz': return 'text-purple-600 bg-purple-100'
      case 'flashcard_set': return 'text-orange-600 bg-orange-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const contentStats = {
    total: contentItems.length,
    documents: contentItems.filter(item => item.type === 'document').length,
    assignments: contentItems.filter(item => item.type === 'assignment').length,
    quizzes: contentItems.filter(item => item.type === 'quiz').length,
    flashcards: contentItems.filter(item => item.type === 'flashcard_set').length,
    published: contentItems.filter(item => item.status === 'published').length,
    averageRating: contentItems.reduce((sum, item) => 
      sum + (item.studentInteractions?.averageRating || 0), 0
    ) / contentItems.filter(item => item.studentInteractions?.averageRating).length
  }

  const tabs = [
    { id: 'all', label: 'All Content', count: contentStats.total },
    { id: 'document', label: 'Documents', count: contentStats.documents },
    { id: 'assignment', label: 'Assignments', count: contentStats.assignments },
    { id: 'quiz', label: 'Quizzes', count: contentStats.quizzes },
    { id: 'flashcard_set', label: 'Flashcards', count: contentStats.flashcards }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Units
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{unit.title}</h1>
                <p className="text-gray-600 mt-1">{unit.courseTitle} • Content Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                Preview Unit
              </Button>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Content
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Unit Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Content</p>
                  <p className="text-2xl font-bold text-gray-900">{contentStats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Published</p>
                  <p className="text-2xl font-bold text-gray-900">{contentStats.published}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg. Rating</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {contentStats.averageRating ? contentStats.averageRating.toFixed(1) : '0.0'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Est. Time</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.floor(unit.estimatedMinutes / 60)}h {unit.estimatedMinutes % 60}m
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Target className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Difficulty</p>
                  <p className="text-2xl font-bold text-gray-900 capitalize">{unit.difficultyLevel}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
          
          {/* Search and Filters */}
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search content..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Bulk Actions
                </Button>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content List */}
        <Card>
          <CardContent>
            <div className="space-y-4">
              {filteredContent.map((item, index) => {
                const Icon = getContentIcon(item.type)
                return (
                  <div 
                    key={item.id} 
                    className="border rounded-lg p-6 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start space-x-4">
                      {/* Content Icon */}
                      <div className="flex-shrink-0">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getContentTypeColor(item.type)}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      
                      {/* Content Info */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge 
                              variant={item.status === 'published' ? 'success' : 
                                     item.status === 'draft' ? 'secondary' : 'outline'}
                            >
                              {item.status}
                            </Badge>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getContentTypeColor(item.type)}`}>
                              {item.type.replace('_', ' ')}
                            </span>
                          </div>
                        </div>
                        
                        {/* File Info (for documents) */}
                        {item.type === 'document' && (
                          <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                            <span className="flex items-center">
                              <FileIcon className="h-4 w-4 mr-1" />
                              {item.fileType}
                            </span>
                            <span>{item.fileSize}</span>
                            {item.settings?.allowDownload && (
                              <span className="flex items-center text-green-600">
                                <Download className="h-4 w-4 mr-1" />
                                Downloadable
                              </span>
                            )}
                          </div>
                        )}
                        
                        {/* Settings Info (for assignments/quizzes) */}
                        {(item.type === 'assignment' || item.type === 'quiz') && item.settings && (
                          <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                            {item.settings.timeLimit && (
                              <span className="flex items-center">
                                <Timer className="h-4 w-4 mr-1" />
                                {item.settings.timeLimit} min
                              </span>
                            )}
                            {item.settings.attempts && (
                              <span className="flex items-center">
                                <RefreshCw className="h-4 w-4 mr-1" />
                                {item.settings.attempts} attempts
                              </span>
                            )}
                            {item.settings.passingScore && (
                              <span className="flex items-center">
                                <Target className="h-4 w-4 mr-1" />
                                {item.settings.passingScore}% to pass
                              </span>
                            )}
                            {item.settings.requireCompletion && (
                              <span className="flex items-center text-orange-600">
                                <AlertCircle className="h-4 w-4 mr-1" />
                                Required
                              </span>
                            )}
                          </div>
                        )}
                        
                        {/* Student Interactions */}
                        {item.studentInteractions && (
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                            <div className="flex items-center space-x-2">
                              <Eye className="h-4 w-4 text-blue-500" />
                              <span className="text-sm text-gray-600">
                                {item.studentInteractions.views} views
                              </span>
                            </div>
                            {item.studentInteractions.downloads > 0 && (
                              <div className="flex items-center space-x-2">
                                <Download className="h-4 w-4 text-green-500" />
                                <span className="text-sm text-gray-600">
                                  {item.studentInteractions.downloads} downloads
                                </span>
                              </div>
                            )}
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="h-4 w-4 text-purple-500" />
                              <span className="text-sm text-gray-600">
                                {item.studentInteractions.completions} completed
                              </span>
                            </div>
                            {item.studentInteractions.averageRating > 0 && (
                              <div className="flex items-center space-x-2">
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm text-gray-600">
                                  {item.studentInteractions.averageRating.toFixed(1)} rating
                                </span>
                              </div>
                            )}
                            {item.studentInteractions.comments > 0 && (
                              <div className="flex items-center space-x-2">
                                <MessageSquare className="h-4 w-4 text-indigo-500" />
                                <span className="text-sm text-gray-600">
                                  {item.studentInteractions.comments} comments
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                        
                        {/* Actions */}
                        <div className="flex justify-between items-center pt-4 border-t">
                          <div className="flex space-x-2">
                            {item.status === 'draft' && (
                              <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
                                <Play className="h-4 w-4 mr-1" />
                                Publish
                              </Button>
                            )}
                            {item.status === 'published' && (
                              <Button size="sm" variant="outline" className="text-orange-600 border-orange-600 hover:bg-orange-50">
                                <Pause className="h-4 w-4 mr-1" />
                                Unpublish
                              </Button>
                            )}
                          </div>
                          
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => {
                              setSelectedContent(item)
                              setShowPreviewModal(true)
                            }}>
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => {
                              setSelectedContent(item)
                              setShowEditModal(true)
                            }}>
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button size="sm" variant="outline">
                              <BarChart3 className="h-4 w-4 mr-1" />
                              Analytics
                            </Button>
                            <Button size="sm" variant="outline">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {filteredContent.length === 0 && (
              <div className="text-center py-12">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No content found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm || activeTab !== 'all' 
                    ? 'Try adjusting your search or filters.' 
                    : 'Get started by adding your first content item.'}
                </p>
                {!searchTerm && activeTab === 'all' && (
                  <div className="mt-6">
                    <Button onClick={() => setShowCreateModal(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Content
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create Content Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Add New Content</h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowCreateModal(false)}
                >
                  ×
                </Button>
              </div>
              
              {!selectedContentType ? (
                <div className="space-y-4">
                  <p className="text-gray-600 mb-6">Choose the type of content you want to add:</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => setSelectedContentType('document')}
                      className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
                    >
                      <FileText className="h-8 w-8 text-blue-600 mb-3" />
                      <h3 className="font-semibold text-gray-900 mb-2">Document</h3>
                      <p className="text-sm text-gray-600">Upload PDFs, presentations, or other learning materials</p>
                    </button>
                    
                    <button
                      onClick={() => setSelectedContentType('assignment')}
                      className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-left"
                    >
                      <ClipboardList className="h-8 w-8 text-green-600 mb-3" />
                      <h3 className="font-semibold text-gray-900 mb-2">Assignment</h3>
                      <p className="text-sm text-gray-600">Create assignments for students to submit</p>
                    </button>
                    
                    <button
                      onClick={() => setSelectedContentType('quiz')}
                      className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-left"
                    >
                      <HelpCircle className="h-8 w-8 text-purple-600 mb-3" />
                      <h3 className="font-semibold text-gray-900 mb-2">Quiz</h3>
                      <p className="text-sm text-gray-600">Create interactive quizzes to test knowledge</p>
                    </button>
                    
                    <button
                      onClick={() => setSelectedContentType('flashcard_set')}
                      className="p-6 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors text-left"
                    >
                      <Zap className="h-8 w-8 text-orange-600 mb-3" />
                      <h3 className="font-semibold text-gray-900 mb-2">Flashcard Set</h3>
                      <p className="text-sm text-gray-600">Create flashcards for quick review and memorization</p>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedContentType('')}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <h3 className="text-lg font-semibold text-gray-900 capitalize">
                      Create {selectedContentType.replace('_', ' ')}
                    </h3>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title *
                    </label>
                    <Input 
                      type="text" 
                      placeholder="Enter content title"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description *
                    </label>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={4}
                      placeholder="Describe the content and learning objectives"
                    />
                  </div>
                  
                  {selectedContentType === 'document' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Upload File *
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">Drag and drop your file here, or click to browse</p>
                        <p className="text-xs text-gray-500 mt-1">Supports PDF, DOC, PPT, and more</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Order Position
                      </label>
                      <Input 
                        type="number" 
                        placeholder="1"
                        min="1"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Status
                      </label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>
                  
                  {(selectedContentType === 'assignment' || selectedContentType === 'quiz') && (
                    <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-900">Settings</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Time Limit (minutes)
                          </label>
                          <Input type="number" placeholder="60" min="1" />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Max Attempts
                          </label>
                          <Input type="number" placeholder="3" min="1" />
                        </div>
                        
                        {selectedContentType === 'quiz' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Passing Score (%)
                            </label>
                            <Input type="number" placeholder="70" min="0" max="100" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          <span className="text-sm text-gray-700">Required for completion</span>
                        </label>
                        
                        {selectedContentType === 'assignment' && (
                          <label className="flex items-center">
                            <input type="checkbox" className="mr-2" />
                            <span className="text-sm text-gray-700">Allow file uploads</span>
                          </label>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {selectedContentType && (
                <div className="flex justify-end space-x-3 mt-8">
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSelectedContentType('')
                      setShowCreateModal(false)
                    }}
                  >
                    Cancel
                  </Button>
                  <Button>
                    Create Content
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}