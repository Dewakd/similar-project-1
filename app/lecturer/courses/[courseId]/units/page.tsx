'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  FileText, 
  Video, 
  FileImage, 
  Download, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Move, 
  Clock, 
  Users, 
  CheckCircle, 
  AlertCircle, 
  ArrowUp, 
  ArrowDown, 
  Settings,
  Upload,
  Link,
  BookOpen,
  PlayCircle
} from 'lucide-react'

// Mock data based on ERD structure
const learningUnitsData = [
  {
    id: 'unit_001',
    courseId: 'course_001',
    title: 'Introduction to Variables',
    description: 'Learn about different data types and how to declare variables in Python.',
    content: 'Variables are containers for storing data values. In Python, you can create variables by simply assigning a value to a name.',
    unitType: 'lesson',
    orderIndex: 1,
    isRequired: true,
    estimatedDuration: 30,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    completions: 78,
    totalStudents: 89,
    avgTimeSpent: 25,
    documents: [
      {
        id: 'doc_001',
        unitId: 'unit_001',
        fileName: 'variables_guide.pdf',
        fileType: 'pdf',
        fileSize: 2048576,
        uploadedAt: '2024-01-15T10:30:00Z'
      },
      {
        id: 'doc_002', 
        unitId: 'unit_001',
        fileName: 'python_basics.py',
        fileType: 'python',
        fileSize: 1024,
        uploadedAt: '2024-01-15T11:00:00Z'
      }
    ]
  },
  {
    id: 'unit_002',
    courseId: 'course_001',
    title: 'Control Structures',
    description: 'Understanding if statements, loops, and conditional logic in programming.',
    content: 'Control structures allow you to control the flow of your program execution based on conditions.',
    unitType: 'lesson',
    orderIndex: 2,
    isRequired: true,
    estimatedDuration: 45,
    createdAt: '2024-01-16T09:00:00Z',
    updatedAt: '2024-01-21T16:45:00Z',
    completions: 65,
    totalStudents: 89,
    avgTimeSpent: 42,
    documents: [
      {
        id: 'doc_003',
        unitId: 'unit_002',
        fileName: 'control_flow_examples.py',
        fileType: 'python',
        fileSize: 3072,
        uploadedAt: '2024-01-16T09:30:00Z'
      }
    ]
  },
  {
    id: 'unit_003',
    courseId: 'course_001',
    title: 'Functions and Methods',
    description: 'Learn how to create reusable code blocks with functions and methods.',
    content: 'Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition.',
    unitType: 'lesson',
    orderIndex: 3,
    isRequired: true,
    estimatedDuration: 60,
    createdAt: '2024-01-17T11:30:00Z',
    updatedAt: '2024-01-22T13:20:00Z',
    completions: 52,
    totalStudents: 89,
    avgTimeSpent: 58,
    documents: [
      {
        id: 'doc_004',
        unitId: 'unit_003',
        fileName: 'functions_tutorial.pdf',
        fileType: 'pdf',
        fileSize: 1536000,
        uploadedAt: '2024-01-17T12:00:00Z'
      },
      {
        id: 'doc_005',
        unitId: 'unit_003',
        fileName: 'function_examples.py',
        fileType: 'python',
        fileSize: 2048,
        uploadedAt: '2024-01-17T12:15:00Z'
      },
      {
        id: 'doc_006',
        unitId: 'unit_003',
        fileName: 'advanced_functions.mp4',
        fileType: 'video',
        fileSize: 52428800,
        uploadedAt: '2024-01-17T14:00:00Z'
      }
    ]
  },
  {
    id: 'unit_004',
    courseId: 'course_001',
    title: 'Programming Quiz #1',
    description: 'Test your understanding of variables, control structures, and functions.',
    content: null,
    unitType: 'quiz',
    orderIndex: 4,
    isRequired: true,
    estimatedDuration: 20,
    createdAt: '2024-01-18T08:15:00Z',
    updatedAt: '2024-01-18T08:15:00Z',
    completions: 45,
    totalStudents: 89,
    avgTimeSpent: 18,
    documents: []
  },
  {
    id: 'unit_005',
    courseId: 'course_001',
    title: 'Object-Oriented Programming',
    description: 'Introduction to classes, objects, and OOP principles.',
    content: 'Object-oriented programming (OOP) is a programming paradigm based on the concept of objects.',
    unitType: 'lesson',
    orderIndex: 5,
    isRequired: false,
    estimatedDuration: 90,
    createdAt: '2024-01-19T10:00:00Z',
    updatedAt: '2024-01-23T15:30:00Z',
    completions: 23,
    totalStudents: 89,
    avgTimeSpent: 85,
    documents: [
      {
        id: 'doc_007',
        unitId: 'unit_005',
        fileName: 'oop_concepts.pdf',
        fileType: 'pdf',
        fileSize: 3145728,
        uploadedAt: '2024-01-19T10:30:00Z'
      }
    ]
  }
]

