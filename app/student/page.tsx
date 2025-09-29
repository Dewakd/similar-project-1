'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Play, 
  CheckCircle, 
  TrendingUp, 
  BarChart3, 
  FileText, 
  Video, 
  Brain, 
  MessageCircle, 
  Plus,
  Eye,
  Target
} from 'lucide-react'

// Mock data based on ERD structure
const enrolledCoursesData = [
  {
    id: 'enrollment_001',
    studentId: 'student_001',
    courseId: 'course_001',
    enrolledAt: '2024-01-15T10:00:00Z',
    status: 'active',
    progress: 75,
    lastAccessedAt: '2024-01-23T14:30:00Z',
    course: {
      id: 'course_001',
      title: 'Introduction to Programming',
      description: 'Learn the fundamentals of programming with Python.',
      lecturerName: 'Dr. Sarah Johnson',
      totalUnits: 12,
      completedUnits: 9,
      estimatedDuration: 480,
      rating: 4.7,
      enrolledStudents: 89
    }
  },
  {
    id: 'enrollment_002',
    studentId: 'student_001',
    courseId: 'course_002',
    enrolledAt: '2024-01-10T09:00:00Z',
    status: 'active',
    progress: 45,
    lastAccessedAt: '2024-01-22T16:45:00Z',
    course: {
      id: 'course_002',
      title: 'Data Structures & Algorithms',
      description: 'Advanced concepts in computer science.',
      lecturerName: 'Prof. Michael Chen',
      totalUnits: 8,
      completedUnits: 4,
      estimatedDuration: 360,
      rating: 4.5,
      enrolledStudents: 67
    }
  },
  {
    id: 'enrollment_003',
    studentId: 'student_001',
    courseId: 'course_003',
    enrolledAt: '2024-01-05T11:30:00Z',
    status: 'completed',
    progress: 100,
    lastAccessedAt: '2024-01-20T13:20:00Z',
    course: {
      id: 'course_003',
      title: 'Web Development Fundamentals',
      description: 'HTML, CSS, and JavaScript basics.',
      lecturerName: 'Dr. Emily Rodriguez',
      totalUnits: 15,
      completedUnits: 15,
      estimatedDuration: 600,
      rating: 4.8,
      enrolledStudents: 91
    }
  }
]



const recentActivityData = [
  {
    id: 'activity_001',
    type: 'course_update',
    courseTitle: 'Introduction to Programming',
    description: 'New content available in Introduction to Programming',
    timestamp: '2024-01-23T14:30:00Z'
  },
  {
    id: 'activity_002',
    type: 'quiz_taken',
    courseTitle: 'Data Structures & Algorithms',
    description: 'Completed quiz: Arrays and Lists Quiz in Data Structures & Algorithms',
    timestamp: '2024-01-22T16:45:00Z',
    score: 85
  },
  {
    id: 'activity_003',
    type: 'assignment_submission',
    courseTitle: 'Introduction to Programming',
    description: 'Submitted assignment: Basic Calculator Project in Introduction to Programming',
    timestamp: '2024-01-21T11:20:00Z'
  },
  {
    id: 'activity_004',
    type: 'quiz_generated',
    courseTitle: 'Web Development Fundamentals',
    description: 'Generated AI quiz for JavaScript Functions',
    timestamp: '2024-01-20T15:30:00Z'
  },
  {
    id: 'activity_005',
    type: 'flashcard_generated',
    courseTitle: 'Data Structures & Algorithms',
    description: 'Generated AI flashcards for Binary Trees',
    timestamp: '2024-01-19T10:15:00Z'
  },
  {
    id: 'activity_006',
    type: 'lecturer_approval',
    courseTitle: 'Machine Learning Basics',
    description: 'Enrollment approved by Dr. Robert Kim for Machine Learning Basics',
    timestamp: '2024-01-18T09:45:00Z'
  },
  {
    id: 'activity_007',
    type: 'course_enrollment',
    courseTitle: 'Introduction to Programming',
    description: 'Successfully enrolled in Introduction to Programming',
    timestamp: '2024-01-15T10:00:00Z'
  }
]

