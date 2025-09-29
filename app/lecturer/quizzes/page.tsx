'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Brain, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Clock, 
  Users, 
  BarChart3, 
  Search, 
  Filter, 
  Calendar, 
  Target, 
  CheckCircle, 
  AlertCircle, 
  Copy, 
  Download, 
  Upload, 
  Settings, 
  Play, 
  Pause, 
  Archive, 
  MoreVertical
} from 'lucide-react'

// Mock data based on ERD structure
const quizzesData = [
  {
    id: 'quiz_001',
    unitId: 'unit_002',
    title: 'Data Types Quiz',
    description: 'Test your understanding of Python data types including integers, floats, strings, and booleans.',
    timeLimit: 15,
    totalQuestions: 5,
    passingScore: 70,
    status: 'published',
    createdAt: '2024-01-10T10:30:00Z',
    updatedAt: '2024-01-15T14:20:00Z',
    unitTitle: 'Variables and Data Types',
    courseTitle: 'Introduction to Programming',
    attempts: 24,
    averageScore: 82,
    passRate: 87.5,
    questions: [
      {
        id: 'q1',
        type: 'multiple_choice',
        question: 'Which of the following is a valid integer in Python?',
        options: ['42', '"42"', '42.0', 'True'],
        correctAnswer: 0,
        points: 2
      },
      {
        id: 'q2',
        type: 'multiple_choice',
        question: 'What data type is the result of: type(3.14)?',
        options: ['int', 'float', 'str', 'bool'],
        correctAnswer: 1,
        points: 2
      }
    ]
  },
  {
    id: 'quiz_002',
    unitId: 'unit_004',
    title: 'Functions Quiz',
    description: 'Test your knowledge of Python functions, parameters, return values, and scope.',
    timeLimit: 20,
    totalQuestions: 8,
    passingScore: 75,
    status: 'published',
    createdAt: '2024-01-12T09:15:00Z',
    updatedAt: '2024-01-18T11:30:00Z',
    unitTitle: 'Functions and Methods',
    courseTitle: 'Introduction to Programming',
    attempts: 18,
    averageScore: 78,
    passRate: 83.3,
    questions: [
      {
        id: 'q1',
        type: 'multiple_choice',
        question: 'What keyword is used to define a function in Python?',
        options: ['function', 'def', 'func', 'define'],
        correctAnswer: 1,
        points: 1
      },
      {
        id: 'q2',
        type: 'true_false',
        question: 'A function can return multiple values in Python.',
        correctAnswer: true,
        points: 2
      }
    ]
  },
  {
    id: 'quiz_003',
    unitId: 'unit_006',
    title: 'Object-Oriented Programming Basics',
    description: 'Understanding classes, objects, inheritance, and encapsulation in Python.',
    timeLimit: 25,
    totalQuestions: 10,
    passingScore: 80,
    status: 'draft',
    createdAt: '2024-01-20T16:45:00Z',
    updatedAt: '2024-01-22T10:15:00Z',
    unitTitle: 'Introduction to OOP',
    courseTitle: 'Introduction to Programming',
    attempts: 0,
    averageScore: 0,
    passRate: 0,
    questions: [
      {
        id: 'q1',
        type: 'multiple_choice',
        question: 'What keyword is used to create a class in Python?',
        options: ['class', 'Class', 'object', 'Object'],
        correctAnswer: 0,
        points: 1
      }
    ]
  }
]