const courseData = {
  id: 'course_001',
  title: 'Introduction to Programming',
  description: 'Learn the fundamentals of programming with Python.',
  enrolledStudents: 89
}

export default function LearningUnits() {
  const params = useParams()
  const courseId = params.courseId
  
  const [units, setUnits] = useState(learningUnitsData)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedUnit, setSelectedUnit] = useState<any>(null)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [selectedUnitForUpload, setSelectedUnitForUpload] = useState<any>(null)

  const handleCreateUnit = (unitData: any) => {
    const newUnit = {
      id: `unit_${Date.now()}`,
      courseId: courseId,
      ...unitData,
      orderIndex: units.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completions: 0,
      totalStudents: courseData.enrolledStudents,
      avgTimeSpent: 0,
      documents: []
    }
    setUnits([...units, newUnit])
    setShowCreateModal(false)
  }

  const handleEditUnit = (unitData: any) => {
    setUnits(units.map(unit => 
      unit.id === selectedUnit.id 
        ? { ...unit, ...unitData, updatedAt: new Date().toISOString() }
        : unit
    ))
    setShowEditModal(false)
    setSelectedUnit(null)
  }

  const handleDeleteUnit = (unitId: string) => {
    if (confirm('Are you sure you want to delete this learning unit?')) {
      setUnits(units.filter(unit => unit.id !== unitId))
    }
  }

  const handleMoveUnit = (unitId: string, direction: 'up' | 'down') => {
    const unitIndex = units.findIndex(unit => unit.id === unitId)
    if (
      (direction === 'up' && unitIndex > 0) ||
      (direction === 'down' && unitIndex < units.length - 1)
    ) {
      const newUnits = [...units]
      const targetIndex = direction === 'up' ? unitIndex - 1 : unitIndex + 1
      
      // Swap units
      ;[newUnits[unitIndex], newUnits[targetIndex]] = [newUnits[targetIndex], newUnits[unitIndex]]
      
      // Update order indices
      newUnits[unitIndex].orderIndex = unitIndex + 1
      newUnits[targetIndex].orderIndex = targetIndex + 1
      
      setUnits(newUnits)
    }
  }

  const handleFileUpload = (unitId: string, files: FileList) => {
    // Mock file upload - in real app, this would upload to server
    const newDocuments = Array.from(files).map(file => ({
      id: `doc_${Date.now()}_${Math.random()}`,
      unitId: unitId,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      uploadedAt: new Date().toISOString()
    }))
    
    setUnits(units.map(unit => 
      unit.id === unitId 
        ? { ...unit, documents: [...unit.documents, ...newDocuments] }
        : unit
    ))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.includes('pdf')) return <FileText className="h-4 w-4" />
    if (fileType.includes('video')) return <Video className="h-4 w-4" />
    if (fileType.includes('image')) return <FileImage className="h-4 w-4" />
    return <FileText className="h-4 w-4" />
  }

  const getUnitTypeIcon = (unitType: string) => {
    switch (unitType) {
      case 'lesson': return <BookOpen className="h-5 w-5" />
      case 'quiz': return <CheckCircle className="h-5 w-5" />
      case 'assignment': return <FileText className="h-5 w-5" />
      case 'video': return <PlayCircle className="h-5 w-5" />
      default: return <FileText className="h-5 w-5" />
    }
  }

  const completionRate = (unit: any) => {
    return unit.totalStudents > 0 ? Math.round((unit.completions / unit.totalStudents) * 100) : 0
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Learning Units</h1>
              <p className="text-gray-600 mt-1">{courseData.title}</p>
              <p className="text-sm text-gray-500">{courseData.enrolledStudents} enrolled students</p>
            </div>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Learning Unit
            </Button>
          </div>
        </div>

        {/* Course Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Units</p>
                  <p className="text-2xl font-semibold text-gray-900">{units.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Avg Completion</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {Math.round(units.reduce((sum, unit) => sum + completionRate(unit), 0) / units.length)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Duration</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {units.reduce((sum, unit) => sum + unit.estimatedDuration, 0)} min
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Documents</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {units.reduce((sum, unit) => sum + unit.documents.length, 0)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Learning Units List */}
        <div className="space-y-4">
          {units.map((unit, index) => (
            <Card key={unit.id} className="hover:shadow-lg transition-shadow">
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold text-gray-500">#{unit.orderIndex}</span>
                      <div className="text-blue-600">
                        {getUnitTypeIcon(unit.unitType)}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{unit.title}</h3>
                        <Badge variant={unit.isRequired ? 'default' : 'secondary'}>
                          {unit.isRequired ? 'Required' : 'Optional'}
                        </Badge>
                        <Badge variant="outline">
                          {unit.unitType}
                        </Badge>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{unit.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Duration:</span>
                          <span className="ml-1 font-medium">{unit.estimatedDuration} min</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Completed:</span>
                          <span className="ml-1 font-medium">{unit.completions}/{unit.totalStudents}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Completion Rate:</span>
                          <span className="ml-1 font-medium">{completionRate(unit)}%</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Avg Time:</span>
                          <span className="ml-1 font-medium">{unit.avgTimeSpent} min</span>
                        </div>
                      </div>
                      
                      {unit.documents.length > 0 && (
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-700 mb-2">Documents ({unit.documents.length}):</p>
                          <div className="flex flex-wrap gap-2">
                            {unit.documents.map((doc) => (
                              <div key={doc.id} className="flex items-center space-x-2 bg-gray-100 rounded-md px-3 py-1">
                                {getFileIcon(doc.fileType)}
                                <span className="text-sm">{doc.fileName}</span>
                                <span className="text-xs text-gray-500">({formatFileSize(doc.fileSize)})</span>
                                <Button size="sm" variant="outline">
                                  <Download className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleMoveUnit(unit.id, 'up')}
                      disabled={index === 0}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleMoveUnit(unit.id, 'down')}
                      disabled={index === units.length - 1}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        setSelectedUnitForUpload(unit)
                        setShowUploadModal(true)
                      }}
                    >
                      <Upload className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => {
                        setSelectedUnit(unit)
                        setShowEditModal(true)
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDeleteUnit(unit.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Unit Modal */}
        {showCreateModal && (
          <UnitModal
            title="Create Learning Unit"
            onSubmit={handleCreateUnit}
            onClose={() => setShowCreateModal(false)}
          />
        )}

        {/* Edit Unit Modal */}
        {showEditModal && selectedUnit && (
          <UnitModal
            title="Edit Learning Unit"
            unit={selectedUnit}
            onSubmit={handleEditUnit}
            onClose={() => {
              setShowEditModal(false)
              setSelectedUnit(null)
            }}
          />
        )}

        {/* Upload Modal */}
        {showUploadModal && selectedUnitForUpload && (
          <UploadModal
            unit={selectedUnitForUpload}
            onUpload={(files) => {
              handleFileUpload(selectedUnitForUpload.id, files)
              setShowUploadModal(false)
              setSelectedUnitForUpload(null)
            }}
            onClose={() => {
              setShowUploadModal(false)
              setSelectedUnitForUpload(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

// Unit Modal Component
function UnitModal({ 
  title, 
  unit = null, 
  onSubmit, 
  onClose 
}: { 
  title: string
  unit?: any
  onSubmit: (data: any) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState({
    title: unit?.title || '',
    description: unit?.description || '',
    content: unit?.content || '',
    unitType: unit?.unitType || 'lesson',
    isRequired: unit?.isRequired || true,
    estimatedDuration: unit?.estimatedDuration || 30
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter unit title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Unit Type
                </label>
                <select 
                  value={formData.unitType}
                  onChange={(e) => setFormData({ ...formData, unitType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="lesson">Lesson</option>
                  <option value="quiz">Quiz</option>
                  <option value="assignment">Assignment</option>
                  <option value="video">Video</option>
                </select>
              </div>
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
                placeholder="Enter unit description"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                rows={6}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter unit content (optional for quizzes and assignments)"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Duration (minutes)
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData({ ...formData, estimatedDuration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isRequired"
                  checked={formData.isRequired}
                  onChange={(e) => setFormData({ ...formData, isRequired: e.target.checked })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="isRequired" className="ml-2 block text-sm text-gray-900">
                  Required for course completion
                </label>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {unit ? 'Update Unit' : 'Create Unit'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// Upload Modal Component
function UploadModal({ 
  unit, 
  onUpload, 
  onClose 
}: { 
  unit: any
  onUpload: (files: FileList) => void
  onClose: () => void
}) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Upload Documents</h2>
              <p className="text-gray-600">Upload files for: {unit.title}</p>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">
              Drag and drop files here, or click to select
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Supports PDF, images, videos, and code files
            </p>
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload">
              <Button as="span">
                Select Files
              </Button>
            </label>
          </div>
          
          <div className="flex justify-end space-x-3 pt-6 border-t mt-6">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}