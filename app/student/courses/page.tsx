'use client'

import React, { useState } from 'react'
import { 
  BookOpen, 
  FileText,
  MessageSquare,
  Brain,
  Download,
  Play,
  CheckCircle,
  Clock,
  Award,
  BarChart3,
  Search,
  Filter,
  Eye,
  X,
  Upload,
  Lock,
  Unlock,
  ChevronRight,
  ChevronDown,
  Calendar,
  User,
  Star
} from 'lucide-react'

// Mock data for demonstration
const enrolledCourses = [
  {
    id: 1,
    title: 'Machine Learning Basics',
    instructor: 'Dr. Sarah Wilson',
    progress: 60,
    totalUnits: 4,
    completedUnits: 2,
    currentUnit: 3,
    lastAccessed: '2024-01-15',
    nextDeadline: '2024-01-20',
    introduction: 'Welcome to Machine Learning Basics! This course will introduce you to the fundamental concepts of machine learning, including supervised and unsupervised learning algorithms. You\'ll learn how to implement various ML models and understand when to apply different techniques. By the end of this course, you\'ll have hands-on experience with real-world datasets and be able to build your own ML solutions.',
    learningUnits: [
      {
        id: 1,
        title: 'Introduction to Machine Learning',
        description: 'Foundational concepts and terminology in machine learning',
        isUnlocked: true,
        isCompleted: true,
        progress: 100,
        materials: [
          {
            id: 1,
            title: 'Introduction to ML.pdf',
            type: 'pdf',
            size: '2.4 MB',
            completed: true,
            uploadDate: '2024-01-10',
            introduction: 'This foundational document introduces you to the exciting world of machine learning.'
          },
          {
            id: 2,
            title: 'ML History and Applications.pdf',
            type: 'pdf',
            size: '1.8 MB',
            completed: true,
            uploadDate: '2024-01-10',
            introduction: 'Explore the evolution of machine learning and its real-world applications.'
          }
        ],
        assignments: [
          {
            id: 1,
            title: 'ML Concepts Essay',
            description: 'Write a 500-word essay on machine learning applications',
            dueDate: '2024-01-12',
            submitted: true,
            submittedDate: '2024-01-11',
            grade: 95,
            feedback: 'Excellent understanding of core concepts!'
          }
        ],
        quizzes: [
          {
            id: 1,
            title: 'Introduction Quiz',
            questions: 10,
            timeLimit: 15,
            completed: true,
            score: 90,
            attempts: 1,
            maxAttempts: 3
          }
        ]
      },
      {
        id: 2,
        title: 'Linear Regression',
        description: 'Understanding and implementing linear regression algorithms',
        isUnlocked: true,
        isCompleted: true,
        progress: 100,
        materials: [
          {
            id: 3,
            title: 'Linear Regression Theory.pdf',
            type: 'pdf',
            size: '3.1 MB',
            completed: true,
            uploadDate: '2024-01-12',
            introduction: 'Mathematical foundations of linear regression with detailed explanations.'
          },
          {
            id: 4,
            title: 'Implementation Guide.pdf',
            type: 'pdf',
            size: '2.5 MB',
            completed: true,
            uploadDate: '2024-01-12',
            introduction: 'Step-by-step guide to implementing linear regression from scratch.'
          }
        ],
        assignments: [
          {
            id: 2,
            title: 'Linear Regression Implementation',
            description: 'Implement linear regression using Python and NumPy',
            dueDate: '2024-01-15',
            submitted: true,
            submittedDate: '2024-01-14',
            grade: 88,
            feedback: 'Good implementation, consider optimizing the gradient descent.'
          }
        ],
        quizzes: [
          {
            id: 2,
            title: 'Linear Regression Quiz',
            questions: 15,
            timeLimit: 20,
            completed: true,
            score: 85,
            attempts: 1,
            maxAttempts: 3
          }
        ]
      },
      {
        id: 3,
        title: 'Decision Trees',
        description: 'Tree-based algorithms for classification and regression',
        isUnlocked: true,
        isCompleted: false,
        progress: 40,
        materials: [
          {
            id: 5,
            title: 'Decision Trees Theory.pdf',
            type: 'pdf',
            size: '2.8 MB',
            completed: true,
            uploadDate: '2024-01-14',
            introduction: 'Comprehensive guide to decision tree algorithms and their applications.'
          },
          {
            id: 6,
            title: 'Tree Pruning Techniques.pdf',
            type: 'pdf',
            size: '2.2 MB',
            completed: false,
            uploadDate: '2024-01-14',
            introduction: 'Advanced techniques for optimizing decision tree performance.'
          }
        ],
        assignments: [
          {
            id: 3,
            title: 'Decision Tree Project',
            description: 'Build a decision tree classifier for the Iris dataset',
            dueDate: '2024-01-18',
            submitted: false,
            submittedDate: null,
            grade: null,
            feedback: null
          }
        ],
        quizzes: [
          {
            id: 3,
            title: 'Decision Trees Quiz',
            questions: 12,
            timeLimit: 18,
            completed: false,
            score: null,
            attempts: 0,
            maxAttempts: 3
          }
        ]
      },
      {
        id: 4,
        title: 'Neural Networks',
        description: 'Introduction to artificial neural networks and deep learning',
        isUnlocked: false,
        isCompleted: false,
        progress: 0,
        materials: [
          {
            id: 7,
            title: 'Neural Networks Basics.pdf',
            type: 'pdf',
            size: '4.2 MB',
            completed: false,
            uploadDate: '2024-01-16',
            introduction: 'Comprehensive introduction to neural network architectures.'
          },
          {
            id: 8,
            title: 'Backpropagation Algorithm.pdf',
            type: 'pdf',
            size: '3.5 MB',
            completed: false,
            uploadDate: '2024-01-16',
            introduction: 'Detailed explanation of the backpropagation learning algorithm.'
          }
        ],
        assignments: [
          {
            id: 4,
            title: 'Neural Network Implementation',
            description: 'Implement a simple neural network for image classification',
            dueDate: '2024-01-22',
            submitted: false,
            submittedDate: null,
            grade: null,
            feedback: null
          }
        ],
        quizzes: [
          {
            id: 4,
            title: 'Neural Networks Quiz',
            questions: 20,
            timeLimit: 25,
            completed: false,
            score: null,
            attempts: 0,
            maxAttempts: 3
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'Web Development Fundamentals',
    instructor: 'Dr. Emily Rodriguez',
    progress: 50,
    totalUnits: 3,
    completedUnits: 1,
    currentUnit: 2,
    lastAccessed: '2024-01-13',
    nextDeadline: '2024-01-18',
    introduction: 'Dive into the exciting world of web development! This comprehensive course covers the essential technologies and frameworks needed to build modern web applications. Starting with HTML and CSS fundamentals, we\'ll progress through JavaScript, React, and best practices for responsive design. You\'ll work on practical projects that simulate real-world development scenarios.',
    learningUnits: [
      {
        id: 1,
        title: 'HTML & CSS Fundamentals',
        description: 'Building blocks of web development with HTML and CSS',
        isUnlocked: true,
        isCompleted: true,
        progress: 100,
        materials: [
          {
            id: 9,
            title: 'HTML Basics.pdf',
            type: 'pdf',
            size: '1.8 MB',
            completed: true,
            uploadDate: '2024-01-08',
            introduction: 'Start your web development journey with HTML! This material covers the fundamental building blocks of web pages.'
          },
          {
            id: 10,
            title: 'CSS Fundamentals.pdf',
            type: 'pdf',
            size: '2.5 MB',
            completed: true,
            uploadDate: '2024-01-10',
            introduction: 'Transform your HTML into beautiful, responsive designs with CSS.'
          }
        ],
        assignments: [
          {
            id: 5,
            title: 'Personal Portfolio Website',
            description: 'Create a responsive personal portfolio using HTML and CSS',
            dueDate: '2024-01-12',
            submitted: true,
            submittedDate: '2024-01-11',
            grade: 92,
            feedback: 'Great use of CSS Grid and responsive design!'
          }
        ],
        quizzes: [
          {
            id: 5,
            title: 'HTML & CSS Quiz',
            questions: 15,
            timeLimit: 20,
            completed: true,
            score: 88,
            attempts: 1,
            maxAttempts: 3
          }
        ]
      },
      {
        id: 2,
        title: 'JavaScript Programming',
        description: 'Dynamic web programming with JavaScript',
        isUnlocked: true,
        isCompleted: false,
        progress: 60,
        materials: [
          {
            id: 11,
            title: 'JavaScript Essentials.pdf',
            type: 'pdf',
            size: '3.7 MB',
            completed: true,
            uploadDate: '2024-01-12',
            introduction: 'Comprehensive guide to JavaScript fundamentals and modern ES6+ features.'
          },
          {
            id: 12,
            title: 'DOM Manipulation.pdf',
            type: 'pdf',
            size: '2.9 MB',
            completed: false,
            uploadDate: '2024-01-13',
            introduction: 'Learn to interact with web pages dynamically using the Document Object Model.'
          }
        ],
        assignments: [
          {
            id: 6,
            title: 'Interactive Calculator',
            description: 'Build a functional calculator using vanilla JavaScript',
            dueDate: '2024-01-18',
            submitted: false,
            submittedDate: null,
            grade: null,
            feedback: null
          }
        ],
        quizzes: [
          {
            id: 6,
            title: 'JavaScript Quiz',
            questions: 20,
            timeLimit: 25,
            completed: false,
            score: null,
            attempts: 0,
            maxAttempts: 3
          }
        ]
      },
      {
        id: 3,
        title: 'React Development',
        description: 'Modern frontend development with React',
        isUnlocked: false,
        isCompleted: false,
        progress: 0,
        materials: [
          {
            id: 13,
            title: 'React Introduction.pdf',
            type: 'pdf',
            size: '4.1 MB',
            completed: false,
            uploadDate: '2024-01-14',
            introduction: 'Step into the world of modern frontend development with React!'
          },
          {
            id: 14,
            title: 'Component Architecture.pdf',
            type: 'pdf',
            size: '3.3 MB',
            completed: false,
            uploadDate: '2024-01-15',
            introduction: 'Learn to design and build reusable React components.'
          }
        ],
        assignments: [
          {
            id: 7,
            title: 'Todo App with React',
            description: 'Build a complete todo application using React hooks',
            dueDate: '2024-01-25',
            submitted: false,
            submittedDate: null,
            grade: null,
            feedback: null
          }
        ],
        quizzes: [
          {
            id: 7,
            title: 'React Quiz',
            questions: 18,
            timeLimit: 22,
            completed: false,
            score: null,
            attempts: 0,
            maxAttempts: 3
          }
        ]
      }
    ]
  }
]

export default function StudentCourses() {
  const [selectedCourse, setSelectedCourse] = useState(enrolledCourses[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [showQuizModal, setShowQuizModal] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState<any>(null)
  const [expandedUnits, setExpandedUnits] = useState(new Set([1, 2])) // Units 1 and 2 expanded by default
  const [showAssignmentModal, setShowAssignmentModal] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [assignmentFile, setAssignmentFile] = useState(null)



  const toggleUnitExpansion = (unitId) => {
    const newExpanded = new Set(expandedUnits)
    if (newExpanded.has(unitId)) {
      newExpanded.delete(unitId)
    } else {
      newExpanded.add(unitId)
    }
    setExpandedUnits(newExpanded)
  }

  const handleAssignmentSubmit = (assignmentId, file) => {
    // Simulate assignment submission
    console.log('Submitting assignment:', assignmentId, file)
    setShowAssignmentModal(false)
    setSelectedAssignment(null)
    setAssignmentFile(null)
    // In a real app, this would update the assignment status in the backend
  }

  const calculateUnitProgress = (unit) => {
    const totalItems = unit.materials.length + unit.assignments.length + unit.quizzes.length
    const completedItems = 
      unit.materials.filter(m => m.completed).length +
      unit.assignments.filter(a => a.submitted).length +
      unit.quizzes.filter(q => q.completed).length
    return Math.round((completedItems / totalItems) * 100)
  }

  const isUnitCompleted = (unit) => {
    return unit.materials.every(m => m.completed) &&
           unit.assignments.every(a => a.submitted) &&
           unit.quizzes.every(q => q.completed)
  }

  const handleMaterialClick = (material: any) => {
    setSelectedMaterial(material)
    // Mark as completed if not already
    if (!material.completed) {
      // Update material status in real implementation
    }
  }

  const generateQuiz = () => {
    setShowQuizModal(true)
    // In real implementation, this would generate a quiz based on course materials
  }

  const generateFlashcards = () => {
    // In real implementation, this would generate flashcards based on course materials
    alert('Flashcards generated! (This would open a flashcard interface in a real implementation)')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
        <p className="mt-2 text-gray-600">
          Access your course materials and learning tools
        </p>
      </div>

      {/* Mobile Course Selector */}
      <div className="lg:hidden mb-6">
        <div className="bg-white shadow rounded-lg p-4">
          <label htmlFor="course-select" className="block text-sm font-medium text-gray-700 mb-2">
            Select Course
          </label>
          <select
            id="course-select"
            value={selectedCourse.id}
            onChange={(e) => setSelectedCourse(enrolledCourses.find(c => c.id === parseInt(e.target.value)) || enrolledCourses[0])}
            className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md"
          >
            {enrolledCourses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title} - {course.progress}%
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Course Sidebar - Hidden on mobile */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="bg-white shadow rounded-lg p-4 sticky top-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Enrolled Courses</h3>
            <div className="space-y-3">
              {enrolledCourses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    selectedCourse.id === course.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h4 className="font-medium text-gray-900 text-sm mb-1">
                    {course.title}
                  </h4>
                  <p className="text-xs text-gray-600 mb-2">{course.instructor}</p>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-1 lg:col-span-3">
          <div className="bg-white shadow rounded-lg">
            {/* Course Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {selectedCourse.title}
                  </h2>
                  <p className="text-sm text-gray-600">{selectedCourse.instructor}</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                  <a
                    href="/student/chatbot"
                    className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    AI Chat
                  </a>
                  <button
                    onClick={generateQuiz}
                    className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Brain className="h-4 w-4 mr-2" />
                    Generate Quiz
                  </button>
                  <button
                    onClick={generateFlashcards}
                    className="inline-flex items-center justify-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <Award className="h-4 w-4 mr-2" />
                    Flashcards
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Course Progress</span>
                  <span>{selectedCourse.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${selectedCourse.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Course Stats */}
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600">
                    {selectedCourse.completedUnits}/{selectedCourse.totalUnits}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Learning Units</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-600">
                    {(() => {
                      const allQuizzes = selectedCourse.learningUnits.flatMap(unit => unit.quizzes)
                      return allQuizzes.filter(q => q.completed).length
                    })()}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Quizzes Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-purple-600">
                    {(() => {
                      const allQuizzes = selectedCourse.learningUnits.flatMap(unit => unit.quizzes)
                      const completedQuizzes = allQuizzes.filter(q => q.completed && q.score)
                      return completedQuizzes.length > 0 
                        ? Math.round(completedQuizzes.reduce((acc, q) => acc + q.score, 0) / completedQuizzes.length)
                        : 0
                    })()}%
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Avg Quiz Score</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-orange-600">
                    <span className="hidden sm:inline">{new Date(selectedCourse.lastAccessed).toLocaleDateString()}</span>
                    <span className="sm:hidden">{new Date(selectedCourse.lastAccessed).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Last Accessed</div>
                </div>
              </div>
            </div>

            {/* Course Introduction */}
            {selectedCourse.introduction && (
              <div className="px-4 sm:px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                      Course Introduction
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Welcome
                      </span>
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{selectedCourse.introduction}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Learning Units */}
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 mb-4">
                <h3 className="text-lg font-medium text-gray-900">Learning Units</h3>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full sm:w-64 pl-9 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="Search units..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-4">
                {selectedCourse.learningUnits
                  .filter(unit => 
                    unit.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    unit.description.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((unit) => {
                    const unitProgress = calculateUnitProgress(unit)
                    const isExpanded = expandedUnits.has(unit.id)
                    
                    return (
                      <div key={unit.id} className={`border rounded-lg ${
                        unit.isUnlocked ? 'border-gray-200' : 'border-gray-100 bg-gray-50'
                      }`}>
                        {/* Unit Header */}
                        <div 
                          className={`p-4 sm:p-6 cursor-pointer hover:bg-slate-50/50 transition-all duration-200 ${
                            !unit.isUnlocked ? 'opacity-60' : ''
                          }`}
                          onClick={() => unit.isUnlocked && toggleUnitExpansion(unit.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3 sm:space-x-4 flex-1 min-w-0">
                              <div className={`p-2 sm:p-2.5 rounded-xl shadow-sm flex-shrink-0 ${
                                !unit.isUnlocked ? 'bg-slate-100 text-slate-400' :
                                unit.isCompleted ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                                'bg-blue-50 text-blue-600 border border-blue-100'
                              }`}>
                                {!unit.isUnlocked ? <Lock className="h-4 w-4 sm:h-5 sm:w-5" /> :
                                 unit.isCompleted ? <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5" /> : 
                                 <Unlock className="h-4 w-4 sm:h-5 sm:w-5" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-1 pr-2">{unit.title}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed mb-3 pr-2">{unit.description}</p>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                                  <div className="flex items-center space-x-1">
                                    <FileText className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">{unit.materials.length} Materials</span>
                                    <span className="sm:hidden">{unit.materials.length}M</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Upload className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">{unit.assignments.length} Assignments</span>
                                    <span className="sm:hidden">{unit.assignments.length}A</span>
                                  </div>
                                  <div className="flex items-center space-x-1">
                                    <Brain className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">{unit.quizzes.length} Quizzes</span>
                                    <span className="sm:hidden">{unit.quizzes.length}Q</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 ml-2 sm:ml-4 flex-shrink-0">
                              <div className="text-right">
                                <div className="text-sm font-semibold text-slate-700 mb-1">{unitProgress}%</div>
                                <div className="w-16 sm:w-24 bg-slate-200 rounded-full h-1.5">
                                  <div 
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                      unit.isCompleted ? 'bg-emerald-500' : 'bg-blue-500'
                                    }`}
                                    style={{ width: `${unitProgress}%` }}
                                  ></div>
                                </div>
                              </div>
                              {unit.isUnlocked && (
                                <div className="text-slate-400 transition-transform duration-200">
                                  {isExpanded ? <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" /> : <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Unit Content */}
                        {isExpanded && unit.isUnlocked && (
                          <div className="border-t border-slate-200 bg-white">
                            {(() => {
                              const [activeTab, setActiveTab] = React.useState('materials')
                              const tabs = [
                                { id: 'materials', label: 'Materials', count: unit.materials.length, icon: FileText },
                                { id: 'assignments', label: 'Assignments', count: unit.assignments.length, icon: Upload },
                                { id: 'quizzes', label: 'Quizzes', count: unit.quizzes.length, icon: Brain }
                              ].filter(tab => tab.count > 0)
                              
                              return (
                                <div>
                                  {/* Tab Navigation */}
                                  <div className="flex overflow-x-auto border-b border-slate-100 scrollbar-hide">
                                    {tabs.map((tab) => {
                                      const Icon = tab.icon
                                      return (
                                        <button
                                          key={tab.id}
                                          onClick={() => setActiveTab(tab.id)}
                                          className={`flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-6 py-3 sm:py-4 text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
                                            activeTab === tab.id
                                              ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50'
                                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                                          }`}
                                        >
                                          <Icon className="h-4 w-4" />
                                          <span className="hidden sm:inline">{tab.label}</span>
                                          <span className="sm:hidden">{tab.label.charAt(0)}</span>
                                          <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-xs ${
                                            activeTab === tab.id
                                              ? 'bg-blue-100 text-blue-700'
                                              : 'bg-slate-100 text-slate-600'
                                          }`}>
                                            {tab.count}
                                          </span>
                                        </button>
                                      )
                                    })}
                                  </div>
                                  
                                  {/* Tab Content */}
                                  <div className="p-4 sm:p-6">
                                    {/* Materials Tab */}
                                    {activeTab === 'materials' && unit.materials.length > 0 && (
                                      <div className="space-y-3">
                                        {unit.materials.map((material) => (
                                          <div key={material.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors space-y-3 sm:space-y-0">
                                            <div className="flex items-center space-x-3 min-w-0 flex-1">
                                              <div className={`p-2 rounded-lg flex-shrink-0 ${
                                                material.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                                              }`}>
                                                {material.completed ? <CheckCircle className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                                              </div>
                                              <div className="min-w-0 flex-1">
                                                <p className="font-medium text-slate-900 truncate">{material.title}</p>
                                                <p className="text-sm text-slate-500">{material.size} • {material.uploadDate}</p>
                                              </div>
                                            </div>
                                            <div className="flex items-center justify-end space-x-2 flex-shrink-0">
                                              <button 
                                                onClick={() => handleMaterialClick(material)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                              >
                                                <Eye className="h-4 w-4" />
                                              </button>
                                              <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                                                <Download className="h-4 w-4" />
                                              </button>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    
                                    {/* Assignments Tab */}
                                    {activeTab === 'assignments' && unit.assignments.length > 0 && (
                                      <div className="space-y-3">
                                        {unit.assignments.map((assignment) => (
                                          <div key={assignment.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors space-y-3 sm:space-y-0">
                                            <div className="flex items-center space-x-3 min-w-0 flex-1">
                                              <div className={`p-2 rounded-lg flex-shrink-0 ${
                                                assignment.submitted ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                              }`}>
                                                {assignment.submitted ? <CheckCircle className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
                                              </div>
                                              <div className="min-w-0 flex-1">
                                                <p className="font-medium text-slate-900 truncate">{assignment.title}</p>
                                                <p className="text-sm text-slate-500">
                                                  Due: {assignment.dueDate}
                                                  {assignment.submitted && (
                                                    <span className="ml-2 text-emerald-600 block sm:inline">• Submitted {assignment.submittedDate}</span>
                                                  )}
                                                  {assignment.grade && (
                                                    <span className="ml-2 text-blue-600 block sm:inline">• Grade: {assignment.grade}%</span>
                                                  )}
                                                </p>
                                              </div>
                                            </div>
                                            <button 
                                              onClick={() => {
                                                setSelectedAssignment(assignment)
                                                setShowAssignmentModal(true)
                                              }}
                                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0 w-full sm:w-auto ${
                                                assignment.submitted 
                                                  ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                                                  : 'bg-blue-600 text-white hover:bg-blue-700'
                                              }`}
                                            >
                                              {assignment.submitted ? 'View' : 'Submit'}
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                    
                                    {/* Quizzes Tab */}
                                    {activeTab === 'quizzes' && unit.quizzes.length > 0 && (
                                      <div className="space-y-3">
                                        {unit.quizzes.map((quiz) => (
                                          <div key={quiz.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors space-y-3 sm:space-y-0">
                                            <div className="flex items-center space-x-3 min-w-0 flex-1">
                                              <div className={`p-2 rounded-lg flex-shrink-0 ${
                                                quiz.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-purple-50 text-purple-600'
                                              }`}>
                                                {quiz.completed ? <CheckCircle className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                              </div>
                                              <div className="min-w-0 flex-1">
                                                <p className="font-medium text-slate-900 truncate">{quiz.title}</p>
                                                <p className="text-sm text-slate-500">
                                                  {quiz.questions} questions • {quiz.timeLimit} min
                                                  {quiz.completed && (
                                                    <span className="ml-2 text-emerald-600 block sm:inline">• Score: {quiz.score}%</span>
                                                  )}
                                                  <span className="ml-2 block sm:inline">• Attempts: {quiz.attempts}/{quiz.maxAttempts}</span>
                                                </p>
                                              </div>
                                            </div>
                                            <button 
                                              onClick={() => setShowQuizModal(true)}
                                              disabled={quiz.attempts >= quiz.maxAttempts && !quiz.completed}
                                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex-shrink-0 w-full sm:w-auto ${
                                                quiz.attempts >= quiz.maxAttempts && !quiz.completed
                                                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                                  : quiz.completed 
                                                    ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                                                    : 'bg-purple-600 text-white hover:bg-purple-700'
                                              }`}
                                            >
                                              {quiz.attempts >= quiz.maxAttempts && !quiz.completed ? 'No attempts left' :
                                               quiz.completed ? 'Retake' : 'Start Quiz'}
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )
                            })()}
                          </div>
                        )}
                      </div>
                    )
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* Assignment Modal */}
      {showAssignmentModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{selectedAssignment.title}</h3>
                <button 
                  onClick={() => {
                    setShowAssignmentModal(false)
                    setSelectedAssignment(null)
                    setAssignmentFile(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-blue-800 mb-2">
                    <Calendar className="h-5 w-5" />
                    <span className="font-medium">Due: {selectedAssignment.dueDate}</span>
                  </div>
                  <p className="text-blue-700">{selectedAssignment.description}</p>
                  {selectedAssignment.submitted && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded">
                      <div className="flex items-center space-x-2 text-green-800">
                        <CheckCircle className="h-4 w-4" />
                        <span className="font-medium">Submitted on {selectedAssignment.submittedDate}</span>
                      </div>
                      {selectedAssignment.grade && (
                        <p className="text-green-700 mt-1">Grade: {selectedAssignment.grade}%</p>
                      )}
                      {selectedAssignment.feedback && (
                        <p className="text-green-700 mt-1">Feedback: {selectedAssignment.feedback}</p>
                      )}
                    </div>
                  )}
                </div>
                
                {!selectedAssignment.submitted ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Upload your assignment
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                        <input
                          type="file"
                          onChange={(e) => setAssignmentFile(e.target.files?.[0] || null)}
                          className="hidden"
                          id="assignment-upload"
                          accept=".pdf,.doc,.docx,.txt"
                        />
                        <label htmlFor="assignment-upload" className="cursor-pointer">
                          <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">
                            {assignmentFile ? assignmentFile.name : 'Click to upload or drag and drop'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PDF, DOC, DOCX, TXT up to 10MB
                          </p>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Comments (optional)
                      </label>
                      <textarea
                        rows={4}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Add any comments about your submission..."
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Submitted File</h4>
                      <div className="flex items-center space-x-2">
                        <FileText className="h-4 w-4 text-gray-600" />
                        <span className="text-sm text-gray-700">{selectedAssignment.submittedFile}</span>
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          Download
                        </button>
                      </div>
                    </div>
                    {selectedAssignment.comments && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Your Comments</h4>
                        <p className="text-sm text-gray-700">{selectedAssignment.comments}</p>
                      </div>
                    )}
                  </div>
                )}
                
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => {
                      setShowAssignmentModal(false)
                      setSelectedAssignment(null)
                      setAssignmentFile(null)
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    {selectedAssignment.submitted ? 'Close' : 'Cancel'}
                  </button>
                  {!selectedAssignment.submitted && (
                    <button 
                      onClick={() => handleAssignmentSubmit(selectedAssignment.id)}
                      disabled={!assignmentFile}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                      Submit Assignment
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuizModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Quiz: Introduction to React</h3>
                <button 
                  onClick={() => setShowQuizModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2 text-blue-800">
                    <Clock className="h-5 w-5" />
                    <span className="font-medium">Time Limit: 30 minutes</span>
                  </div>
                  <p className="text-blue-700 mt-2">This quiz contains 10 multiple-choice questions about React fundamentals.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Question 1 of 10</h4>
                    <p className="text-gray-700 mb-4">What is the primary purpose of React hooks?</p>
                    <div className="space-y-2">
                      {['To manage state in functional components', 'To create class components', 'To handle routing', 'To style components'].map((option, index) => (
                        <label key={index} className="flex items-center space-x-2 cursor-pointer">
                          <input type="radio" name="question1" className="text-blue-600" />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <button className="px-4 py-2 text-gray-600 hover:text-gray-800">
                    Previous
                  </button>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => setShowQuizModal(false)}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Save & Exit
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Next Question
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}