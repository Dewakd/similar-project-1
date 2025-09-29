'use client'

import { useState } from 'react'
import { 
  Users, 
  Search, 
  Filter,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  MessageSquare,
  BarChart3,
  Calendar,
  Mail
} from 'lucide-react'

// Mock data for demonstration
const students = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@email.com',
    course: 'Machine Learning Basics',
    enrolledDate: '2024-01-05',
    progress: 85,
    lastActive: '2024-01-15',
    status: 'active',
    quizScores: [92, 88, 95, 87],
    avgQuizScore: 90.5,
    materialsAccessed: 8,
    totalMaterials: 8,
    chatbotInteractions: 45,
    frequentTopics: ['Linear Regression', 'Data Preprocessing', 'Model Evaluation']
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob.smith@email.com',
    course: 'Machine Learning Basics',
    enrolledDate: '2024-01-06',
    progress: 72,
    lastActive: '2024-01-14',
    status: 'active',
    quizScores: [78, 82, 75, 80],
    avgQuizScore: 78.8,
    materialsAccessed: 6,
    totalMaterials: 8,
    chatbotInteractions: 32,
    frequentTopics: ['Decision Trees', 'Linear Regression', 'Feature Selection']
  },
  {
    id: 3,
    name: 'Carol Davis',
    email: 'carol.davis@email.com',
    course: 'Introduction to React',
    enrolledDate: '2024-01-03',
    progress: 91,
    lastActive: '2024-01-15',
    status: 'active',
    quizScores: [95, 92, 98, 94],
    avgQuizScore: 94.8,
    materialsAccessed: 12,
    totalMaterials: 12,
    chatbotInteractions: 67,
    frequentTopics: ['Hooks', 'State Management', 'Component Lifecycle']
  },
  {
    id: 4,
    name: 'David Wilson',
    email: 'david.wilson@email.com',
    course: 'Introduction to React',
    enrolledDate: '2024-01-04',
    progress: 45,
    lastActive: '2024-01-13',
    status: 'behind',
    quizScores: [65, 70, 58, 72],
    avgQuizScore: 66.3,
    materialsAccessed: 5,
    totalMaterials: 12,
    chatbotInteractions: 18,
    frequentTopics: ['JSX', 'Components', 'Props']
  },
  {
    id: 5,
    name: 'Emma Brown',
    email: 'emma.brown@email.com',
    course: 'Machine Learning Basics',
    enrolledDate: '2024-01-07',
    progress: 63,
    lastActive: '2024-01-12',
    status: 'at_risk',
    quizScores: [72, 68, 75, 65],
    avgQuizScore: 70.0,
    materialsAccessed: 5,
    totalMaterials: 8,
    chatbotInteractions: 22,
    frequentTopics: ['Basic Statistics', 'Data Types', 'Python Basics']
  }
]

const courses = ['All Courses', 'Machine Learning Basics', 'Introduction to React']
const statusFilters = ['All Status', 'active', 'behind', 'at_risk']

export default function LecturerStudents() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('All Courses')
  const [selectedStatus, setSelectedStatus] = useState('All Status')
  const [selectedStudent, setSelectedStudent] = useState<typeof students[0] | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = selectedCourse === 'All Courses' || student.course === selectedCourse
    const matchesStatus = selectedStatus === 'All Status' || student.status === selectedStatus
    
    return matchesSearch && matchesCourse && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'behind': return 'bg-yellow-100 text-yellow-800'
      case 'at_risk': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500'
    if (progress >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const openStudentDetail = (student: typeof students[0]) => {
    setSelectedStudent(student)
    setShowDetailModal(true)
  }

  const totalStudents = filteredStudents.length
  const activeStudents = filteredStudents.filter(s => s.status === 'active').length
  const avgProgress = Math.round(filteredStudents.reduce((acc, s) => acc + s.progress, 0) / totalStudents) || 0
  const atRiskStudents = filteredStudents.filter(s => s.status === 'at_risk' || s.status === 'behind').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Students</h1>
        <p className="mt-2 text-gray-600">
          Monitor student progress and performance across your courses
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Students
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {totalStudents}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Active Students
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {activeStudents}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Avg. Progress
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {avgProgress}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <AlertTriangle className="h-6 w-6 text-red-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    At Risk
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {atRiskStudents}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            {courses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            {statusFilters.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Students Overview</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Course
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quiz Avg
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Active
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
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {student.course}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${getProgressColor(student.progress)}`}
                          style={{ width: `${student.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {student.avgQuizScore.toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(student.lastActive).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(student.status)}`}>
                      {student.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => openStudentDetail(student)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <BarChart3 className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-900">
                      <Mail className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Detail Modal */}
      {showDetailModal && selectedStudent && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-4/5 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-medium text-gray-900">
                {selectedStudent.name} - Detailed Analytics
              </h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Progress Overview */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Progress Overview</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Overall Progress:</span>
                    <span className="text-sm font-medium">{selectedStudent.progress}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Materials Accessed:</span>
                    <span className="text-sm font-medium">
                      {selectedStudent.materialsAccessed}/{selectedStudent.totalMaterials}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Chatbot Interactions:</span>
                    <span className="text-sm font-medium">{selectedStudent.chatbotInteractions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Enrolled Since:</span>
                    <span className="text-sm font-medium">
                      {new Date(selectedStudent.enrolledDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Quiz Performance */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Quiz Performance</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Average Score:</span>
                    <span className="text-sm font-medium">{selectedStudent.avgQuizScore.toFixed(1)}%</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600 block mb-2">Recent Scores:</span>
                    <div className="flex space-x-2">
                      {selectedStudent.quizScores.map((score, index) => (
                        <div key={index} className="bg-white px-2 py-1 rounded text-sm">
                          {score}%
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Frequent Topics */}
              <div className="bg-gray-50 p-4 rounded-lg lg:col-span-2">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Frequently Asked Topics</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStudent.frequentTopics.map((topic, index) => (
                    <span key={index} className="inline-flex px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowDetailModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}