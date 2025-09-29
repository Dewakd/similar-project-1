'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Mail, 
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  Circle,
  AlertCircle,
  Award,
  BookOpen,
  ClipboardList,
  HelpCircle,
  Zap,
  Eye,
  MessageSquare,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Star,
  FileText,
  ArrowLeft,
  UserCheck,
  UserX,
  Send,
  Settings,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  Lightbulb,
  Brain,
  Timer,
  Percent,
  Hash,
  Calendar as CalendarIcon,
  MapPin,
  Phone,
  GraduationCap,
  Bookmark,
  Flag,
  ThumbsUp,
  ThumbsDown,
  Trash2,
  Edit,
  Plus,
  Minus
} from 'lucide-react'

interface StudentProgress {
  studentId: string
  firstName: string
  lastName: string
  email: string
  enrollmentDate: string
  lastActive: string
  overallProgress: number
  completedUnits: number
  totalUnits: number
  averageScore: number
  timeSpent: number // in minutes
  status: 'active' | 'inactive' | 'at_risk' | 'completed'
  unitProgress: {
    unitId: string
    unitTitle: string
    progress: number
    status: 'not_started' | 'in_progress' | 'completed'
    score?: number
    timeSpent: number
    lastAccessed?: string
    completedActivities: number
    totalActivities: number
  }[]
  assignments: {
    assignmentId: string
    title: string
    status: 'not_submitted' | 'submitted' | 'graded' | 'late'
    score?: number
    submittedDate?: string
    dueDate: string
  }[]
  quizzes: {
    quizId: string
    title: string
    attempts: number
    bestScore: number
    lastAttempt?: string
    status: 'not_attempted' | 'in_progress' | 'completed'
  }[]
  engagement: {
    forumPosts: number
    questionsAsked: number
    helpRequests: number
    studyStreak: number
    lastLogin: string
  }
}

interface Course {
  id: string
  title: string
  code: string
  totalStudents: number
  totalUnits: number
}

