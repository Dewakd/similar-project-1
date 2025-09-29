'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  BookOpen, 
  Users, 
  FileText, 
  Plus, 
  Eye, 
  Edit, 
  Settings,
  Calendar,
  Clock,
  TrendingUp,
  Filter,
  MoreVertical,
  Play,
  Pause,
  Archive,
  Globe,
  Lock
} from 'lucide-react'

// Mock data based on ERD structure
const coursesData = [
  {
    id: 'course_001',
    lecturerId: 'lec_001',
    title: 'Introduction to Programming',
    description: 'Learn the fundamentals of programming with Python. This comprehensive course covers variables, data types, control structures, functions, and object-oriented programming concepts.',
    accessType: 'open',
    password: null,
    status: 'active',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    enrolledStudents: 89,
    learningUnits: 12
  },
  {
    id: 'course_002',
    lecturerId: 'lec_001', 
    title: 'Data Structures & Algorithms',
    description: 'Advanced concepts in computer science including arrays, linked lists, trees, graphs, sorting and searching algorithms.',
    accessType: 'password',
    password: 'cs2024',
    status: 'active',
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    enrolledStudents: 67,
    learningUnits: 8
  },
  {
    id: 'course_003',
    lecturerId: 'lec_001',
    title: 'Web Development Fundamentals',
    description: 'HTML, CSS, and JavaScript basics for building modern web applications. Includes responsive design and DOM manipulation.',
    accessType: 'request',
    password: null,
    status: 'active',
    createdAt: '2024-01-05T11:30:00Z',
    updatedAt: '2024-01-19T13:20:00Z',
    enrolledStudents: 91,
    learningUnits: 15
  },
  {
    id: 'course_004',
    lecturerId: 'lec_001',
    title: 'Database Design Principles',
    description: 'Learn relational database design, SQL queries, normalization, and database optimization techniques.',
    accessType: 'password',
    password: 'db2024',
    status: 'draft',
    createdAt: '2024-01-22T08:15:00Z',
    updatedAt: '2024-01-22T08:15:00Z',
    enrolledStudents: 0,
    learningUnits: 3
  },
  {
    id: 'course_005',
    lecturerId: 'lec_001',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile applications using React Native. Covers navigation, state management, and API integration.',
    accessType: 'open',
    password: null,
    status: 'archived',
    createdAt: '2023-09-15T10:00:00Z',
    updatedAt: '2023-12-20T15:30:00Z',
    enrolledStudents: 156,
    learningUnits: 20
  }
]

const courseStats = {
  totalCourses: coursesData.length,
  activeCourses: coursesData.filter(c => c.status === 'active').length,
  draftCourses: coursesData.filter(c => c.status === 'draft').length,
  archivedCourses: coursesData.filter(c => c.status === 'archived').length,
  totalStudents: coursesData.reduce((sum, course) => sum + course.enrolledStudents, 0),
  totalLearningUnits: coursesData.reduce((sum, course) => sum + course.learningUnits, 0)
}

