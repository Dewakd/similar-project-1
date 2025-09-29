'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  ArrowLeft,
  Upload,
  FileText,
  Clock,
  Calendar,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  Save,
  Send,
  Trash2,
  Plus,
  X,
  File,
  Image,
  Video,
  Link,
  MessageSquare,
  Star,
  Award,
  Target,
  BookOpen,
  Users,
  Timer,
  AlertTriangle
} from 'lucide-react'

// Mock data based on ERD structure
interface Assignment {
  id: string
  courseId: string
  unitId: string
  title: string
  description: string
  instructions: string
  dueDate: string
  maxPoints: number
  submissionType: 'file' | 'text' | 'url' | 'multiple'
  allowedFileTypes?: string[]
  maxFileSize?: number
  maxSubmissions?: number
  isGroupAssignment: boolean
  rubric?: RubricCriteria[]
  resources?: AssignmentResource[]
  status: 'draft' | 'published' | 'closed'
  createdAt: string
  updatedAt: string
}

interface RubricCriteria {
  id: string
  name: string
  description: string
  maxPoints: number
  levels: RubricLevel[]
}

interface RubricLevel {
  id: string
  name: string
  description: string
  points: number
}

interface AssignmentResource {
  id: string
  title: string
  type: 'document' | 'video' | 'link' | 'template'
  url: string
  description?: string
}

interface Submission {
  id: string
  assignmentId: string
  studentId: string
  content?: string
  files?: SubmissionFile[]
  urls?: string[]
  submittedAt: string
  status: 'draft' | 'submitted' | 'graded' | 'returned'
  grade?: number
  feedback?: string
  attempt: number
  isLate: boolean
}

interface SubmissionFile {
  id: string
  name: string
  size: number
  type: string
  url: string
  uploadedAt: string
}

interface Course {
  id: string
  title: string
  code: string
  instructor: string
}