const studentStats = {
  totalCourses: enrolledCoursesData.length,
  completedCourses: enrolledCoursesData.filter(e => e.status === 'completed').length,
  activeCourses: enrolledCoursesData.filter(e => e.status === 'active').length,
  activitiesThisWeek: recentActivityData.filter(activity => {
    const activityDate = new Date(activity.timestamp)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return activityDate >= weekAgo
  }).length,
  avgProgress: Math.round(enrolledCoursesData.reduce((sum, enrollment) => sum + enrollment.progress, 0) / enrolledCoursesData.length),
  totalStudyTime: Math.round(enrolledCoursesData.reduce((sum, enrollment) => sum + (enrollment.course.estimatedDuration * enrollment.progress / 100), 0) / 60)
}

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'course_update': return <BookOpen className="h-4 w-4 text-blue-600" />
      case 'assignment_submission': return <FileText className="h-4 w-4 text-purple-600" />
      case 'quiz_taken': return <Brain className="h-4 w-4 text-green-600" />
      case 'quiz_generated': return <Brain className="h-4 w-4 text-indigo-600" />
      case 'flashcard_generated': return <Target className="h-4 w-4 text-pink-600" />
      case 'lecturer_approval': return <CheckCircle className="h-4 w-4 text-emerald-600" />
      case 'course_enrollment': return <Plus className="h-4 w-4 text-orange-600" />
      default: return <CheckCircle className="h-4 w-4 text-gray-600" />
    }
  }



  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your learning progress and discover new courses</p>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'my-courses', label: 'My Courses', icon: BookOpen }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <BookOpen className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Enrolled Courses</p>
                      <p className="text-2xl font-semibold text-gray-900">{studentStats.totalCourses}</p>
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
                      <p className="text-sm font-medium text-gray-500">Completed</p>
                      <p className="text-2xl font-semibold text-gray-900">{studentStats.completedCourses}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Avg Progress</p>
                      <p className="text-2xl font-semibold text-gray-900">{studentStats.avgProgress}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <BarChart3 className="h-8 w-8 text-indigo-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Activities This Week</p>
                      <p className="text-2xl font-semibold text-gray-900">{studentStats.activitiesThisWeek}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Courses and Recent Activity Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Current Courses Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Current Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {enrolledCoursesData.filter(e => e.status === 'active').map((enrollment) => (
                      <div key={enrollment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{enrollment.course.title}</h4>
                          <p className="text-sm text-gray-600">by {enrollment.course.lecturerName}</p>
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                              <span>{enrollment.course.completedUnits}/{enrollment.course.totalUnits} units completed</span>
                              <span>{enrollment.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${enrollment.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="ml-6">
                          <Button size="sm">
                            <Play className="h-4 w-4 mr-1" />
                            Continue
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivityData.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {activity.description}
                              </p>
                              <p className="text-sm text-gray-600">
                                {formatDate(activity.timestamp)}
                              </p>
                              {activity.score && (
                                <p className="text-sm text-green-600">Score: {activity.score}%</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* My Courses Tab */}
        {activeTab === 'my-courses' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {enrolledCoursesData.map((enrollment) => (
                <Card key={enrollment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{enrollment.course.title}</CardTitle>
                        <p className="text-sm text-gray-600">by {enrollment.course.lecturerName}</p>
                      </div>
                      <Badge 
                        variant={enrollment.status === 'completed' ? 'default' : 'secondary'}
                      >
                        {enrollment.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{enrollment.course.description}</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Progress:</span>
                        <span className="font-medium">{enrollment.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${enrollment.progress}%` }}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Units:</span>
                          <span className="font-medium">{enrollment.course.completedUnits}/{enrollment.course.totalUnits}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Rating:</span>
                          <span className="font-medium">⭐ {enrollment.course.rating}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        {enrollment.status === 'active' ? (
                          <Button className="flex-1">
                            <Play className="h-4 w-4 mr-1" />
                            Continue Learning
                          </Button>
                        ) : (
                          <Button variant="outline" className="flex-1">
                            <Eye className="h-4 w-4 mr-1" />
                            Review Course
                          </Button>
                        )}
                        <Button variant="outline">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}






      </div>
    </div>
  )
}