export default function LecturerCourses() {
  const [courses, setCourses] = useState(coursesData)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  const [statusFilter, setStatusFilter] = useState('all')
  const [accessFilter, setAccessFilter] = useState('all')

  const filteredCourses = courses.filter(course => {
    const matchesStatus = statusFilter === 'all' || course.status === statusFilter
    const matchesAccess = accessFilter === 'all' || course.accessType === accessFilter
    
    return matchesStatus && matchesAccess
  })

  const handleCreateCourse = (courseData: any) => {
    const newCourse = {
      id: `course_${Date.now()}`,
      lecturerId: 'lec_001',
      ...courseData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      enrolledStudents: 0,
      learningUnits: 0
    }
    setCourses([...courses, newCourse])
    setShowCreateModal(false)
  }

  const handleEditCourse = (courseData: any) => {
    setCourses(courses.map(course => 
      course.id === selectedCourse.id 
        ? { ...course, ...courseData, updatedAt: new Date().toISOString() }
        : course
    ))
    setShowEditModal(false)
    setSelectedCourse(null)
  }

  const handleStatusChange = (courseId: string, newStatus: string) => {
    setCourses(courses.map(course => 
      course.id === courseId 
        ? { ...course, status: newStatus, updatedAt: new Date().toISOString() }
        : course
    ))
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
              <p className="text-gray-600 mt-1">Manage your courses and learning content</p>
            </div>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Course
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Courses</p>
                  <p className="text-2xl font-semibold text-gray-900">{courseStats.totalCourses}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Students</p>
                  <p className="text-2xl font-semibold text-gray-900">{courseStats.totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <FileText className="h-8 w-8 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Learning Units</p>
                  <p className="text-2xl font-semibold text-gray-900">{courseStats.totalLearningUnits}</p>
                </div>
              </div>
            </CardContent>
          </Card>


        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent>
            <div className="flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
              <select
                value={accessFilter}
                onChange={(e) => setAccessFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Access</option>
                <option value="open">Open</option>
                <option value="password">Password</option>
                <option value="request">Request</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="hover:shadow-lg transition-shadow duration-200">
              {/* Course Thumbnail */}
              <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-white" />
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center text-sm text-gray-600">
                    {course.accessType === 'open' ? (
                      <><Globe className="h-4 w-4" /><span className="ml-1">Open</span></>
                    ) : course.accessType === 'password' ? (
                      <><Lock className="h-4 w-4" /><span className="ml-1">Password Protected</span></>
                    ) : (
                      <><Users className="h-4 w-4" /><span className="ml-1">Request to Join</span></>
                    )}
                  </div>
                  <Badge 
                    variant={
                      course.status === 'active' ? 'default' : 
                      course.status === 'draft' ? 'secondary' : 'outline'
                    }
                  >
                    {course.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <p className="text-sm text-gray-600">by You</p>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.learningUnits} units
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.enrolledStudents}
                  </div>
                </div>
                

                
                {/* Action Buttons */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => {
                        setSelectedCourse(course)
                        setShowEditModal(true)
                      }}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  {course.status === 'active' && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleStatusChange(course.id, 'draft')}
                      >
                        <Pause className="h-4 w-4 mr-1" />
                        Pause
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleStatusChange(course.id, 'archived')}
                      >
                        <Archive className="h-4 w-4 mr-1" />
                        Archive
                      </Button>
                    </div>
                  )}
                  
                  {course.status === 'draft' && (
                    <Button 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleStatusChange(course.id, 'active')}
                    >
                      <Play className="h-4 w-4 mr-1" />
                      Publish Course
                    </Button>
                  )}
                </div>
                
                <div className="text-xs text-gray-500 mt-3 pt-2 border-t">
                  Updated {formatDate(course.updatedAt)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Course Modal */}
        {showCreateModal && (
          <CourseModal
            title="Create New Course"
            onSubmit={handleCreateCourse}
            onClose={() => setShowCreateModal(false)}
          />
        )}

        {/* Edit Course Modal */}
        {showEditModal && selectedCourse && (
          <CourseModal
            title="Edit Course"
            course={selectedCourse}
            onSubmit={handleEditCourse}
            onClose={() => {
              setShowEditModal(false)
              setSelectedCourse(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

// Course Modal Component
function CourseModal({ 
  title, 
  course = null, 
  onSubmit, 
  onClose 
}: { 
  title: string
  course?: any
  onSubmit: (data: any) => void
  onClose: () => void
}) {
  const [formData, setFormData] = useState({
    title: course?.title || '',
    description: course?.description || '',
    accessType: course?.accessType || 'open',
    password: course?.password || '',
    status: course?.status || 'draft'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter course title"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter course description"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Type
              </label>
              <select 
                value={formData.accessType}
                onChange={(e) => setFormData({ ...formData, accessType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="open">Open Access</option>
                <option value="password">Password Protected</option>
                <option value="request">Request to Join</option>
              </select>
            </div>
            
            {formData.accessType === 'password' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Course Password
                </label>
                <input
                  type="text"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter course password"
                />
              </div>
            )}
            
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
                <option value="active">Active</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {course ? 'Update Course' : 'Create Course'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}