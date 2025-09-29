'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  FileText, 
  BarChart3, 
  Plus, 
  Eye, 
  Edit, 
  Settings,
  Calendar,
  Clock,
  TrendingUp,
  Award,
  MessageSquare,
  Users,
  BookOpen
} from 'lucide-react'

// Mock data based on ERD structure
const lecturerData = {
  id: 'lec_001',
  name: 'Dr. Sarah Johnson',
  email: 'sarah.johnson@university.edu',
  department: 'Computer Science',
  joinedDate: '2023-01-15'
}

const dashboardMetrics = {
  totalCourses: 5,
  totalStudents: 247,
  totalLearningUnits: 32,
  avgCompletionRate: 78,
  pendingSubmissions: 15,
  totalAssignments: 28,
  totalQuizzes: 45,
  totalFlashcardSets: 12
}

const recentCourses = [
  {
    id: 'course_001',
    title: 'Introduction to Programming',
    description: 'Learn the fundamentals of programming with Python',
    accessType: 'open',
    enrolledStudents: 89,
    learningUnits: 12,
    status: 'active',
    createdAt: '2024-01-15',
    lastUpdated: '2024-01-20',
    completionRate: 85,
    avgRating: 4.7
  },
  {
    id: 'course_002', 
    title: 'Data Structures & Algorithms',
    description: 'Advanced concepts in computer science',
    accessType: 'password',
    enrolledStudents: 67,
    learningUnits: 8,
    status: 'active',
    createdAt: '2024-01-10',
    lastUpdated: '2024-01-18',
    completionRate: 72,
    avgRating: 4.5
  },
  {
    id: 'course_003',
    title: 'Web Development Fundamentals',
    description: 'HTML, CSS, and JavaScript basics',
    accessType: 'request',
    enrolledStudents: 91,
    learningUnits: 15,
    status: 'active',
    createdAt: '2024-01-05',
    lastUpdated: '2024-01-19',
    completionRate: 79,
    avgRating: 4.8
  }
]

const recentActivity = [
  {
    id: 'activity_001',
    type: 'submission',
    studentName: 'John Smith',
    courseName: 'Introduction to Programming',
    unitTitle: 'Variables and Data Types',
    assignmentTitle: 'Basic Calculator',
    submittedAt: '2024-01-20 14:30',
    status: 'pending'
  },
  {
    id: 'activity_002',
    type: 'enrollment',
    studentName: 'Emily Davis',
    courseName: 'Web Development Fundamentals',
    enrolledAt: '2024-01-20 10:15',
    status: 'approved'
  },
  {
    id: 'activity_003',
    type: 'completion',
    studentName: 'Michael Brown',
    courseName: 'Data Structures & Algorithms',
    unitTitle: 'Binary Trees',
    completedAt: '2024-01-19 16:45',
    status: 'completed'
  }
]

const pendingSubmissions = [
  {
    id: 'sub_001',
    studentId: 'stu_001',
    studentName: 'Alice Johnson',
    courseId: 'course_001',
    courseName: 'Introduction to Programming',
    unitId: 'unit_001',
    unitTitle: 'Variables and Data Types',
    assignmentId: 'assign_001',
    assignmentTitle: 'Basic Calculator',
    submittedAt: '2024-01-20 14:30',
    fileUrl: '/uploads/assignments/basic_calculator_alice.py',
    status: 'pending'
  },
  {
    id: 'sub_002',
    studentId: 'stu_002',
    studentName: 'Bob Wilson',
    courseId: 'course_002',
    courseName: 'Data Structures & Algorithms',
    unitId: 'unit_005',
    unitTitle: 'Sorting Algorithms',
    assignmentId: 'assign_005',
    assignmentTitle: 'Implement QuickSort',
    submittedAt: '2024-01-20 11:15',
    fileUrl: '/uploads/assignments/quicksort_bob.cpp',
    status: 'pending'
  }
]

