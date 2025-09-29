'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  Lock, 
  Play, 
  FileText, 
  Video, 
  Brain, 
  Download, 
  Upload, 
  MessageCircle, 
  ArrowLeft, 
  ArrowRight, 
  BarChart3, 
  Target, 
  Award, 
  Users, 
  Calendar, 
  Eye, 
  Edit, 
  ChevronRight, 
  ChevronDown, 
  AlertCircle, 
  Star
} from 'lucide-react'

// Mock data based on ERD structure
const courseData = {
  id: 'course_001',
  title: 'Introduction to Programming',
  description: 'Learn the fundamentals of programming with Python.',
  lecturerName: 'Dr. Sarah Johnson',
  totalUnits: 12,
  estimatedDuration: 480
}

const enrollmentData = {
  id: 'enrollment_001',
  studentId: 'student_001',
  courseId: 'course_001',
  enrolledAt: '2024-01-15T10:00:00Z',
  status: 'active',
  progress: 75,
  lastAccessedAt: '2024-01-23T14:30:00Z'
}

const learningUnitsData = [
  {
    id: 'unit_001',
    courseId: 'course_001',
    title: 'Introduction to Python',
    description: 'Learn the basics of Python programming language, syntax, and fundamental concepts.',
    content: 'Welcome to Python programming! In this unit, you will learn about variables, data types, and basic operations.',
    contentType: 'text',
    orderIndex: 1,
    estimatedDuration: 45,
    isRequired: true,
    createdAt: '2024-01-10T09:00:00Z',
    documents: [
      {
        id: 'doc_001',
        unitId: 'unit_001',
        title: 'Python Basics Guide.pdf',
        fileName: 'python_basics.pdf',
        fileSize: 2048576,
        uploadedAt: '2024-01-10T09:30:00Z'
      }
    ],
    assignments: [
      {
        id: 'assignment_001',
        unitId: 'unit_001',
        title: 'Hello World Program',
        description: 'Create your first Python program that prints "Hello, World!"',
        dueDate: '2024-01-25T23:59:59Z',
        maxPoints: 10,
        submissionType: 'file'
      }
    ],
    quizzes: []
  },
  {
    id: 'unit_002',
    courseId: 'course_001',
    title: 'Variables and Data Types',
    description: 'Understanding different data types in Python and how to work with variables.',
    content: 'Python supports various data types including integers, floats, strings, and booleans.',
    contentType: 'video',
    orderIndex: 2,
    estimatedDuration: 60,
    isRequired: true,
    createdAt: '2024-01-10T10:00:00Z',
    documents: [],
    assignments: [],
    quizzes: [
      {
        id: 'quiz_001',
        unitId: 'unit_002',
        title: 'Data Types Quiz',
        description: 'Test your understanding of Python data types',
        timeLimit: 15,
        totalQuestions: 5,
        passingScore: 70
      }
    ]
  },
  {
    id: 'unit_003',
    courseId: 'course_001',
    title: 'Control Structures',
    description: 'Learn about if statements, loops, and conditional logic in Python.',
    content: 'Control structures allow you to control the flow of your program execution.',
    contentType: 'text',
    orderIndex: 3,
    estimatedDuration: 75,
    isRequired: true,
    createdAt: '2024-01-10T11:00:00Z',
    documents: [
      {
        id: 'doc_002',
        unitId: 'unit_003',
        title: 'Control Structures Examples.py',
        fileName: 'control_examples.py',
        fileSize: 1024,
        uploadedAt: '2024-01-10T11:30:00Z'
      }
    ],
    assignments: [
      {
        id: 'assignment_002',
        unitId: 'unit_003',
        title: 'Number Guessing Game',
        description: 'Create a number guessing game using loops and conditionals',
        dueDate: '2024-01-30T23:59:59Z',
        maxPoints: 25,
        submissionType: 'file'
      }
    ],
    quizzes: []
  },
  {
    id: 'unit_004',
    courseId: 'course_001',
    title: 'Functions and Methods',
    description: 'Understanding how to create and use functions in Python programming.',
    content: 'Functions are reusable blocks of code that perform specific tasks.',
    contentType: 'video',
    orderIndex: 4,
    estimatedDuration: 90,
    isRequired: true,
    createdAt: '2024-01-10T12:00:00Z',
    documents: [],
    assignments: [],
    quizzes: [
      {
        id: 'quiz_002',
        unitId: 'unit_004',
        title: 'Functions Quiz',
        description: 'Test your knowledge of Python functions',
        timeLimit: 20,
        totalQuestions: 8,
        passingScore: 75
      }
    ]
  },
  {
    id: 'unit_005',
    courseId: 'course_001',
    title: 'Data Structures - Lists',
    description: 'Working with Python lists, indexing, and list methods.',
    content: 'Lists are ordered collections that can store multiple items.',
    contentType: 'text',
    orderIndex: 5,
    estimatedDuration: 60,
    isRequired: true,
    createdAt: '2024-01-10T13:00:00Z',
    documents: [],
    assignments: [],
    quizzes: []
  }
]