export default async function StudentProgressPage({ 
  params 
}: { 
  params: Promise<{ courseId: string }> 
}) {
  const { courseId } = await params
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('progress')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [selectedStudent, setSelectedStudent] = useState<StudentProgress | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showMessageModal, setShowMessageModal] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table')

  // Mock course data
  const course: Course = {
    id: courseId,
    title: 'Introduction to Computer Science',
    code: 'CS101',
    totalStudents: 45,
    totalUnits: 8
  }

  // Mock student progress data based on ERD structure
  const studentsProgress: StudentProgress[] = [
    {
      studentId: 'std-1',
      firstName: 'Alice',
      lastName: 'Johnson',
      email: 'alice.johnson@email.com',
      enrollmentDate: '2024-01-15',
      lastActive: '2024-01-26',
      overallProgress: 85,
      completedUnits: 7,
      totalUnits: 8,
      averageScore: 92,
      timeSpent: 1240, // minutes
      status: 'active',
      unitProgress: [
        {
          unitId: 'unit-1',
          unitTitle: 'Introduction to Programming',
          progress: 100,
          status: 'completed',
          score: 95,
          timeSpent: 180,
          lastAccessed: '2024-01-20',
          completedActivities: 5,
          totalActivities: 5
        },
        {
          unitId: 'unit-2',
          unitTitle: 'Data Types and Variables',
          progress: 100,
          status: 'completed',
          score: 88,
          timeSpent: 165,
          lastAccessed: '2024-01-22',
          completedActivities: 4,
          totalActivities: 4
        },
        {
          unitId: 'unit-8',
          unitTitle: 'Final Project',
          progress: 60,
          status: 'in_progress',
          timeSpent: 120,
          lastAccessed: '2024-01-26',
          completedActivities: 2,
          totalActivities: 4
        }
      ],
      assignments: [
        {
          assignmentId: 'assign-1',
          title: 'Basic Programming Exercise',
          status: 'graded',
          score: 95,
          submittedDate: '2024-01-18',
          dueDate: '2024-01-20'
        },
        {
          assignmentId: 'assign-2',
          title: 'Data Structure Implementation',
          status: 'graded',
          score: 88,
          submittedDate: '2024-01-25',
          dueDate: '2024-01-27'
        }
      ],
      quizzes: [
        {
          quizId: 'quiz-1',
          title: 'Programming Concepts Quiz',
          attempts: 2,
          bestScore: 92,
          lastAttempt: '2024-01-21',
          status: 'completed'
        }
      ],
      engagement: {
        forumPosts: 12,
        questionsAsked: 5,
        helpRequests: 2,
        studyStreak: 7,
        lastLogin: '2024-01-26'
      }
    },
    {
      studentId: 'std-2',
      firstName: 'Bob',
      lastName: 'Smith',
      email: 'bob.smith@email.com',
      enrollmentDate: '2024-01-16',
      lastActive: '2024-01-25',
      overallProgress: 45,
      completedUnits: 3,
      totalUnits: 8,
      averageScore: 76,
      timeSpent: 680,
      status: 'at_risk',
      unitProgress: [
        {
          unitId: 'unit-1',
          unitTitle: 'Introduction to Programming',
          progress: 100,
          status: 'completed',
          score: 78,
          timeSpent: 220,
          lastAccessed: '2024-01-19',
          completedActivities: 5,
          totalActivities: 5
        },
        {
          unitId: 'unit-2',
          unitTitle: 'Data Types and Variables',
          progress: 80,
          status: 'in_progress',
          timeSpent: 140,
          lastAccessed: '2024-01-25',
          completedActivities: 3,
          totalActivities: 4
        }
      ],
      assignments: [
        {
          assignmentId: 'assign-1',
          title: 'Basic Programming Exercise',
          status: 'graded',
          score: 76,
          submittedDate: '2024-01-20',
          dueDate: '2024-01-20'
        },
        {
          assignmentId: 'assign-2',
          title: 'Data Structure Implementation',
          status: 'late',
          dueDate: '2024-01-27'
        }
      ],
      quizzes: [
        {
          quizId: 'quiz-1',
          title: 'Programming Concepts Quiz',
          attempts: 3,
          bestScore: 74,
          lastAttempt: '2024-01-24',
          status: 'completed'
        }
      ],
      engagement: {
        forumPosts: 3,
        questionsAsked: 8,
        helpRequests: 5,
        studyStreak: 2,
        lastLogin: '2024-01-25'
      }
    },
    {
      studentId: 'std-3',
      firstName: 'Carol',
      lastName: 'Davis',
      email: 'carol.davis@email.com',
      enrollmentDate: '2024-01-14',
      lastActive: '2024-01-23',
      overallProgress: 25,
      completedUnits: 1,
      totalUnits: 8,
      averageScore: 65,
      timeSpent: 320,
      status: 'inactive',
      unitProgress: [
        {
          unitId: 'unit-1',
          unitTitle: 'Introduction to Programming',
          progress: 100,
          status: 'completed',
          score: 65,
          timeSpent: 280,
          lastAccessed: '2024-01-18',
          completedActivities: 5,
          totalActivities: 5
        },
        {
          unitId: 'unit-2',
          unitTitle: 'Data Types and Variables',
          progress: 20,
          status: 'in_progress',
          timeSpent: 40,
          lastAccessed: '2024-01-23',
          completedActivities: 1,
          totalActivities: 4
        }
      ],
      assignments: [
        {
          assignmentId: 'assign-1',
          title: 'Basic Programming Exercise',
          status: 'graded',
          score: 65,
          submittedDate: '2024-01-19',
          dueDate: '2024-01-20'
        },
        {
          assignmentId: 'assign-2',
          title: 'Data Structure Implementation',
          status: 'not_submitted',
          dueDate: '2024-01-27'
        }
      ],
      quizzes: [
        {
          quizId: 'quiz-1',
          title: 'Programming Concepts Quiz',
          attempts: 1,
          bestScore: 58,
          lastAttempt: '2024-01-20',
          status: 'completed'
        }
      ],
      engagement: {
        forumPosts: 1,
        questionsAsked: 2,
        helpRequests: 1,
        studyStreak: 0,
        lastLogin: '2024-01-23'
      }
    }
  ]

  const filteredStudents = studentsProgress.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter
    
    return matchesSearch && matchesStatus
  }).sort((a, b) => {
    let aValue, bValue
    
    switch (sortBy) {
      case 'name':
        aValue = `${a.firstName} ${a.lastName}`
        bValue = `${b.firstName} ${b.lastName}`
        break
      case 'progress':
        aValue = a.overallProgress
        bValue = b.overallProgress
        break
      case 'score':
        aValue = a.averageScore
        bValue = b.averageScore
        break
      case 'lastActive':
        aValue = new Date(a.lastActive).getTime()
        bValue = new Date(b.lastActive).getTime()
        break
      default:
        aValue = a.overallProgress
        bValue = b.overallProgress
    }
    
    if (typeof aValue === 'string') {
      return sortOrder === 'asc' ? aValue.localeCompare(bValue as string) : (bValue as string).localeCompare(aValue)
    }
    
    return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number)
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'at_risk': return 'text-yellow-600 bg-yellow-100'
      case 'inactive': return 'text-red-600 bg-red-100'
      case 'completed': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600'
    if (progress >= 60) return 'text-yellow-600'
    if (progress >= 40) return 'text-orange-600'
    return 'text-red-600'
  }

  const courseStats = {
    totalStudents: studentsProgress.length,
    activeStudents: studentsProgress.filter(s => s.status === 'active').length,
    atRiskStudents: studentsProgress.filter(s => s.status === 'at_risk').length,
    averageProgress: Math.round(studentsProgress.reduce((sum, s) => sum + s.overallProgress, 0) / studentsProgress.length),
    averageScore: Math.round(studentsProgress.reduce((sum, s) => sum + s.averageScore, 0) / studentsProgress.length)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Course
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
                <p className="text-gray-600 mt-1">{course.code} • Student Progress Tracking</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export Data
              </Button>
              <Button variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                Message All
              </Button>
              <Button>
                <BarChart3 className="mr-2 h-4 w-4" />
                Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Course Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900">{courseStats.totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <UserCheck className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-gray-900">{courseStats.activeStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">At Risk</p>
                  <p className="text-2xl font-bold text-gray-900">{courseStats.atRiskStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Target className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Progress</p>
                  <p className="text-2xl font-bold text-gray-900">{courseStats.averageProgress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Score</p>
                  <p className="text-2xl font-bold text-gray-900">{courseStats.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="at_risk">At Risk</option>
                  <option value="inactive">Inactive</option>
                  <option value="completed">Completed</option>
                </select>
                
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="progress">Sort by Progress</option>
                  <option value="name">Sort by Name</option>
                  <option value="score">Sort by Score</option>
                  <option value="lastActive">Sort by Last Active</option>
                </select>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  {sortOrder === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button 
                  variant={viewMode === 'table' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setViewMode('table')}
                >
                  Table
                </Button>
                <Button 
                  variant={viewMode === 'grid' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students List */}
        {viewMode === 'table' ? (
          <Card>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Progress
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Avg Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Active
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time Spent
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredStudents.map((student) => (
                      <tr key={student.studentId} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-sm font-medium text-blue-600">
                                  {student.firstName[0]}{student.lastName[0]}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {student.firstName} {student.lastName}
                              </div>
                              <div className="text-sm text-gray-500">{student.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-1">
                              <div className="flex justify-between text-sm mb-1">
                                <span className={`font-medium ${getProgressColor(student.overallProgress)}`}>
                                  {student.overallProgress}%
                                </span>
                                <span className="text-gray-500">
                                  {student.completedUnits}/{student.totalUnits} units
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    student.overallProgress >= 80 ? 'bg-green-600' :
                                    student.overallProgress >= 60 ? 'bg-yellow-600' :
                                    student.overallProgress >= 40 ? 'bg-orange-600' : 'bg-red-600'
                                  }`}
                                  style={{ width: `${student.overallProgress}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{student.averageScore}%</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge className={getStatusColor(student.status)}>
                            {student.status.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(student.lastActive).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {Math.floor(student.timeSpent / 60)}h {student.timeSpent % 60}m
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedStudent(student)
                                setShowDetailModal(true)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedStudent(student)
                                setShowMessageModal(true)
                              }}
                            >
                              <Mail className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <Card key={student.studentId} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-lg font-medium text-blue-600">
                          {student.firstName[0]}{student.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {student.firstName} {student.lastName}
                        </h3>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(student.status)}>
                      {student.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Overall Progress</span>
                        <span className={`font-medium ${getProgressColor(student.overallProgress)}`}>
                          {student.overallProgress}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            student.overallProgress >= 80 ? 'bg-green-600' :
                            student.overallProgress >= 60 ? 'bg-yellow-600' :
                            student.overallProgress >= 40 ? 'bg-orange-600' : 'bg-red-600'
                          }`}
                          style={{ width: `${student.overallProgress}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Avg Score:</span>
                        <span className="ml-1 font-medium">{student.averageScore}%</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Units:</span>
                        <span className="ml-1 font-medium">{student.completedUnits}/{student.totalUnits}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Time Spent:</span>
                        <span className="ml-1 font-medium">{Math.floor(student.timeSpent / 60)}h</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Last Active:</span>
                        <span className="ml-1 font-medium">{new Date(student.lastActive).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 pt-4 border-t">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => {
                          setSelectedStudent(student)
                          setShowDetailModal(true)
                        }}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => {
                          setSelectedStudent(student)
                          setShowMessageModal(true)
                        }}
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredStudents.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Users className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No students found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters.' 
                  : 'No students are enrolled in this course yet.'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Student Detail Modal */}
      {showDetailModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedStudent.firstName} {selectedStudent.lastName} - Detailed Progress
                </h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowDetailModal(false)}
                >
                  ×
                </Button>
              </div>
              
              {/* Student Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Progress</p>
                      <p className="text-xl font-bold text-gray-900">{selectedStudent.overallProgress}%</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Avg Score</p>
                      <p className="text-xl font-bold text-gray-900">{selectedStudent.averageScore}%</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Time Spent</p>
                      <p className="text-xl font-bold text-gray-900">{Math.floor(selectedStudent.timeSpent / 60)}h</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Streak</p>
                      <p className="text-xl font-bold text-gray-900">{selectedStudent.engagement.studyStreak} days</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Unit Progress */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Unit Progress</h3>
                <div className="space-y-3">
                  {selectedStudent.unitProgress.map((unit) => (
                    <div key={unit.unitId} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-gray-900">{unit.unitTitle}</h4>
                        <Badge 
                          variant={unit.status === 'completed' ? 'success' : 
                                 unit.status === 'in_progress' ? 'secondary' : 'outline'}
                        >
                          {unit.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Progress:</span>
                          <span className="ml-1 font-medium">{unit.progress}%</span>
                        </div>
                        {unit.score && (
                          <div>
                            <span className="text-gray-600">Score:</span>
                            <span className="ml-1 font-medium">{unit.score}%</span>
                          </div>
                        )}
                        <div>
                          <span className="text-gray-600">Time:</span>
                          <span className="ml-1 font-medium">{Math.floor(unit.timeSpent / 60)}h {unit.timeSpent % 60}m</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Activities:</span>
                          <span className="ml-1 font-medium">{unit.completedActivities}/{unit.totalActivities}</span>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              unit.progress >= 80 ? 'bg-green-600' :
                              unit.progress >= 60 ? 'bg-yellow-600' :
                              unit.progress >= 40 ? 'bg-orange-600' : 'bg-red-600'
                            }`}
                            style={{ width: `${unit.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Assignments and Quizzes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Assignments</h3>
                  <div className="space-y-3">
                    {selectedStudent.assignments.map((assignment) => (
                      <div key={assignment.assignmentId} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium text-gray-900">{assignment.title}</h4>
                          <Badge 
                            variant={assignment.status === 'graded' ? 'success' : 
                                   assignment.status === 'submitted' ? 'secondary' : 
                                   assignment.status === 'late' ? 'destructive' : 'outline'}
                          >
                            {assignment.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-gray-600 space-y-1">
                          {assignment.score && (
                            <div>Score: <span className="font-medium">{assignment.score}%</span></div>
                          )}
                          <div>Due: <span className="font-medium">{new Date(assignment.dueDate).toLocaleDateString()}</span></div>
                          {assignment.submittedDate && (
                            <div>Submitted: <span className="font-medium">{new Date(assignment.submittedDate).toLocaleDateString()}</span></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quizzes</h3>
                  <div className="space-y-3">
                    {selectedStudent.quizzes.map((quiz) => (
                      <div key={quiz.quizId} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium text-gray-900">{quiz.title}</h4>
                          <Badge 
                            variant={quiz.status === 'completed' ? 'success' : 
                                   quiz.status === 'in_progress' ? 'secondary' : 'outline'}
                          >
                            {quiz.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>Best Score: <span className="font-medium">{quiz.bestScore}%</span></div>
                          <div>Attempts: <span className="font-medium">{quiz.attempts}</span></div>
                          {quiz.lastAttempt && (
                            <div>Last Attempt: <span className="font-medium">{new Date(quiz.lastAttempt).toLocaleDateString()}</span></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Message {selectedStudent.firstName} {selectedStudent.lastName}
                </h2>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowMessageModal(false)}
                >
                  ×
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <Input type="text" placeholder="Enter message subject" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={6}
                    placeholder="Type your message here..."
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <Button 
                    variant="outline"
                    onClick={() => setShowMessageModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}