export default function LecturerDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [showCreateCourse, setShowCreateCourse] = useState(false)

  const handleGradSubmission = (submissionId: string, grade: number, feedback: string) => {
    console.log('Grading submission:', submissionId, grade, feedback)
    // TODO: Implement grading logic
  }

  const handleViewSubmission = (submission: any) => {
    console.log('Viewing submission:', submission)
    // TODO: Implement submission viewing
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Lecturer Dashboard</h1>
              <p className="text-gray-600 mt-1">Welcome back, {lecturerData.name}</p>
            </div>
            <Button onClick={() => setShowCreateCourse(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create Course
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'submissions', label: 'Submissions', icon: FileText }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardContent>
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <BookOpen className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Total Courses</p>
                      <p className="text-2xl font-semibold text-gray-900">{dashboardMetrics.totalCourses}</p>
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
                      <p className="text-2xl font-semibold text-gray-900">{dashboardMetrics.totalStudents}</p>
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
                      <p className="text-2xl font-semibold text-gray-900">{dashboardMetrics.totalLearningUnits}</p>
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
                      <p className="text-sm font-medium text-gray-500">Avg Completion</p>
                      <p className="text-2xl font-semibold text-gray-900">{dashboardMetrics.avgCompletionRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="mr-2 h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          {activity.type === 'submission' && (
                            <div className="h-8 w-8 bg-yellow-100 rounded-full flex items-center justify-center">
                              <FileText className="h-4 w-4 text-yellow-600" />
                            </div>
                          )}
                          {activity.type === 'enrollment' && (
                            <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                              <Users className="h-4 w-4 text-green-600" />
                            </div>
                          )}
                          {activity.type === 'completion' && (
                            <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Award className="h-4 w-4 text-blue-600" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.studentName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {activity.type === 'submission' && `Submitted ${activity.assignmentTitle}`}
                            {activity.type === 'enrollment' && `Enrolled in ${activity.courseName}`}
                            {activity.type === 'completion' && `Completed ${activity.unitTitle}`}
                          </p>
                          <p className="text-xs text-gray-400">
                            {activity.type === 'submission' && activity.submittedAt}
                            {activity.type === 'enrollment' && activity.enrolledAt}
                            {activity.type === 'completion' && activity.completedAt}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="mr-2 h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <Plus className="mr-2 h-4 w-4" />
                      Create New Course
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <FileText className="mr-2 h-4 w-4" />
                      Add Learning Unit
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Users className="mr-2 h-4 w-4" />
                      View Student Progress
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Grade Submissions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}



        {/* Submissions Tab */}
        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Pending Submissions</h2>
              <Badge variant="warning">
                {pendingSubmissions.length} pending
              </Badge>
            </div>
            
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
                          Course & Assignment
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Submitted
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
                      {pendingSubmissions.map((submission) => (
                        <tr key={submission.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                  <span className="text-sm font-medium text-gray-700">
                                    {submission.studentName.charAt(0)}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {submission.studentName}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{submission.courseName}</div>
                            <div className="text-sm text-gray-500">{submission.unitTitle}</div>
                            <div className="text-xs text-gray-400">{submission.assignmentTitle}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {submission.submittedAt}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <Badge variant="secondary">
                              {submission.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleViewSubmission(submission)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                variant="default"
                                onClick={() => handleGradSubmission(submission.id, 0, '')}
                              >
                                Grade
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
          </div>
        )}



        {/* Create Course Modal */}
        {showCreateCourse && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Create New Course</h2>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCreateCourse(false)}
                  >
                    ✕
                  </Button>
                </div>
                
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Course Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter course title"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter course description"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Access Type
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="open">Open Access</option>
                      <option value="password">Password Protected</option>
                      <option value="request">Request to Join</option>
                    </select>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4 border-t">
                    <Button 
                      type="button"
                      variant="outline"
                      onClick={() => setShowCreateCourse(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit">
                      Create Course
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}