const studentProgressData = [
  {
    id: 'progress_001',
    studentId: 'student_001',
    courseId: 'course_001',
    unitId: 'unit_001',
    status: 'completed',
    completedAt: '2024-01-16T14:30:00Z',
    timeSpent: 50,
    score: 95
  },
  {
    id: 'progress_002',
    studentId: 'student_001',
    courseId: 'course_001',
    unitId: 'unit_002',
    status: 'completed',
    completedAt: '2024-01-18T16:45:00Z',
    timeSpent: 65,
    score: 88
  },
  {
    id: 'progress_003',
    studentId: 'student_001',
    courseId: 'course_001',
    unitId: 'unit_003',
    status: 'completed',
    completedAt: '2024-01-20T11:20:00Z',
    timeSpent: 80,
    score: 92
  },
  {
    id: 'progress_004',
    studentId: 'student_001',
    courseId: 'course_001',
    unitId: 'unit_004',
    status: 'in_progress',
    startedAt: '2024-01-22T10:00:00Z',
    timeSpent: 35,
    score: null
  }
]

const unitCompletionsData = [
  {
    id: 'completion_001',
    progressId: 'progress_001',
    completionType: 'content_viewed',
    completedAt: '2024-01-16T14:00:00Z'
  },
  {
    id: 'completion_002',
    progressId: 'progress_001',
    completionType: 'assignment_submitted',
    completedAt: '2024-01-16T14:30:00Z'
  },
  {
    id: 'completion_003',
    progressId: 'progress_002',
    completionType: 'content_viewed',
    completedAt: '2024-01-18T16:00:00Z'
  },
  {
    id: 'completion_004',
    progressId: 'progress_002',
    completionType: 'quiz_passed',
    completedAt: '2024-01-18T16:45:00Z'
  }
]

