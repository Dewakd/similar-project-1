'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Users, 
  UserCheck, 
  BookOpen, 
  Clock, 
  TrendingUp,
  AlertCircle,
  Eye,
  Check,
  X,
  Search,
  Filter,
  Download,
  Plus,
  Settings,
  BarChart3,
  Shield,
  Mail,
  Calendar,
  GraduationCap,
  FileText
} from 'lucide-react'

// Mock data based on ERD structure
const metrics = {
  totalUsers: 1247,
  totalLecturers: 45,
  totalStudents: 1202,
  activeCourses: 28,
  pendingLecturers: 8,
  totalLearningUnits: 156,
  totalAssignments: 89,
  totalQuizzes: 134,
  systemUptime: '99.9%'
}

// Mock lecturer applications (based on USERS table)
const pendingLecturers = [
  {
    id: 1,
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@university.edu',
    department: 'Computer Science',
    experience: '8 years',
    qualifications: 'PhD in Computer Science, MIT',
    appliedDate: '2024-01-15',
    status: 'pending'
  },
  {
    id: 2,
    name: 'Prof. Michael Chen',
    email: 'michael.chen@university.edu',
    department: 'Mathematics',
    experience: '12 years',
    qualifications: 'PhD in Applied Mathematics, Stanford',
    appliedDate: '2024-01-14',
    status: 'pending'
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@university.edu',
    department: 'Data Science',
    experience: '6 years',
    qualifications: 'PhD in Statistics, UC Berkeley',
    appliedDate: '2024-01-13',
    status: 'pending'
  }
]



// Mock course data (based on COURSES table)
const recentCourses = [
  {
    id: 1,
    title: 'Introduction to Machine Learning',
    lecturer: 'Dr. Sarah Wilson',
    students: 45,
    units: 12,
    status: 'active',
    accessType: 'open',
    createdDate: '2024-01-10'
  },
  {
    id: 2,
    title: 'Advanced Web Development',
    lecturer: 'Prof. Michael Chen',
    students: 32,
    units: 8,
    status: 'active',
    accessType: 'password',
    createdDate: '2024-01-08'
  }
]

