'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus,
  BookOpen,
  Users,
  Clock,
  Star,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  User,
  Settings,
  Lock,
  Unlock,
  MessageSquare,
  Send,
  X,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  BarChart3,
  PieChart,
  Calendar,
  Globe,
  Info,
  Award,
  Target,
  Zap,
  Activity,
  GraduationCap,
  PlayCircle,
  PauseCircle,
  StopCircle,
  Archive,
  Copy,
  Share2,
  Flag,
  Ban,
  Loader2,
  Grid3X3,
  List,
  SortAsc,
  SortDesc,
  Calendar as CalendarIcon,
  DollarSign,
  Percent,
  Hash,
  Type,
  Image,
  Video,
  FileIcon,
  Link,
  Bookmark
} from 'lucide-react'

// Mock data based on ERD structure
interface Course {
  id: string
  title: string
  code: string
  description: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  status: 'draft' | 'published' | 'suspended' | 'archived'
  accessType: 'free' | 'premium' | 'subscription'
  duration: number
  price?: number
  estimatedHours: number
  language: string
  learningObjectives: string[]
  prerequisites: string[]
  tags: string[]
  instructor: {
    id: string
    name: string
    email: string
  }
  enrollmentCount: number
  completionRate: number
  rating: number
  reviewCount: number
  isApproved: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
  analytics: {
    totalRevenue?: number
    engagementRate: number
    averageTimeSpent: number
  }
  flags?: {
    id: string
    type: string
    description: string
    severity: 'low' | 'medium' | 'high'
    reportedAt: string
  }[]
}

interface AdminStats {
  totalCourses: number
  publishedCourses: number
  totalEnrollments: number
  totalRevenue: number
}

// Mock data
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    code: 'WEB-101',
    description: 'Learn full-stack web development from scratch with HTML, CSS, JavaScript, React, Node.js, and more.',
    category: 'Web Development',
    difficulty: 'beginner',
    status: 'published',
    accessType: 'premium',
    price: 199,
    estimatedHours: 40,
    duration: 40,
    language: 'English',
    learningObjectives: [
      'Build responsive websites with HTML and CSS',
      'Create interactive web applications with JavaScript',
      'Develop full-stack applications with React and Node.js',
      'Deploy applications to production'
    ],
    prerequisites: [
      'Basic computer skills',
      'No programming experience required'
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    instructor: {
      id: 'inst1',
      name: 'John Smith',
      email: 'john.smith@example.com'
    },
    enrollmentCount: 1250,
    completionRate: 78.5,
    rating: 4.8,
    reviewCount: 324,
    isApproved: true,
    publishedAt: '2024-01-15T00:00:00Z',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
    analytics: {
      totalRevenue: 248750,
      engagementRate: 85.2,
      averageTimeSpent: 32.5
    }
  },
  {
    id: '2',
    title: 'Data Science with Python',
    code: 'DS-201',
    description: 'Master data science fundamentals using Python, pandas, numpy, and machine learning libraries.',
    category: 'Data Science',
    difficulty: 'intermediate',
    status: 'published',
    accessType: 'premium',
    price: 299,
    estimatedHours: 60,
    duration: 60,
    language: 'English',
    learningObjectives: [
      'Analyze data using Python and pandas',
      'Create visualizations with matplotlib and seaborn',
      'Build machine learning models',
      'Work with real-world datasets'
    ],
    prerequisites: [
      'Basic Python knowledge',
      'High school mathematics'
    ],
    tags: ['Python', 'Data Science', 'Machine Learning', 'Pandas'],
    instructor: {
      id: 'inst2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com'
    },
    enrollmentCount: 890,
    completionRate: 72.3,
    rating: 4.6,
    reviewCount: 187,
    isApproved: true,
    publishedAt: '2024-02-01T00:00:00Z',
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-02-05T00:00:00Z',
    analytics: {
      totalRevenue: 266110,
      engagementRate: 79.8,
      averageTimeSpent: 45.2
    }
  }
]

const mockStats: AdminStats = {
  totalCourses: 5,
  publishedCourses: 3,
  totalEnrollments: 3319,
  totalRevenue: 628404
}

const AdminCoursesPage = () => {
  const [courses, setCourses] = useState<Course[]>(mockCourses)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [showActionModal, setShowActionModal] = useState(false)
  const [actionType, setActionType] = useState<'approve' | 'suspend' | 'archive' | 'delete' | null>(null)
  const [actionReason, setActionReason] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [accessTypeFilter, setAccessTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState<keyof Course>('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let filtered = courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.code.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter
      const matchesStatus = statusFilter === 'all' || course.status === statusFilter
      const matchesDifficulty = difficultyFilter === 'all' || course.difficulty === difficultyFilter
      const matchesAccessType = accessTypeFilter === 'all' || course.accessType === accessTypeFilter
      
      return matchesSearch && matchesCategory && matchesStatus && matchesDifficulty && matchesAccessType
    })

    // Sort courses
    filtered.sort((a, b) => {
      let aValue = a[sortBy]
      let bValue = b[sortBy]
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = (bValue as string).toLowerCase()
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return filtered
  }, [courses, searchTerm, categoryFilter, statusFilter, difficultyFilter, accessTypeFilter, sortBy, sortOrder])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>
            <p className="text-gray-600 mt-1">Manage and oversee all courses on the platform</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Import
            </Button>
            <Button 
              onClick={() => window.location.reload()} 
              variant="outline" 
              className="flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{mockStats.totalCourses.toLocaleString()}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% from last month
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Published Courses</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.publishedCourses.toLocaleString()}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12% from last month
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
             </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Enrollments</p>
                  <p className="text-2xl font-bold text-gray-900">{mockStats.totalEnrollments.toLocaleString()}</p>
                  <p className="text-xs text-blue-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +15% from last month
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
             </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">${mockStats.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    +22% from last month
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
             </CardContent>
          </Card>
        </div>

        {/* Course List */}
        <Card>
          <CardHeader>
            <CardTitle>All Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search and Filters */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search courses, instructors, or codes..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Categories</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Design">Design</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="suspended">Suspended</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              {/* Course Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Course</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Instructor</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Enrollments</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Rating</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCourses.map((course) => (
                      <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div>
                            <div className="font-medium text-gray-900">{course.title}</div>
                            <div className="text-sm text-gray-500">{course.code}</div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-900">{course.instructor.name}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-900">{course.category}</div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge className={`${
                            course.status === 'published' ? 'bg-green-100 text-green-800' :
                            course.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                            course.status === 'suspended' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-900">{course.enrollmentCount.toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-900">{course.rating}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedCourse(course)
                                setShowCourseModal(true)
                              }}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            {!course.isApproved && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-green-600 border-green-600 hover:bg-green-50"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-600 border-red-600 hover:bg-red-50"
                            >
                              <Ban className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AdminCoursesPage