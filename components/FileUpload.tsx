'use client'

import { useState, useRef, useCallback } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Upload, 
  File, 
  FileText, 
  Image, 
  Video, 
  Music, 
  Archive, 
  X, 
  Download, 
  Eye, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  FileIcon, 
  Paperclip, 
  CloudUpload, 
  FolderOpen, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit, 
  Share, 
  Copy, 
  ExternalLink
} from 'lucide-react'

// Mock uploaded files data based on ERD structure
const uploadedFilesData = [
  {
    id: 'file_001',
    name: 'Python_Basics_Slides.pdf',
    type: 'application/pdf',
    size: 2048576, // 2MB
    uploadedAt: '2024-01-20T10:30:00Z',
    uploadedBy: 'Dr. Sarah Johnson',
    unitId: 'unit_002',
    unitTitle: 'Variables and Data Types',
    courseId: 'course_001',
    courseTitle: 'Introduction to Programming',
    category: 'lecture_material',
    url: '/files/python_basics_slides.pdf',
    status: 'uploaded',
    downloads: 45,
    description: 'Comprehensive slides covering Python variables and data types'
  },
  {
    id: 'file_002',
    name: 'Assignment_1_Solution.py',
    type: 'text/x-python',
    size: 1024,
    uploadedAt: '2024-01-18T14:20:00Z',
    uploadedBy: 'Dr. Sarah Johnson',
    unitId: 'unit_002',
    unitTitle: 'Variables and Data Types',
    courseId: 'course_001',
    courseTitle: 'Introduction to Programming',
    category: 'assignment_solution',
    url: '/files/assignment_1_solution.py',
    status: 'uploaded',
    downloads: 23,
    description: 'Sample solution for Assignment 1'
  },
  {
    id: 'file_003',
    name: 'student_submission.zip',
    type: 'application/zip',
    size: 512000,
    uploadedAt: '2024-01-21T16:45:00Z',
    uploadedBy: 'John Smith',
    unitId: 'unit_004',
    unitTitle: 'Functions and Methods',
    courseId: 'course_001',
    courseTitle: 'Introduction to Programming',
    category: 'student_submission',
    url: '/files/student_submission.zip',
    status: 'uploaded',
    downloads: 1,
    description: 'Assignment 2 submission by John Smith',
    submissionId: 'submission_001',
    assignmentId: 'assignment_002'
  },
  {
    id: 'file_004',
    name: 'Python_Tutorial_Video.mp4',
    type: 'video/mp4',
    size: 52428800, // 50MB
    uploadedAt: '2024-01-19T09:15:00Z',
    uploadedBy: 'Dr. Sarah Johnson',
    unitId: 'unit_001',
    unitTitle: 'Introduction to Python',
    courseId: 'course_001',
    courseTitle: 'Introduction to Programming',
    category: 'video_content',
    url: '/files/python_tutorial_video.mp4',
    status: 'processing',
    downloads: 0,
    description: 'Introduction to Python programming video tutorial'
  }
]

interface FileUploadProps {
  mode?: 'upload' | 'manage' | 'view'
  acceptedTypes?: string[]
  maxFileSize?: number // in bytes
  maxFiles?: number
  category?: 'lecture_material' | 'assignment_solution' | 'student_submission' | 'video_content' | 'document' | 'other'
  unitId?: string
  courseId?: string
  assignmentId?: string
  onUploadComplete?: (files: any[]) => void
  onFileSelect?: (file: any) => void
  showFileList?: boolean
  allowMultiple?: boolean
  className?: string
}