export default function LearningUnitsPage() {
  const params = useParams()
  const courseId = params.courseId as string
  
  const [currentUnitIndex, setCurrentUnitIndex] = useState(3) // Currently on unit 4 (0-indexed)
  const [expandedUnit, setExpandedUnit] = useState<string | null>('unit_004')
  const [showSubmissionModal, setShowSubmissionModal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null)

  const getUnitStatus = (unitId: string) => {
    const progress = studentProgressData.find(p => p.unitId === unitId)
    if (!progress) return 'locked'
    return progress.status
  }

  const getUnitScore = (unitId: string) => {
    const progress = studentProgressData.find(p => p.unitId === unitId)
    return progress?.score || null
  }

  const isUnitAccessible = (unitIndex: number) => {
    // Unit is accessible if it's the first unit or all previous required units are completed
    if (unitIndex === 0) return true
    
    for (let i = 0; i < unitIndex; i++) {
      const unit = learningUnitsData[i]
      if (unit.isRequired && getUnitStatus(unit.id) !== 'completed') {
        return false
      }
    }
    return true
  }

  const getContentIcon = (contentType: string) => {
    switch (contentType) {
      case 'video': return <Video className="h-4 w-4" />
      case 'text': return <FileText className="h-4 w-4" />
      case 'quiz': return <Brain className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'in_progress': return <Play className="h-5 w-5 text-blue-600" />
      case 'locked': return <Lock className="h-5 w-5 text-gray-400" />
      default: return <BookOpen className="h-5 w-5 text-gray-400" />
    }
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024)
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`
  }

  const handleUnitClick = (unitIndex: number, unitId: string) => {
    if (isUnitAccessible(unitIndex)) {
      setCurrentUnitIndex(unitIndex)
      setExpandedUnit(expandedUnit === unitId ? null : unitId)
    }
  }

  const handleStartUnit = (unitId: string) => {
    // Mock starting a unit
    console.log(`Starting unit: ${unitId}`)
  }

  const handleSubmitAssignment = (assignmentId: string, file: File) => {
    // Mock assignment submission
    console.log(`Submitting assignment: ${assignmentId}`, file)
    setShowSubmissionModal(false)
    setSelectedAssignment(null)
  }

  const currentUnit = learningUnitsData[currentUnitIndex]
  const currentProgress = studentProgressData.find(p => p.unitId === currentUnit?.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
            <BookOpen className="h-4 w-4" />
            <span>Course</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 font-medium">{courseData.title}</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Learning Units</h1>
          <p className="text-gray-600 mt-1">Progress through the course content sequentially</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Units Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Course Progress</span>
                  <Badge>{Math.round((studentProgressData.filter(p => p.status === 'completed').length / learningUnitsData.length) * 100)}%</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {learningUnitsData.map((unit, index) => {
                    const status = getUnitStatus(unit.id)
                    const score = getUnitScore(unit.id)
                    const isAccessible = isUnitAccessible(index)
                    const isCurrent = index === currentUnitIndex
                    
                    return (
                      <div
                        key={unit.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isCurrent 
                            ? 'border-blue-500 bg-blue-50' 
                            : isAccessible 
                              ? 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              : 'border-gray-100 bg-gray-50 cursor-not-allowed'
                        }`}
                        onClick={() => handleUnitClick(index, unit.id)}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getStatusIcon(isAccessible ? status : 'locked')}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className={`font-medium text-sm ${
                                isAccessible ? 'text-gray-900' : 'text-gray-400'
                              }`}>
                                {index + 1}. {unit.title}
                              </h4>
                              {score && (
                                <Badge variant="secondary" className="text-xs">
                                  {score}%
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              {getContentIcon(unit.contentType)}
                              <span className="text-xs text-gray-500">
                                {formatDuration(unit.estimatedDuration)}
                              </span>
                              {unit.isRequired && (
                                <Badge variant="outline" className="text-xs">
                                  Required
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentUnit && (
              <div className="space-y-6">
                {/* Unit Header */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl">
                          Unit {currentUnitIndex + 1}: {currentUnit.title}
                        </CardTitle>
                        <p className="text-gray-600 mt-2">{currentUnit.description}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(getUnitStatus(currentUnit.id))}
                        <Badge 
                          variant={getUnitStatus(currentUnit.id) === 'completed' ? 'default' : 'secondary'}
                        >
                          {getUnitStatus(currentUnit.id)}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Duration:</span>
                        <p className="font-medium">{formatDuration(currentUnit.estimatedDuration)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <p className="font-medium capitalize">{currentUnit.contentType}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <p className="font-medium capitalize">{getUnitStatus(currentUnit.id)}</p>
                      </div>
                      {currentProgress?.score && (
                        <div>
                          <span className="text-gray-600">Score:</span>
                          <p className="font-medium">{currentProgress.score}%</p>
                        </div>
                      )}
                    </div>
                    
                    {getUnitStatus(currentUnit.id) !== 'completed' && isUnitAccessible(currentUnitIndex) && (
                      <div className="mt-4 pt-4 border-t">
                        <Button 
                          onClick={() => handleStartUnit(currentUnit.id)}
                          className="w-full sm:w-auto"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          {getUnitStatus(currentUnit.id) === 'in_progress' ? 'Continue Unit' : 'Start Unit'}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Unit Content */}
                <Card>
                  <CardHeader>
                    <CardTitle>Content</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed">{currentUnit.content}</p>
                    </div>
                    
                    {currentUnit.contentType === 'video' && (
                      <div className="mt-6 bg-gray-100 rounded-lg p-8 text-center">
                        <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600">Video content would be embedded here</p>
                        <Button className="mt-4">
                          <Play className="h-4 w-4 mr-2" />
                          Play Video
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Documents */}
                {currentUnit.documents.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Documents & Resources</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {currentUnit.documents.map((doc) => (
                          <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <FileText className="h-5 w-5 text-blue-600" />
                              <div>
                                <p className="font-medium text-gray-900">{doc.title}</p>
                                <p className="text-sm text-gray-600">{formatFileSize(doc.fileSize)}</p>
                              </div>
                            </div>
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Assignments */}
                {currentUnit.assignments.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Assignments</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {currentUnit.assignments.map((assignment) => (
                          <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                                <p className="text-gray-600 mt-1">{assignment.description}</p>
                                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
                                  <div className="flex items-center space-x-1">
                                    <Calendar className="h-4 w-4" />
                                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Target className="h-4 w-4" />
                                    <span>{assignment.maxPoints} points</span>
                                  </div>
                                </div>
                              </div>
                              <div className="ml-4">
                                <Button 
                                  size="sm"
                                  onClick={() => {
                                    setSelectedAssignment(assignment)
                                    setShowSubmissionModal(true)
                                  }}
                                >
                                  <Upload className="h-4 w-4 mr-1" />
                                  Submit
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quizzes */}
                {currentUnit.quizzes.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Quizzes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {currentUnit.quizzes.map((quiz) => (
                          <div key={quiz.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{quiz.title}</h4>
                                <p className="text-gray-600 mt-1">{quiz.description}</p>
                                <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
                                  <div className="flex items-center space-x-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{quiz.timeLimit} minutes</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Brain className="h-4 w-4" />
                                    <span>{quiz.totalQuestions} questions</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Target className="h-4 w-4" />
                                    <span>{quiz.passingScore}% to pass</span>
                                  </div>
                                </div>
                              </div>
                              <div className="ml-4">
                                <Button size="sm">
                                  <Brain className="h-4 w-4 mr-1" />
                                  Take Quiz
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Navigation */}
                <div className="flex justify-between items-center pt-6 border-t">
                  <Button 
                    variant="outline"
                    disabled={currentUnitIndex === 0}
                    onClick={() => setCurrentUnitIndex(currentUnitIndex - 1)}
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous Unit
                  </Button>
                  
                  <div className="text-sm text-gray-600">
                    Unit {currentUnitIndex + 1} of {learningUnitsData.length}
                  </div>
                  
                  <Button 
                    variant="outline"
                    disabled={currentUnitIndex === learningUnitsData.length - 1 || !isUnitAccessible(currentUnitIndex + 1)}
                    onClick={() => setCurrentUnitIndex(currentUnitIndex + 1)}
                  >
                    Next Unit
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Assignment Submission Modal */}
        {showSubmissionModal && selectedAssignment && (
          <AssignmentSubmissionModal
            assignment={selectedAssignment}
            onSubmit={handleSubmitAssignment}
            onClose={() => {
              setShowSubmissionModal(false)
              setSelectedAssignment(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

// Assignment Submission Modal Component
function AssignmentSubmissionModal({ 
  assignment, 
  onSubmit, 
  onClose 
}: { 
  assignment: any
  onSubmit: (assignmentId: string, file: File) => void
  onClose: () => void
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [comments, setComments] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedFile) {
      onSubmit(assignment.id, selectedFile)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Submit Assignment</h2>
              <p className="text-gray-600">{assignment.title}</p>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <div className="mb-6">
            <p className="text-gray-700 mb-4">{assignment.description}</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Due Date:</span>
                <span className="ml-2 font-medium">{new Date(assignment.dueDate).toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Max Points:</span>
                <span className="ml-2 font-medium">{assignment.maxPoints}</span>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload File *
              </label>
              <input
                type="file"
                required
                onChange={handleFileChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                accept=".pdf,.doc,.docx,.txt,.py,.js,.html,.css"
              />
              {selectedFile && (
                <p className="text-sm text-gray-600 mt-1">
                  Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments (Optional)
              </label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add any comments about your submission..."
              />
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={!selectedFile}>
                <Upload className="h-4 w-4 mr-2" />
                Submit Assignment
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}