'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Play, 
  CheckCircle, 
  Lock, 
  Unlock, 
  ArrowLeft, 
  ArrowRight, 
  Download, 
  FileText, 
  Video, 
  PenTool, 
  HelpCircle, 
  MessageSquare, 
  Brain, 
  Target, 
  Award, 
  BarChart3, 
  Calendar, 
  Share2, 
  Bookmark, 
  Heart, 
  Eye, 
  ChevronDown, 
  ChevronRight, 
  PlayCircle, 
  PauseCircle, 
  SkipForward, 
  Volume2, 
  Maximize, 
  Settings,
  Menu,
  X,
  Home,
  List,
  Progress,
  Lightbulb,
  Zap,
  Globe,
  Shield
} from 'lucide-react';

// Mock course data based on COURSES table
const courseData = {
  id: 1,
  title: 'Introduction to Machine Learning',
  lecturer: 'Dr. Sarah Wilson',
  description: 'Learn the fundamentals of ML algorithms and applications in this comprehensive course designed for beginners and intermediate learners.',
  thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=machine%20learning%20course%20banner%20with%20neural%20network%20visualization&image_size=landscape_16_9',
  accessType: 'public',
  totalUnits: 12,
  enrolledStudents: 156,
  rating: 4.8,
  difficulty: 'Intermediate',
  estimatedDuration: 24, // hours
  category: 'Computer Science',
  tags: ['Machine Learning', 'Python', 'Data Science', 'AI'],
  enrollmentDate: '2024-01-15',
  lastAccessed: '2024-01-20'
};

// Mock learning units data based on LEARNING_UNITS table
const learningUnits = [
  {
    id: 1,
    title: 'Introduction to Machine Learning',
    description: 'Overview of ML concepts, types, and applications',
    orderIndex: 1,
    estimatedDuration: 90, // minutes
    isCompleted: true,
    isLocked: false,
    contentTypes: ['video', 'document', 'quiz'],
    hasDocuments: 2,
    hasAssignments: 0,
    hasQuizzes: 1,
    hasFlashcards: 1,
    completionDate: '2024-01-16',
    score: 95
  },
  {
    id: 2,
    title: 'Python for Machine Learning',
    description: 'Essential Python libraries: NumPy, Pandas, Matplotlib',
    orderIndex: 2,
    estimatedDuration: 120,
    isCompleted: true,
    isLocked: false,
    contentTypes: ['video', 'document', 'assignment'],
    hasDocuments: 3,
    hasAssignments: 1,
    hasQuizzes: 0,
    hasFlashcards: 2,
    completionDate: '2024-01-17',
    score: 88
  },
  {
    id: 3,
    title: 'Data Preprocessing',
    description: 'Cleaning, transforming, and preparing data for ML models',
    orderIndex: 3,
    estimatedDuration: 100,
    isCompleted: true,
    isLocked: false,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 2,
    hasAssignments: 1,
    hasQuizzes: 1,
    hasFlashcards: 1,
    completionDate: '2024-01-18',
    score: 92
  },
  {
    id: 4,
    title: 'Supervised Learning - Linear Regression',
    description: 'Understanding and implementing linear regression models',
    orderIndex: 4,
    estimatedDuration: 110,
    isCompleted: false,
    isLocked: false,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 3,
    hasAssignments: 1,
    hasQuizzes: 1,
    hasFlashcards: 2,
    currentProgress: 60 // percentage
  },
  {
    id: 5,
    title: 'Supervised Learning - Classification',
    description: 'Logistic regression, decision trees, and classification metrics',
    orderIndex: 5,
    estimatedDuration: 130,
    isCompleted: false,
    isLocked: false,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 4,
    hasAssignments: 2,
    hasQuizzes: 1,
    hasFlashcards: 3,
    currentProgress: 0
  },
  {
    id: 6,
    title: 'Model Evaluation and Validation',
    description: 'Cross-validation, metrics, and model selection techniques',
    orderIndex: 6,
    estimatedDuration: 95,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'quiz'],
    hasDocuments: 2,
    hasAssignments: 0,
    hasQuizzes: 1,
    hasFlashcards: 1
  },
  {
    id: 7,
    title: 'Unsupervised Learning',
    description: 'Clustering, dimensionality reduction, and association rules',
    orderIndex: 7,
    estimatedDuration: 115,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 3,
    hasAssignments: 1,
    hasQuizzes: 1,
    hasFlashcards: 2
  },
  {
    id: 8,
    title: 'Neural Networks Basics',
    description: 'Introduction to artificial neural networks and perceptrons',
    orderIndex: 8,
    estimatedDuration: 140,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 4,
    hasAssignments: 1,
    hasQuizzes: 2,
    hasFlashcards: 3
  },
  {
    id: 9,
    title: 'Deep Learning Fundamentals',
    description: 'Deep neural networks, backpropagation, and optimization',
    orderIndex: 9,
    estimatedDuration: 160,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 5,
    hasAssignments: 2,
    hasQuizzes: 1,
    hasFlashcards: 4
  },
  {
    id: 10,
    title: 'Ensemble Methods',
    description: 'Random forests, boosting, and ensemble techniques',
    orderIndex: 10,
    estimatedDuration: 105,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'assignment', 'quiz'],
    hasDocuments: 3,
    hasAssignments: 1,
    hasQuizzes: 1,
    hasFlashcards: 2
  },
  {
    id: 11,
    title: 'Model Deployment',
    description: 'Deploying ML models to production environments',
    orderIndex: 11,
    estimatedDuration: 120,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['video', 'document', 'assignment'],
    hasDocuments: 3,
    hasAssignments: 1,
    hasQuizzes: 0,
    hasFlashcards: 1
  },
  {
    id: 12,
    title: 'Final Project',
    description: 'Comprehensive ML project applying learned concepts',
    orderIndex: 12,
    estimatedDuration: 180,
    isCompleted: false,
    isLocked: true,
    contentTypes: ['assignment'],
    hasDocuments: 1,
    hasAssignments: 1,
    hasQuizzes: 0,
    hasFlashcards: 0
  }
];