export default function FileUpload({
  mode = 'upload',
  acceptedTypes = [],
  maxFileSize = 10 * 1024 * 1024, // 10MB default
  maxFiles = 5,
  category = 'document',
  unitId,
  courseId,
  assignmentId,
  onUploadComplete,
  onFileSelect,
  showFileList = true,
  allowMultiple = true,
  className = ''
}: FileUploadProps) {
  const [files, setFiles] = useState<File[]>([])
  const [uploadedFiles, setUploadedFiles] = useState(uploadedFilesData)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [selectedFiles, setSelectedFiles] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredFiles = uploadedFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || file.category === categoryFilter
    const matchesUnit = !unitId || file.unitId === unitId
    const matchesCourse = !courseId || file.courseId === courseId
    const matchesAssignment = !assignmentId || file.assignmentId === assignmentId
    return matchesSearch && matchesCategory && matchesUnit && matchesCourse && matchesAssignment
  })

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="h-5 w-5" />
    if (type.startsWith('video/')) return <Video className="h-5 w-5" />
    if (type.startsWith('audio/')) return <Music className="h-5 w-5" />
    if (type.includes('pdf')) return <FileText className="h-5 w-5" />
    if (type.includes('zip') || type.includes('rar')) return <Archive className="h-5 w-5" />
    return <File className="h-5 w-5" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lecture_material': return 'bg-blue-100 text-blue-800'
      case 'assignment_solution': return 'bg-green-100 text-green-800'
      case 'student_submission': return 'bg-purple-100 text-purple-800'
      case 'video_content': return 'bg-red-100 text-red-800'
      case 'document': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'lecture_material': return 'Lecture Material'
      case 'assignment_solution': return 'Assignment Solution'
      case 'student_submission': return 'Student Submission'
      case 'video_content': return 'Video Content'
      case 'document': return 'Document'
      default: return 'Other'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'uploaded': return 'text-green-600'
      case 'processing': return 'text-yellow-600'
      case 'failed': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'uploaded': return <CheckCircle className="h-4 w-4" />
      case 'processing': return <Clock className="h-4 w-4" />
      case 'failed': return <AlertCircle className="h-4 w-4" />
      default: return <FileIcon className="h-4 w-4" />
    }
  }

  const validateFile = (file: File) => {
    if (file.size > maxFileSize) {
      return `File size exceeds ${formatFileSize(maxFileSize)} limit`
    }
    if (acceptedTypes.length > 0 && !acceptedTypes.includes(file.type)) {
      return `File type ${file.type} is not accepted`
    }
    return null
  }

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const droppedFiles = Array.from(e.dataTransfer.files)
    handleFileSelection(droppedFiles)
  }, [allowMultiple, maxFiles])

  const handleFileSelection = (selectedFiles: File[]) => {
    const validFiles: File[] = []
    const errors: string[] = []

    selectedFiles.forEach(file => {
      const error = validateFile(file)
      if (error) {
        errors.push(`${file.name}: ${error}`)
      } else {
        validFiles.push(file)
      }
    })

    if (errors.length > 0) {
      alert('Some files were rejected:\n' + errors.join('\n'))
    }

    const newFiles = allowMultiple 
      ? [...files, ...validFiles].slice(0, maxFiles)
      : validFiles.slice(0, 1)
    
    setFiles(newFiles)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileSelection(Array.from(e.target.files))
    }
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleUpload = async () => {
    if (files.length === 0) return

    setUploading(true)
    
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newUploadedFiles = files.map((file, index) => ({
        id: `file_${Date.now()}_${index}`,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        uploadedBy: 'Current User',
        unitId: unitId || '',
        unitTitle: 'Current Unit',
        courseId: courseId || '',
        courseTitle: 'Current Course',
        category,
        url: `/files/${file.name}`,
        status: 'uploaded',
        downloads: 0,
        description: `Uploaded ${file.name}`,
        assignmentId
      }))
      
      setUploadedFiles([...uploadedFiles, ...newUploadedFiles])
      setFiles([])
      
      if (onUploadComplete) {
        onUploadComplete(newUploadedFiles)
      }
      
      alert('Files uploaded successfully!')
    } catch (error) {
      alert('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleDownload = (file: any) => {
    // Simulate download
    const link = document.createElement('a')
    link.href = file.url
    link.download = file.name
    link.click()
    
    // Update download count
    setUploadedFiles(uploadedFiles.map(f => 
      f.id === file.id ? { ...f, downloads: f.downloads + 1 } : f
    ))
  }

  const handleDelete = (fileId: string) => {
    if (confirm('Are you sure you want to delete this file?')) {
      setUploadedFiles(uploadedFiles.filter(f => f.id !== fileId))
    }
  }

  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    )
  }

  const handleBulkDownload = () => {
    selectedFiles.forEach(fileId => {
      const file = uploadedFiles.find(f => f.id === fileId)
      if (file) handleDownload(file)
    })
    setSelectedFiles([])
  }

  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedFiles.length} files?`)) {
      setUploadedFiles(uploadedFiles.filter(f => !selectedFiles.includes(f.id)))
      setSelectedFiles([])
    }
  }

  if (mode === 'view') {
    return (
      <div className={`space-y-6 ${className}`}>
        {/* Search and Filters */}
        <Card>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search files..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="lecture_material">Lecture Materials</option>
                <option value="assignment_solution">Assignment Solutions</option>
                <option value="student_submission">Student Submissions</option>
                <option value="video_content">Video Content</option>
                <option value="document">Documents</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* File List */}
        <div className="space-y-4">
          {filteredFiles.map((file) => (
            <Card key={file.id} className="hover:shadow-md transition-shadow">
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="text-gray-500">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-gray-900 truncate">{file.name}</h3>
                        <Badge className={getCategoryColor(file.category)}>
                          {getCategoryLabel(file.category)}
                        </Badge>
                        <div className={`flex items-center space-x-1 ${getStatusColor(file.status)}`}>
                          {getStatusIcon(file.status)}
                          <span className="text-sm capitalize">{file.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{formatFileSize(file.size)}</span>
                        <span>•</span>
                        <span>Uploaded by {file.uploadedBy}</span>
                        <span>•</span>
                        <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{file.downloads} downloads</span>
                      </div>
                      {file.description && (
                        <p className="text-sm text-gray-600 mt-1">{file.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(file)}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    {onFileSelect && (
                      <Button
                        size="sm"
                        onClick={() => onFileSelect(file)}
                      >
                        Select
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFiles.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <FolderOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No files found</h3>
              <p className="text-gray-600">
                {searchTerm || categoryFilter !== 'all'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'No files have been uploaded yet.'
                }
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  if (mode === 'manage') {
    return (
      <div className={`space-y-6 ${className}`}>
        {/* Header with Bulk Actions */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">File Management</h2>
            <p className="text-gray-600">Manage uploaded files and documents</p>
          </div>
          {selectedFiles.length > 0 && (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={handleBulkDownload}
              >
                <Download className="h-4 w-4 mr-2" />
                Download ({selectedFiles.length})
              </Button>
              <Button
                variant="outline"
                className="text-red-600 hover:text-red-700"
                onClick={handleBulkDelete}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete ({selectedFiles.length})
              </Button>
            </div>
          )}
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search files..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="lecture_material">Lecture Materials</option>
                <option value="assignment_solution">Assignment Solutions</option>
                <option value="student_submission">Student Submissions</option>
                <option value="video_content">Video Content</option>
                <option value="document">Documents</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* File Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredFiles.map((file) => (
            <Card key={file.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => toggleFileSelection(file.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="text-gray-500">
                      {getFileIcon(file.type)}
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 ${getStatusColor(file.status)}`}>
                    {getStatusIcon(file.status)}
                    <span className="text-sm capitalize">{file.status}</span>
                  </div>
                </div>
                <CardTitle className="text-sm truncate" title={file.name}>
                  {file.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge className={getCategoryColor(file.category)}>
                      {getCategoryLabel(file.category)}
                    </Badge>
                    <span className="text-sm text-gray-600">{formatFileSize(file.size)}</span>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    <p>Uploaded by {file.uploadedBy}</p>
                    <p>{new Date(file.uploadedAt).toLocaleDateString()}</p>
                    <p>{file.downloads} downloads</p>
                  </div>
                  
                  {file.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">{file.description}</p>
                  )}
                  
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(file)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Preview
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => handleDelete(file.id)}
                    >
                      <Trash2 className="h-3 w-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredFiles.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <FolderOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No files found</h3>
              <p className="text-gray-600">
                {searchTerm || categoryFilter !== 'all'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'No files have been uploaded yet.'
                }
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    )
  }

  // Upload mode
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Upload Area */}
      <Card>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <CloudUpload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {dragActive ? 'Drop files here' : 'Upload Files'}
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop files here, or click to select files
            </p>
            <div className="space-y-2 text-sm text-gray-500">
              {acceptedTypes.length > 0 && (
                <p>Accepted types: {acceptedTypes.join(', ')}</p>
              )}
              <p>Maximum file size: {formatFileSize(maxFileSize)}</p>
              {allowMultiple && (
                <p>Maximum files: {maxFiles}</p>
              )}
            </div>
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="mt-4"
            >
              <Plus className="h-4 w-4 mr-2" />
              Select Files
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              multiple={allowMultiple}
              accept={acceptedTypes.join(',')}
              onChange={handleFileInputChange}
              className="hidden"
            />
          </div>
        </CardContent>
      </Card>

      {/* Selected Files */}
      {files.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selected Files ({files.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {files.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-500">
                      {getFileIcon(file.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <p className="text-sm text-gray-600">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-4">
              <Button
                onClick={handleUpload}
                disabled={uploading}
                className="min-w-[120px]"
              >
                {uploading ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Files
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Uploaded Files List */}
      {showFileList && uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Files</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {uploadedFiles.slice(0, 5).map((file) => (
                <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-gray-500">
                      {getFileIcon(file.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{file.name}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{formatFileSize(file.size)}</span>
                        <Badge className={getCategoryColor(file.category)}>
                          {getCategoryLabel(file.category)}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`flex items-center space-x-1 ${getStatusColor(file.status)}`}>
                      {getStatusIcon(file.status)}
                      <span className="text-sm capitalize">{file.status}</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(file)}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {uploadedFiles.length > 5 && (
              <div className="text-center mt-4">
                <Button variant="outline">
                  View All Files ({uploadedFiles.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Specialized components for different use cases
export function AssignmentFileUpload({ assignmentId, onUploadComplete }: { assignmentId: string, onUploadComplete?: (files: any[]) => void }) {
  return (
    <FileUpload
      category="student_submission"
      assignmentId={assignmentId}
      acceptedTypes={['.pdf', '.doc', '.docx', '.zip', '.py', '.js', '.html', '.css']}
      maxFileSize={50 * 1024 * 1024} // 50MB
      maxFiles={3}
      onUploadComplete={onUploadComplete}
    />
  )
}

export function LectureMaterialUpload({ unitId, courseId, onUploadComplete }: { unitId: string, courseId: string, onUploadComplete?: (files: any[]) => void }) {
  return (
    <FileUpload
      category="lecture_material"
      unitId={unitId}
      courseId={courseId}
      acceptedTypes={['.pdf', '.ppt', '.pptx', '.doc', '.docx', '.mp4', '.mp3']}
      maxFileSize={100 * 1024 * 1024} // 100MB
      maxFiles={10}
      onUploadComplete={onUploadComplete}
    />
  )
}

export function DocumentViewer({ unitId, courseId, onFileSelect }: { unitId?: string, courseId?: string, onFileSelect?: (file: any) => void }) {
  return (
    <FileUpload
      mode="view"
      unitId={unitId}
      courseId={courseId}
      onFileSelect={onFileSelect}
      showFileList={true}
    />
  )
}

export function FileManager() {
  return (
    <FileUpload
      mode="manage"
      showFileList={true}
    />
  )
}