const courseUnitsData = [
  { id: 'unit_001', title: 'Introduction to Python', courseTitle: 'Introduction to Programming' },
  { id: 'unit_002', title: 'Variables and Data Types', courseTitle: 'Introduction to Programming' },
  { id: 'unit_003', title: 'Control Structures', courseTitle: 'Introduction to Programming' },
  { id: 'unit_004', title: 'Functions and Methods', courseTitle: 'Introduction to Programming' },
  { id: 'unit_005', title: 'Data Structures - Lists', courseTitle: 'Introduction to Programming' },
  { id: 'unit_006', title: 'Introduction to OOP', courseTitle: 'Introduction to Programming' }
]

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState(quizzesData)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedQuiz, setSelectedQuiz] = useState<any>(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quiz.unitTitle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || quiz.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'archived': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleCreateQuiz = (quizData: any) => {
    const newQuiz = {
      id: `quiz_${Date.now()}`,
      ...quizData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      attempts: 0,
      averageScore: 0,
      passRate: 0
    }
    setQuizzes([...quizzes, newQuiz])
    setShowCreateModal(false)
  }

  const handleEditQuiz = (quizData: any) => {
    setQuizzes(quizzes.map(quiz => 
      quiz.id === selectedQuiz.id 
        ? { ...quiz, ...quizData, updatedAt: new Date().toISOString() }
        : quiz
    ))
    setShowEditModal(false)
    setSelectedQuiz(null)
  }

  const handleDeleteQuiz = () => {
    setQuizzes(quizzes.filter(quiz => quiz.id !== selectedQuiz.id))
    setShowDeleteModal(false)
    setSelectedQuiz(null)
  }

  const handleDuplicateQuiz = (quiz: any) => {
    const duplicatedQuiz = {
      ...quiz,
      id: `quiz_${Date.now()}`,
      title: `${quiz.title} (Copy)`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      attempts: 0,
      averageScore: 0,
      passRate: 0
    }
    setQuizzes([...quizzes, duplicatedQuiz])
  }

  const stats = {
    total: quizzes.length,
    published: quizzes.filter(q => q.status === 'published').length,
    draft: quizzes.filter(q => q.status === 'draft').length,
    totalAttempts: quizzes.reduce((sum, q) => sum + q.attempts, 0),
    averageScore: quizzes.length > 0 
      ? Math.round(quizzes.reduce((sum, q) => sum + q.averageScore, 0) / quizzes.length)
      : 0
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Quiz Management</h1>
            <p className="text-gray-600 mt-1">Create and manage quizzes for your courses</p>
          </div>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Quiz
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Quizzes</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.published}</div>
              <div className="text-sm text-gray-600">Published</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{stats.draft}</div>
              <div className="text-sm text-gray-600">Drafts</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.totalAttempts}</div>
              <div className="text-sm text-gray-600">Total Attempts</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-purple-600">{stats.averageScore}%</div>
              <div className="text-sm text-gray-600">Avg Score</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search quizzes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quizzes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredQuizzes.map((quiz) => (
            <Card key={quiz.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{quiz.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">{quiz.unitTitle}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(quiz.status)}>
                      {quiz.status}
                    </Badge>
                    <div className="relative">
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">{quiz.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <span className="text-gray-600">Questions:</span>
                    <span className="ml-1 font-medium">{quiz.totalQuestions}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Time Limit:</span>
                    <span className="ml-1 font-medium">{quiz.timeLimit}m</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Pass Score:</span>
                    <span className="ml-1 font-medium">{quiz.passingScore}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Attempts:</span>
                    <span className="ml-1 font-medium">{quiz.attempts}</span>
                  </div>
                </div>

                {quiz.status === 'published' && quiz.attempts > 0 && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Avg Score:</span>
                      <span className="font-medium">{quiz.averageScore}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Pass Rate:</span>
                      <span className="font-medium">{quiz.passRate}%</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      setSelectedQuiz(quiz)
                      setShowEditModal(true)
                    }}
                  >
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="h-3 w-3 mr-1" />
                    Preview
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleDuplicateQuiz(quiz)}
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Duplicate
                  </Button>
                  {quiz.status === 'published' && (
                    <Button size="sm" variant="outline">
                      <BarChart3 className="h-3 w-3 mr-1" />
                      Analytics
                    </Button>
                  )}
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => {
                      setSelectedQuiz(quiz)
                      setShowDeleteModal(true)
                    }}
                  >
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredQuizzes.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Brain className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No quizzes found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Create your first quiz to get started.'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Quiz
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Create Quiz Modal */}
        {showCreateModal && (
          <QuizFormModal
            title="Create New Quiz"
            onSubmit={handleCreateQuiz}
            onClose={() => setShowCreateModal(false)}
            units={courseUnitsData}
          />
        )}

        {/* Edit Quiz Modal */}
        {showEditModal && selectedQuiz && (
          <QuizFormModal
            title="Edit Quiz"
            quiz={selectedQuiz}
            onSubmit={handleEditQuiz}
            onClose={() => {
              setShowEditModal(false)
              setSelectedQuiz(null)
            }}
            units={courseUnitsData}
          />
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && selectedQuiz && (
          <DeleteConfirmationModal
            quiz={selectedQuiz}
            onConfirm={handleDeleteQuiz}
            onClose={() => {
              setShowDeleteModal(false)
              setSelectedQuiz(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

// Quiz Form Modal Component
function QuizFormModal({ 
  title, 
  quiz, 
  onSubmit, 
  onClose, 
  units 
}: { 
  title: string
  quiz?: any
  onSubmit: (data: any) => void
  onClose: () => void
  units: any[]
}) {
  const [formData, setFormData] = useState({
    title: quiz?.title || '',
    description: quiz?.description || '',
    unitId: quiz?.unitId || '',
    timeLimit: quiz?.timeLimit || 15,
    totalQuestions: quiz?.totalQuestions || 5,
    passingScore: quiz?.passingScore || 70,
    status: quiz?.status || 'draft'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedUnit = units.find(u => u.id === formData.unitId)
    onSubmit({
      ...formData,
      unitTitle: selectedUnit?.title || '',
      courseTitle: selectedUnit?.courseTitle || '',
      questions: quiz?.questions || []
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quiz Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter quiz title"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe what this quiz covers"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Learning Unit *
              </label>
              <select
                required
                value={formData.unitId}
                onChange={(e) => setFormData({ ...formData, unitId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a unit</option>
                {units.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.title} - {unit.courseTitle}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time Limit (minutes) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="180"
                  value={formData.timeLimit}
                  onChange={(e) => setFormData({ ...formData, timeLimit: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Questions *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="50"
                  value={formData.totalQuestions}
                  onChange={(e) => setFormData({ ...formData, totalQuestions: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Passing Score (%) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  max="100"
                  value={formData.passingScore}
                  onChange={(e) => setFormData({ ...formData, passingScore: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {quiz ? 'Update Quiz' : 'Create Quiz'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Delete Confirmation Modal
function DeleteConfirmationModal({ 
  quiz, 
  onConfirm, 
  onClose 
}: { 
  quiz: any
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="h-6 w-6 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900">Delete Quiz</h2>
          </div>
          
          <p className="text-gray-700 mb-6">
            Are you sure you want to delete "{quiz.title}"? This action cannot be undone.
            {quiz.attempts > 0 && (
              <span className="block mt-2 text-red-600 font-medium">
                Warning: This quiz has {quiz.attempts} student attempts that will also be deleted.
              </span>
            )}
          </p>
          
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              onClick={onConfirm}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Delete Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}