export default function AdminDashboard() {
  const [selectedLecturer, setSelectedLecturer] = useState<any>(null)
  const [showLecturerModal, setShowLecturerModal] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const handleApproveLecturer = (lecturerId: number) => {
    console.log('Approving lecturer:', lecturerId)
    // Simulate API call
    alert('Lecturer approved successfully!')
  }

  const handleRejectLecturer = (lecturerId: number) => {
    console.log('Rejecting lecturer:', lecturerId)
    // Simulate API call
    alert('Lecturer application rejected.')
  }

  const handleViewLecturer = (lecturer: any) => {
    setSelectedLecturer(lecturer)
    setShowLecturerModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-2 text-gray-600">
              Complete platform oversight and management
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export Data
            </Button>
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: BarChart3 },
              { id: 'lecturers', name: 'Lecturer Approvals', icon: UserCheck },
              { id: 'courses', name: 'Course Management', icon: BookOpen },
              { id: 'analytics', name: 'Analytics', icon: TrendingUp }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {tab.name}
                  {tab.id === 'lecturers' && metrics.pendingLecturers > 0 && (
                    <Badge variant="warning" className="ml-2">
                      {metrics.pendingLecturers}
                    </Badge>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Users className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Total Users</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {metrics.totalUsers.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        {metrics.totalLecturers} lecturers, {metrics.totalStudents} students
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <BookOpen className="h-8 w-8 text-green-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Active Courses</p>
                      <p className="text-2xl font-bold text-gray-900">{metrics.activeCourses}</p>
                      <p className="text-sm text-green-600 flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +3 this month
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Clock className="h-8 w-8 text-orange-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Pending Lecturers</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {metrics.pendingLecturers}
                      </p>
                      <p className="text-sm text-orange-600 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Requires approval
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Shield className="h-8 w-8 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">System Health</p>
                      <p className="text-2xl font-bold text-gray-900">{metrics.systemUptime}</p>
                      <p className="text-sm text-green-600">Uptime</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Content Overview */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Learning Content
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Learning Units</span>
                      <span className="font-semibold">{metrics.totalLearningUnits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Assignments</span>
                      <span className="font-semibold">{metrics.totalAssignments}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Quizzes</span>
                      <span className="font-semibold">{metrics.totalQuizzes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span>2 courses published</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      <span>3 lecturer applications</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      <span>12 assignments submitted</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span>Platform analytics updated</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertCircle className="mr-2 h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab('lecturers')}
                    >
                      <UserCheck className="mr-2 h-4 w-4" />
                      Review Lecturer Applications
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab('enrollments')}
                    >
                      <Users className="mr-2 h-4 w-4" />
                      Process Enrollments
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start"
                      onClick={() => setActiveTab('analytics')}
                    >
                      <BarChart3 className="mr-2 h-4 w-4" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Lecturer Approvals Tab */}
        {activeTab === 'lecturers' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <UserCheck className="mr-2 h-5 w-5" />
                  Lecturer Applications
                </div>
                <Badge variant="warning">
                  {pendingLecturers.length} pending
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Applicant
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Department
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Experience
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Applied Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pendingLecturers.map((lecturer) => (
                      <tr key={lecturer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-12 w-12">
                              <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                                <span className="text-lg font-bold text-white">
                                  {lecturer.name.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {lecturer.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {lecturer.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {lecturer.department}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {lecturer.experience}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {lecturer.appliedDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Badge variant="default">
                            {lecturer.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleViewLecturer(lecturer)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            {lecturer.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="default"
                                  onClick={() => handleApproveLecturer(lecturer.id)}
                                >
                                  <Check className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="warning"
                                  onClick={() => handleRejectLecturer(lecturer.id)}
                                >
                                  <X className="h-4 w-4 mr-1" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}



        {/* Course Management Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Course Management</h2>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Course
              </Button>
            </div>
            
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {recentCourses.map((course) => (
                <Card key={course.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{course.lecturer}</p>
                      </div>
                      <Badge variant={course.status === 'active' ? 'default' : 'secondary'}>
                        {course.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="mr-2 h-4 w-4" />
                        {course.students} students enrolled
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <BookOpen className="mr-2 h-4 w-4" />
                        {course.units} learning units
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="mr-2 h-4 w-4" />
                        Created {course.createdDate}
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Badge variant={course.accessType === 'open' ? 'default' : 'secondary'}>
                          {course.accessType}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Platform Analytics</h2>
            
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>User Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <p className="text-gray-500">Chart placeholder - User growth over time</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Course Engagement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                    <p className="text-gray-500">Chart placeholder - Course completion rates</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Popular Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentCourses.slice(0, 5).map((course, index) => (
                      <div key={course.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-gray-600">{course.students} students</p>
                        </div>
                        <Badge variant="outline">#{index + 1}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>System Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Server Response Time</span>
                      <span className="font-semibold text-green-600">245ms</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Database Queries</span>
                      <span className="font-semibold">1,234/min</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Active Sessions</span>
                      <span className="font-semibold">{metrics.totalUsers}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Storage Used</span>
                      <span className="font-semibold">2.4 GB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Lecturer Detail Modal */}
        {showLecturerModal && selectedLecturer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Lecturer Application Details</h2>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowLecturerModal(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">
                        {selectedLecturer.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{selectedLecturer.name}</h3>
                      <p className="text-gray-600">{selectedLecturer.email}</p>
                      <p className="text-sm text-gray-500">{selectedLecturer.department}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Experience</h4>
                      <p className="text-gray-600">{selectedLecturer.experience} of teaching experience</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Department</h4>
                      <p className="text-gray-600">{selectedLecturer.department}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2">Qualifications</h4>
                    <p className="text-gray-600">{selectedLecturer.qualifications}</p>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4 border-t">
                    <Button 
                      variant="outline"
                      onClick={() => setShowLecturerModal(false)}
                    >
                      Close
                    </Button>
                    {selectedLecturer.status === 'pending' && (
                      <>
                        <Button 
                          variant="warning"
                          onClick={() => {
                            handleRejectLecturer(selectedLecturer.id)
                            setShowLecturerModal(false)
                          }}
                        >
                          <X className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                        <Button 
                          onClick={() => {
                            handleApproveLecturer(selectedLecturer.id)
                            setShowLecturerModal(false)
                          }}
                        >
                          <Check className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}