// Mock student progress data based on STUDENT_PROGRESS table
const studentProgress = {
  courseId: 1,
  totalTimeSpent: 420, // minutes
  completedUnits: 3,
  currentUnit: 4,
  overallProgress: 75, // percentage
  averageScore: 92,
  lastAccessedUnit: 4,
  streakDays: 5,
  totalQuizzesCompleted: 3,
  totalAssignmentsSubmitted: 2,
  totalFlashcardsReviewed: 4
};

// Mock announcements and updates
const courseAnnouncements = [
  {
    id: 1,
    title: 'New Assignment Released',
    message: 'Assignment 3: Linear Regression Implementation is now available',
    date: '2024-01-20',
    type: 'assignment',
    isRead: false
  },
  {
    id: 2,
    title: 'Office Hours This Week',
    message: 'Join me for office hours on Wednesday 2-4 PM for Q&A session',
    date: '2024-01-19',
    type: 'announcement',
    isRead: true
  },
  {
    id: 3,
    title: 'Course Material Updated',
    message: 'Updated slides for Unit 4 with additional examples',
    date: '2024-01-18',
    type: 'update',
    isRead: true
  }
];

export default function StudentCoursePage() {
  const params = useParams();
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [expandedUnit, setExpandedUnit] = useState(null);

  // Calculate course statistics
  const courseStats = {
    totalProgress: Math.round((studentProgress.completedUnits / courseData.totalUnits) * 100),
    timeSpent: Math.floor(studentProgress.totalTimeSpent / 60), // convert to hours
    averageScore: studentProgress.averageScore,
    nextUnit: learningUnits.find(unit => !unit.isCompleted && !unit.isLocked)
  };

  const getContentIcon = (type) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'document': return <FileText className="h-4 w-4" />;
      case 'assignment': return <PenTool className="h-4 w-4" />;
      case 'quiz': return <HelpCircle className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case 'assignment': return <PenTool className="h-4 w-4 text-blue-600" />;
      case 'announcement': return <MessageSquare className="h-4 w-4 text-green-600" />;
      case 'update': return <Lightbulb className="h-4 w-4 text-yellow-600" />;
      default: return <MessageSquare className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const handleUnitClick = (unit) => {
    if (!unit.isLocked) {
      setSelectedUnit(unit);
      // Navigate to unit content page
      window.location.href = `/student/courses/${params.courseId}/units/${unit.id}`;
    }
  };

  const toggleUnitExpansion = (unitId) => {
    setExpandedUnit(expandedUnit === unitId ? null : unitId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900">{courseData.title}</h1>
                <p className="text-sm text-gray-600">{courseData.lecturer}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowSidebar(!showSidebar)}
              >
                <Menu className="h-4 w-4" />
              </Button>
              
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
              
              <Button variant="outline" size="sm">
                <Bookmark className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        {showSidebar && (
          <div className="w-80 bg-white border-r border-gray-200 h-screen sticky top-16 overflow-y-auto">
            <div className="p-6">
              {/* Course Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Course Progress</span>
                  <span className="text-sm font-bold text-blue-600">{courseStats.totalProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${courseStats.totalProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{studentProgress.completedUnits}/{courseData.totalUnits} units</span>
                  <span>{courseStats.timeSpent}h spent</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{studentProgress.averageScore}%</div>
                  <div className="text-xs text-gray-600">Avg Score</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-lg font-bold text-green-600">{studentProgress.streakDays}</div>
                  <div className="text-xs text-gray-600">Day Streak</div>
                </div>
              </div>

              {/* Learning Units */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Learning Units</h3>
                
                {learningUnits.map((unit) => (
                  <div key={unit.id} className="border border-gray-200 rounded-lg">
                    <div 
                      className={`p-3 cursor-pointer hover:bg-gray-50 transition-colors ${
                        unit.isLocked ? 'opacity-60' : ''
                      }`}
                      onClick={() => !unit.isLocked && handleUnitClick(unit)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {unit.isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : unit.isLocked ? (
                              <Lock className="h-5 w-5 text-gray-400" />
                            ) : unit.currentProgress ? (
                              <div className="relative">
                                <div className="h-5 w-5 rounded-full border-2 border-blue-600">
                                  <div 
                                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                                    style={{ width: `${unit.currentProgress}%` }}
                                  ></div>
                                </div>
                              </div>
                            ) : (
                              <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {unit.orderIndex}. {unit.title}
                            </h4>
                            <p className="text-xs text-gray-500">
                              {formatDuration(unit.estimatedDuration)}
                            </p>
                          </div>
                        </div>
                        
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleUnitExpansion(unit.id);
                          }}
                        >
                          {expandedUnit === unit.id ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      
                      {unit.isCompleted && unit.score && (
                        <div className="mt-2 text-xs text-green-600 font-medium">
                          Score: {unit.score}%
                        </div>
                      )}
                      
                      {unit.currentProgress && (
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div 
                              className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                              style={{ width: `${unit.currentProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Expanded Content */}
                    {expandedUnit === unit.id && (
                      <div className="px-3 pb-3 border-t border-gray-100">
                        <p className="text-xs text-gray-600 mb-2">{unit.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-2">
                          {unit.contentTypes.map((type) => (
                            <div key={type} className="flex items-center space-x-1 text-xs text-gray-500">
                              {getContentIcon(type)}
                              <span className="capitalize">{type}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                          {unit.hasDocuments > 0 && (
                            <span>{unit.hasDocuments} documents</span>
                          )}
                          {unit.hasAssignments > 0 && (
                            <span>{unit.hasAssignments} assignments</span>
                          )}
                          {unit.hasQuizzes > 0 && (
                            <span>{unit.hasQuizzes} quizzes</span>
                          )}
                          {unit.hasFlashcards > 0 && (
                            <span>{unit.hasFlashcards} flashcards</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: Home },
                { id: 'content', name: 'Content', icon: BookOpen },
                { id: 'assignments', name: 'Assignments', icon: PenTool },
                { id: 'discussions', name: 'Discussions', icon: MessageSquare },
                { id: 'progress', name: 'Progress', icon: BarChart3 }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id)}
                    className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      selectedTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {tab.name}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Overview Tab */}
          {selectedTab === 'overview' && (
            <div className="space-y-8">
              {/* Course Header */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-start space-x-6">
                  <img 
                    src={courseData.thumbnail} 
                    alt={courseData.title}
                    className="w-32 h-20 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h1 className="text-2xl font-bold text-gray-900">{courseData.title}</h1>
                        <p className="text-gray-600 mt-1">{courseData.lecturer}</p>
                        <p className="text-gray-600 mt-2">{courseData.description}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{courseData.rating}</span>
                        </div>
                        <p className="text-sm text-gray-500">{courseData.enrolledStudents} students</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      {courseData.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress and Next Steps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Your Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-1">
                          {courseStats.totalProgress}%
                        </div>
                        <p className="text-gray-600">Course Completion</p>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                          style={{ width: `${courseStats.totalProgress}%` }}
                        ></div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-center text-sm">
                        <div>
                          <div className="font-semibold text-gray-900">{studentProgress.completedUnits}</div>
                          <div className="text-gray-500">Completed</div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{courseStats.timeSpent}h</div>
                          <div className="text-gray-500">Time Spent</div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{studentProgress.averageScore}%</div>
                          <div className="text-gray-500">Avg Score</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Continue Learning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {courseStats.nextUnit ? (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {courseStats.nextUnit.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {courseStats.nextUnit.description}
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {formatDuration(courseStats.nextUnit.estimatedDuration)}
                          </span>
                          <span className="flex items-center">
                            <BookOpen className="mr-1 h-3 w-3" />
                            {courseStats.nextUnit.contentTypes.length} content types
                          </span>
                        </div>
                        
                        <Button 
                          className="w-full"
                          onClick={() => handleUnitClick(courseStats.nextUnit)}
                        >
                          <Play className="mr-2 h-4 w-4" />
                          Continue Learning
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Award className="mx-auto h-12 w-12 text-green-600 mb-4" />
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Congratulations!
                        </h3>
                        <p className="text-gray-600">
                          You've completed all available units in this course.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Announcements */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Announcements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courseAnnouncements.map((announcement) => (
                      <div 
                        key={announcement.id} 
                        className={`p-4 rounded-lg border ${
                          announcement.isRead ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="flex-shrink-0 mt-1">
                            {getAnnouncementIcon(announcement.type)}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">
                              {announcement.title}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                              {announcement.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              {announcement.date}
                            </p>
                          </div>
                          {!announcement.isRead && (
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Content Tab */}
          {selectedTab === 'content' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Course Content</h2>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download All
                </Button>
              </div>
              
              <div className="space-y-4">
                {learningUnits.map((unit) => (
                  <Card key={unit.id} className={`${unit.isLocked ? 'opacity-60' : 'hover:shadow-md'} transition-shadow`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            {unit.isCompleted ? (
                              <CheckCircle className="h-6 w-6 text-green-600" />
                            ) : unit.isLocked ? (
                              <Lock className="h-6 w-6 text-gray-400" />
                            ) : (
                              <PlayCircle className="h-6 w-6 text-blue-600" />
                            )}
                          </div>
                          
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              Unit {unit.orderIndex}: {unit.title}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              {unit.description}
                            </p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Clock className="mr-1 h-3 w-3" />
                                {formatDuration(unit.estimatedDuration)}
                              </span>
                              <span>{unit.contentTypes.length} content types</span>
                              {unit.isCompleted && unit.score && (
                                <span className="text-green-600 font-medium">
                                  Score: {unit.score}%
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {!unit.isLocked && (
                            <Button 
                              size="sm"
                              onClick={() => handleUnitClick(unit)}
                            >
                              {unit.isCompleted ? 'Review' : unit.currentProgress ? 'Continue' : 'Start'}
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      {unit.currentProgress && (
                        <div className="mt-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{unit.currentProgress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${unit.currentProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Assignments Tab */}
          {selectedTab === 'assignments' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Assignments</h2>
              
              <div className="text-center py-12">
                <PenTool className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Assignment Management
                </h3>
                <p className="text-gray-600">
                  View and submit assignments for this course. Assignment details will be displayed here.
                </p>
              </div>
            </div>
          )}

          {/* Discussions Tab */}
          {selectedTab === 'discussions' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Course Discussions</h2>
              
              <div className="text-center py-12">
                <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Discussion Forum
                </h3>
                <p className="text-gray-600">
                  Engage with fellow students and instructors. Discussion threads will be displayed here.
                </p>
              </div>
            </div>
          )}

          {/* Progress Tab */}
          {selectedTab === 'progress' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Learning Progress</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Progress Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">
                          {courseStats.totalProgress}%
                        </div>
                        <p className="text-gray-600">Overall Progress</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Units Completed</span>
                          <span className="font-medium">{studentProgress.completedUnits}/{courseData.totalUnits}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Time Spent</span>
                          <span className="font-medium">{courseStats.timeSpent} hours</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Average Score</span>
                          <span className="font-medium">{studentProgress.averageScore}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Study Streak</span>
                          <span className="font-medium">{studentProgress.streakDays} days</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Activity Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Quizzes Completed</span>
                        <span className="font-medium">{studentProgress.totalQuizzesCompleted}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Assignments Submitted</span>
                        <span className="font-medium">{studentProgress.totalAssignmentsSubmitted}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Flashcards Reviewed</span>
                        <span className="font-medium">{studentProgress.totalFlashcardsReviewed}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <CardTitle>Unit Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {learningUnits.slice(0, 6).map((unit) => (
                      <div key={unit.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {unit.isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : unit.currentProgress ? (
                              <div className="h-5 w-5 rounded-full border-2 border-blue-600 flex items-center justify-center">
                                <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                              </div>
                            ) : (
                              <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                            )}
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {unit.title}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          {unit.isCompleted && unit.score && (
                            <span className="text-sm text-green-600 font-medium">
                              {unit.score}%
                            </span>
                          )}
                          {unit.currentProgress && (
                            <div className="w-20">
                              <div className="w-full bg-gray-200 rounded-full h-1">
                                <div 
                                  className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                                  style={{ width: `${unit.currentProgress}%` }}
                                ></div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}