export default async function AssignmentSubmissionPage({ params }: { params: Promise<{ assignmentId: string }> }) {
  const { assignmentId } = await params
  const [activeTab, setActiveTab] = useState<'assignment' | 'submission' | 'rubric' | 'resources'>('assignment')
  const [submissionContent, setSubmissionContent] = useState('')
  const [submissionUrls, setSubmissionUrls] = useState<string[]>([''])
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDraft, setIsDraft] = useState(true)
  const [showSubmitModal, setShowSubmitModal] = useState(false)

  // Mock data
  const assignment: Assignment = {
    id: assignmentId,
    courseId: 'course-1',
    unitId: 'unit-3',
    title: 'React Performance Optimization Project',
    description: 'Build a React application that demonstrates advanced performance optimization techniques including memoization, code splitting, and lazy loading.',
    instructions: `## Project Requirements\n\n1. **Application Setup**\n   - Create a React application with multiple components\n   - Implement routing with React Router\n   - Use TypeScript for type safety\n\n2. **Performance Optimizations**\n   - Implement React.memo for component memoization\n   - Use useMemo and useCallback hooks appropriately\n   - Implement code splitting with React.lazy\n   - Add lazy loading for images and components\n\n3. **Deliverables**\n   - Source code repository (GitHub link)\n   - Live deployment (Vercel/Netlify)\n   - Performance analysis report (PDF)\n   - Video demonstration (5-10 minutes)\n\n4. **Evaluation Criteria**\n   - Code quality and organization (25%)\n   - Performance optimizations implemented (35%)\n   - Documentation and comments (20%)\n   - Demonstration and explanation (20%)`,
    dueDate: '2024-04-15T23:59:59Z',
    maxPoints: 100,
    submissionType: 'multiple',
    allowedFileTypes: ['.pdf', '.zip', '.mp4', '.mov'],
    maxFileSize: 50, // MB
    maxSubmissions: 3,
    isGroupAssignment: false,
    status: 'published',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-10T15:30:00Z',
    rubric: [
      {
        id: '1',
        name: 'Code Quality',
        description: 'Organization, readability, and best practices',
        maxPoints: 25,
        levels: [
          { id: '1-1', name: 'Excellent', description: 'Well-organized, clean, follows best practices', points: 25 },
          { id: '1-2', name: 'Good', description: 'Mostly well-organized with minor issues', points: 20 },
          { id: '1-3', name: 'Satisfactory', description: 'Adequate organization, some improvements needed', points: 15 },
          { id: '1-4', name: 'Needs Improvement', description: 'Poor organization, difficult to follow', points: 10 }
        ]
      },
      {
        id: '2',
        name: 'Performance Optimizations',
        description: 'Implementation of React performance techniques',
        maxPoints: 35,
        levels: [
          { id: '2-1', name: 'Excellent', description: 'All optimizations implemented correctly', points: 35 },
          { id: '2-2', name: 'Good', description: 'Most optimizations implemented well', points: 28 },
          { id: '2-3', name: 'Satisfactory', description: 'Some optimizations implemented', points: 21 },
          { id: '2-4', name: 'Needs Improvement', description: 'Few or incorrect optimizations', points: 14 }
        ]
      }
    ],
    resources: [
      {
        id: '1',
        title: 'React Performance Guide',
        type: 'document',
        url: '#',
        description: 'Comprehensive guide to React performance optimization'
      },
      {
        id: '2',
        title: 'Project Template',
        type: 'template',
        url: '#',
        description: 'Starter template with basic setup'
      },
      {
        id: '3',
        title: 'Performance Analysis Tools',
        type: 'video',
        url: '#',
        description: 'Video tutorial on using React DevTools Profiler'
      }
    ]
  }

  const course: Course = {
    id: 'course-1',
    title: 'Advanced React Development',
    code: 'CS301',
    instructor: 'Dr. Sarah Johnson'
  }

  const existingSubmission: Submission | null = {
    id: 'sub-1',
    assignmentId: assignmentId,
    studentId: 'student-1',
    content: 'This is my React performance optimization project. I have implemented various optimization techniques including...',
    files: [
      {
        id: 'file-1',
        name: 'performance-report.pdf',
        size: 2048576, // 2MB
        type: 'application/pdf',
        url: '#',
        uploadedAt: '2024-03-14T10:30:00Z'
      },
      {
        id: 'file-2',
        name: 'project-demo.mp4',
        size: 15728640, // 15MB
        type: 'video/mp4',
        url: '#',
        uploadedAt: '2024-03-14T11:00:00Z'
      }
    ],
    urls: ['https://github.com/student/react-performance-project', 'https://react-perf-demo.vercel.app'],
    submittedAt: '2024-03-14T11:30:00Z',
    status: 'submitted',
    attempt: 1,
    isLate: false
  }

  const timeUntilDue = new Date(assignment.dueDate).getTime() - new Date().getTime()
  const daysUntilDue = Math.ceil(timeUntilDue / (1000 * 60 * 60 * 24))
  const isOverdue = timeUntilDue < 0
  const isDueSoon = daysUntilDue <= 3 && daysUntilDue > 0

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const addUrlField = () => {
    setSubmissionUrls(prev => [...prev, ''])
  }

  const removeUrlField = (index: number) => {
    setSubmissionUrls(prev => prev.filter((_, i) => i !== index))
  }

  const updateUrl = (index: number, value: string) => {
    setSubmissionUrls(prev => prev.map((url, i) => i === index ? value : url))
  }

  const handleSaveDraft = () => {
    setIsDraft(true)
    // Save draft logic here
    console.log('Saving draft...')
  }

  const handleSubmit = () => {
    setShowSubmitModal(true)
  }

  const confirmSubmit = () => {
    setIsDraft(false)
    setShowSubmitModal(false)
    // Submit logic here
    console.log('Submitting assignment...')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800'
      case 'submitted': return 'bg-blue-100 text-blue-800'
      case 'graded': return 'bg-green-100 text-green-800'
      case 'returned': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Course
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{assignment.title}</h1>
                <p className="text-sm text-gray-600">{course.code} • {course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {existingSubmission && (
                <Badge className={getStatusColor(existingSubmission.status)}>
                  {existingSubmission.status}
                </Badge>
              )}
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${
                isOverdue ? 'bg-red-100 text-red-800' :
                isDueSoon ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {isOverdue ? `Overdue by ${Math.abs(daysUntilDue)} days` :
                   isDueSoon ? `Due in ${daysUntilDue} days` :
                   `Due in ${daysUntilDue} days`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Navigation Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                {[
                  { id: 'assignment', label: 'Assignment Details', icon: FileText },
                  { id: 'submission', label: 'My Submission', icon: Upload },
                  { id: 'rubric', label: 'Grading Rubric', icon: Star },
                  { id: 'resources', label: 'Resources', icon: BookOpen }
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
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* Assignment Details Tab */}
            {activeTab === 'assignment' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Assignment Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="prose max-w-none">
                      <p className="text-gray-700 mb-4">{assignment.description}</p>
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h4 className="font-semibold text-blue-900 mb-2">Instructions</h4>
                        <div className="text-blue-800 whitespace-pre-line">
                          {assignment.instructions}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Submission Requirements</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">File Requirements</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <File className="h-4 w-4 text-gray-400" />
                            <span>Allowed types: {assignment.allowedFileTypes?.join(', ')}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Upload className="h-4 w-4 text-gray-400" />
                            <span>Max file size: {assignment.maxFileSize}MB</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Target className="h-4 w-4 text-gray-400" />
                            <span>Max submissions: {assignment.maxSubmissions}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Grading</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center space-x-2">
                            <Award className="h-4 w-4 text-gray-400" />
                            <span>Total points: {assignment.maxPoints}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span>Due: {new Date(assignment.dueDate).toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-gray-400" />
                            <span>{assignment.isGroupAssignment ? 'Group assignment' : 'Individual assignment'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Submission Tab */}
            {activeTab === 'submission' && (
              <div className="space-y-6">
                {existingSubmission && existingSubmission.status !== 'draft' && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Previous Submission</CardTitle>
                        <Badge className={getStatusColor(existingSubmission.status)}>
                          {existingSubmission.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Submission Content</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-700">{existingSubmission.content}</p>
                          </div>
                        </div>
                        
                        {existingSubmission.files && existingSubmission.files.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Submitted Files</h4>
                            <div className="space-y-2">
                              {existingSubmission.files.map((file) => (
                                <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <div className="flex items-center space-x-3">
                                    <File className="h-5 w-5 text-gray-400" />
                                    <div>
                                      <div className="font-medium text-gray-900">{file.name}</div>
                                      <div className="text-sm text-gray-500">
                                        {formatFileSize(file.size)} • Uploaded {new Date(file.uploadedAt).toLocaleString()}
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Button variant="outline" size="sm">
                                      <Eye className="mr-2 h-4 w-4" />
                                      View
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      <Download className="mr-2 h-4 w-4" />
                                      Download
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {existingSubmission.urls && existingSubmission.urls.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Submitted URLs</h4>
                            <div className="space-y-2">
                              {existingSubmission.urls.map((url, index) => (
                                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                  <Link className="h-5 w-5 text-gray-400" />
                                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                    {url}
                                  </a>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="text-sm text-gray-500">
                          Submitted on {new Date(existingSubmission.submittedAt).toLocaleString()}
                          {existingSubmission.isLate && (
                            <span className="ml-2 text-red-600 font-medium">(Late submission)</span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* New Submission Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {existingSubmission && existingSubmission.status !== 'draft' ? 'New Submission' : 'Create Submission'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="space-y-6">
                      {/* Text Content */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Submission Content
                        </label>
                        <textarea
                          value={submissionContent}
                          onChange={(e) => setSubmissionContent(e.target.value)}
                          placeholder="Describe your submission, provide explanations, and include any additional notes..."
                          rows={6}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      {/* File Upload */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Upload Files
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                          <input
                            type="file"
                            multiple
                            accept={assignment.allowedFileTypes?.join(',')}
                            onChange={handleFileUpload}
                            className="hidden"
                            id="file-upload"
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                            <div className="text-sm text-gray-600">
                              <span className="font-medium text-blue-600 hover:text-blue-500">
                                Click to upload
                              </span>
                              {' '}or drag and drop
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {assignment.allowedFileTypes?.join(', ')} up to {assignment.maxFileSize}MB
                            </div>
                          </label>
                        </div>
                        
                        {uploadedFiles.length > 0 && (
                          <div className="mt-4 space-y-2">
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <File className="h-5 w-5 text-gray-400" />
                                  <div>
                                    <div className="font-medium text-gray-900">{file.name}</div>
                                    <div className="text-sm text-gray-500">{formatFileSize(file.size)}</div>
                                  </div>
                                </div>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => removeFile(index)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* URL Submission */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          URLs (GitHub, Live Demo, etc.)
                        </label>
                        <div className="space-y-3">
                          {submissionUrls.map((url, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <Input
                                value={url}
                                onChange={(e) => updateUrl(index, e.target.value)}
                                placeholder="https://github.com/username/project"
                                className="flex-1"
                              />
                              {submissionUrls.length > 1 && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => removeUrlField(index)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={addUrlField}
                          >
                            <Plus className="mr-2 h-4 w-4" />
                            Add URL
                          </Button>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                        <div className="text-sm text-gray-500">
                          {existingSubmission && (
                            <span>Attempt {existingSubmission.attempt + 1} of {assignment.maxSubmissions}</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-3">
                          <Button variant="outline" onClick={handleSaveDraft}>
                            <Save className="mr-2 h-4 w-4" />
                            Save Draft
                          </Button>
                          <Button onClick={handleSubmit}>
                            <Send className="mr-2 h-4 w-4" />
                            Submit Assignment
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Rubric Tab */}
            {activeTab === 'rubric' && assignment.rubric && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Grading Rubric</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="space-y-6">
                      {assignment.rubric.map((criteria) => (
                        <div key={criteria.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="text-lg font-semibold text-gray-900">{criteria.name}</h3>
                            <Badge className="bg-blue-100 text-blue-800">
                              {criteria.maxPoints} points
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-4">{criteria.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                            {criteria.levels.map((level) => (
                              <div key={level.id} className="border border-gray-200 rounded-lg p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-medium text-gray-900">{level.name}</h4>
                                  <span className="text-sm font-medium text-blue-600">{level.points}pts</span>
                                </div>
                                <p className="text-sm text-gray-600">{level.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Resources Tab */}
            {activeTab === 'resources' && assignment.resources && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Assignment Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {assignment.resources.map((resource) => (
                        <div key={resource.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              {resource.type === 'document' && <FileText className="h-5 w-5 text-blue-600" />}
                              {resource.type === 'video' && <Video className="h-5 w-5 text-blue-600" />}
                              {resource.type === 'link' && <Link className="h-5 w-5 text-blue-600" />}
                              {resource.type === 'template' && <File className="h-5 w-5 text-blue-600" />}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
                              {resource.description && (
                                <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                              )}
                              <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Access Resource
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* Assignment Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Assignment Info</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Due Date</span>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(assignment.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Points</span>
                      <span className="text-sm font-medium text-gray-900">{assignment.maxPoints}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Attempts</span>
                      <span className="text-sm font-medium text-gray-900">
                        {existingSubmission ? existingSubmission.attempt : 0} / {assignment.maxSubmissions}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Type</span>
                      <span className="text-sm font-medium text-gray-900">
                        {assignment.isGroupAssignment ? 'Group' : 'Individual'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Ask Question
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Download Resources
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Users className="mr-2 h-4 w-4" />
                      Study Group
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Submission Status */}
              {existingSubmission && (
                <Card>
                  <CardHeader>
                    <CardTitle>Submission Status</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="text-center">
                      <div className="mb-3">
                        {existingSubmission.status === 'submitted' && (
                          <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
                        )}
                        {existingSubmission.status === 'graded' && (
                          <Star className="mx-auto h-12 w-12 text-yellow-500" />
                        )}
                        {existingSubmission.status === 'draft' && (
                          <Clock className="mx-auto h-12 w-12 text-gray-400" />
                        )}
                      </div>
                      <div className="text-lg font-semibold text-gray-900 capitalize">
                        {existingSubmission.status}
                      </div>
                      {existingSubmission.grade && (
                        <div className="text-2xl font-bold text-green-600 mt-2">
                          {existingSubmission.grade}/{assignment.maxPoints}
                        </div>
                      )}
                      <div className="text-sm text-gray-500 mt-1">
                        Submitted {new Date(existingSubmission.submittedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="h-6 w-6 text-yellow-500" />
              <h3 className="text-lg font-semibold text-gray-900">Confirm Submission</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to submit this assignment? You cannot edit your submission after submitting.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowSubmitModal(false)}>
                Cancel
              </Button>
              <Button onClick={confirmSubmit}>
                Submit Assignment
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}