'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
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
  Play, 
  Pause, 
  SkipForward, 
  Volume2, 
  Maximize, 
  Settings,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  Flag,
  MoreVertical,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lightbulb,
  Zap,
  Star,
  Users,
  Calendar,
  BarChart3,
  TrendingUp,
  CheckSquare,
  Square,
  Upload,
  Send,
  Mic,
  Camera,
  Image,
  Paperclip,
  X,
  Plus,
  Minus,
  RotateCcw,
  Home,
  List,
  Navigation
} from 'lucide-react';

// Mock unit data based on LEARNING_UNITS table
const unitData = {
  id: 4,
  courseId: 1,
  title: 'Supervised Learning - Linear Regression',
  description: 'Understanding and implementing linear regression models with practical examples and hands-on exercises.',
  orderIndex: 4,
  estimatedDuration: 110, // minutes
  isCompleted: false,
  currentProgress: 60,
  createdAt: '2024-01-10',
  updatedAt: '2024-01-18'
};

// Mock course data
const courseData = {
  id: 1,
  title: 'Introduction to Machine Learning',
  lecturer: 'Dr. Sarah Wilson'
};

// Mock documents data based on DOCUMENTS table
const documents = [
  {
    id: 1,
    unitId: 4,
    title: 'Linear Regression Theory',
    description: 'Comprehensive guide to linear regression concepts and mathematical foundations',
    fileType: 'pdf',
    fileSize: '2.5 MB',
    downloadUrl: '#',
    isRequired: true,
    orderIndex: 1,
    uploadedAt: '2024-01-10'
  },
  {
    id: 2,
    unitId: 4,
    title: 'Python Implementation Guide',
    description: 'Step-by-step implementation of linear regression using scikit-learn',
    fileType: 'pdf',
    fileSize: '1.8 MB',
    downloadUrl: '#',
    isRequired: true,
    orderIndex: 2,
    uploadedAt: '2024-01-10'
  },
  {
    id: 3,
    unitId: 4,
    title: 'Dataset Examples',
    description: 'Sample datasets for practicing linear regression',
    fileType: 'zip',
    fileSize: '5.2 MB',
    downloadUrl: '#',
    isRequired: false,
    orderIndex: 3,
    uploadedAt: '2024-01-12'
  }
];

// Mock assignments data based on ASSIGNMENTS table
const assignments = [
  {
    id: 1,
    unitId: 4,
    title: 'Linear Regression Implementation',
    description: 'Implement a linear regression model from scratch using Python and compare with scikit-learn implementation',
    instructions: 'Create a Jupyter notebook that demonstrates your understanding of linear regression by implementing the algorithm from scratch. Include data preprocessing, model training, evaluation, and visualization.',
    dueDate: '2024-01-25',
    maxScore: 100,
    submissionFormat: 'jupyter_notebook',
    isRequired: true,
    estimatedTime: 180, // minutes
    status: 'in_progress', // not_started, in_progress, submitted, graded
    submission: {
      id: 1,
      submittedAt: null,
      fileUrl: null,
      feedback: null,
      score: null
    }
  }
];

// Mock quizzes data based on QUIZZES table
const quizzes = [
  {
    id: 1,
    unitId: 4,
    title: 'Linear Regression Concepts',
    description: 'Test your understanding of linear regression theory and applications',
    totalQuestions: 10,
    timeLimit: 30, // minutes
    maxAttempts: 3,
    passingScore: 70,
    isRequired: true,
    status: 'completed', // not_started, in_progress, completed
    attempts: [
      {
        id: 1,
        attemptNumber: 1,
        score: 85,
        completedAt: '2024-01-18',
        timeSpent: 22 // minutes
      }
    ]
  }
];

// Mock flashcard sets data based on FLASHCARD_SETS table
const flashcardSets = [
  {
    id: 1,
    unitId: 4,
    title: 'Linear Regression Key Terms',
    description: 'Essential vocabulary and concepts for linear regression',
    totalCards: 15,
    studiedCards: 8,
    masteredCards: 5,
    lastStudied: '2024-01-19',
    estimatedTime: 20 // minutes
  },
  {
    id: 2,
    unitId: 4,
    title: 'Mathematical Formulas',
    description: 'Important formulas and equations used in linear regression',
    totalCards: 8,
    studiedCards: 3,
    masteredCards: 1,
    lastStudied: '2024-01-17',
    estimatedTime: 15
  }
];

// Mock video content
const videoContent = {
  id: 1,
  title: 'Linear Regression Explained',
  description: 'Comprehensive video lecture on linear regression concepts',
  duration: 45, // minutes
  thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=linear%20regression%20mathematical%20graph%20visualization&image_size=landscape_16_9',
  videoUrl: '#',
  watchTime: 27, // minutes watched
  isCompleted: false,
  chapters: [
    { id: 1, title: 'Introduction', startTime: 0, duration: 5 },
    { id: 2, title: 'Mathematical Foundation', startTime: 5, duration: 15 },
    { id: 3, title: 'Implementation', startTime: 20, duration: 15 },
    { id: 4, title: 'Evaluation Metrics', startTime: 35, duration: 10 }
  ]
};

// Mock student progress for this unit
const unitProgress = {
  unitId: 4,
  studentId: 1,
  startedAt: '2024-01-16',
  lastAccessedAt: '2024-01-20',
  timeSpent: 95, // minutes
  progressPercentage: 60,
  isCompleted: false,
  completedAt: null,
  documentsViewed: 2,
  videosWatched: 1,
  assignmentsSubmitted: 0,
  quizzesCompleted: 1,
  flashcardsStudied: 8
};

export default function UnitPage() {
  const params = useParams();
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoCurrentTime, setVideoCurrentTime] = useState(videoContent.watchTime);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  const [expandedSection, setExpandedSection] = useState(null);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const formatFileSize = (size) => {
    return size;
  };

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'pdf': return <FileText className="h-5 w-5 text-red-600" />;
      case 'zip': return <Download className="h-5 w-5 text-blue-600" />;
      case 'doc':
      case 'docx': return <FileText className="h-5 w-5 text-blue-600" />;
      default: return <FileText className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'in_progress':
        return <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>;
      case 'not_started':
        return <Badge className="bg-gray-100 text-gray-800">Not Started</Badge>;
      case 'submitted':
        return <Badge className="bg-blue-100 text-blue-800">Submitted</Badge>;
      case 'graded':
        return <Badge className="bg-purple-100 text-purple-800">Graded</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleMarkComplete = () => {
    // Simulate marking unit as complete
    alert('Unit marked as complete!');
  };

  const handleTakeQuiz = (quizId) => {
    // Navigate to quiz page
    window.location.href = `/student/courses/${params.courseId}/units/${params.unitId}/quiz/${quizId}`;
  };

  const handleStudyFlashcards = (setId) => {
    // Navigate to flashcards page
    window.location.href = `/student/courses/${params.courseId}/units/${params.unitId}/flashcards/${setId}`;
  };

  const handleSubmitAssignment = (assignmentId) => {
    // Navigate to assignment submission page
    window.location.href = `/student/courses/${params.courseId}/units/${params.unitId}/assignment/${assignmentId}`;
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
                Back to Course
              </Button>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900">{unitData.title}</h1>
                <p className="text-sm text-gray-600">{courseData.title}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-sm text-gray-600">
                Progress: {unitProgress.progressPercentage}%
              </div>
              
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${unitProgress.progressPercentage}%` }}
                ></div>
              </div>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowNotes(!showNotes)}
              >
                <MessageSquare className="h-4 w-4" />
              </Button>
              
              <Button variant="outline" size="sm">
                <Bookmark className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Navigation Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: Home },
                { id: 'video', name: 'Video Lecture', icon: Video },
                { id: 'documents', name: 'Documents', icon: FileText },
                { id: 'assignments', name: 'Assignments', icon: PenTool },
                { id: 'quiz', name: 'Quiz', icon: HelpCircle },
                { id: 'flashcards', name: 'Flashcards', icon: Brain }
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
              {/* Unit Header */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{unitData.title}</h1>
                    <p className="text-gray-600 mb-4">{unitData.description}</p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Clock className="mr-1 h-4 w-4" />
                        {formatDuration(unitData.estimatedDuration)}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" />
                        Unit {unitData.orderIndex}
                      </span>
                      <span className="flex items-center">
                        <BarChart3 className="mr-1 h-4 w-4" />
                        {unitProgress.progressPercentage}% Complete
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {!unitProgress.isCompleted && (
                      <Button onClick={handleMarkComplete}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Mark Complete
                      </Button>
                    )}
                    {unitProgress.isCompleted && (
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Completed
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="text-center p-6">
                    <Video className="mx-auto h-8 w-8 text-blue-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{unitProgress.videosWatched}</div>
                    <div className="text-sm text-gray-600">Videos Watched</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="text-center p-6">
                    <FileText className="mx-auto h-8 w-8 text-green-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{unitProgress.documentsViewed}</div>
                    <div className="text-sm text-gray-600">Documents Read</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="text-center p-6">
                    <HelpCircle className="mx-auto h-8 w-8 text-purple-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{unitProgress.quizzesCompleted}</div>
                    <div className="text-sm text-gray-600">Quizzes Taken</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="text-center p-6">
                    <Brain className="mx-auto h-8 w-8 text-orange-600 mb-2" />
                    <div className="text-2xl font-bold text-gray-900">{unitProgress.flashcardsStudied}</div>
                    <div className="text-sm text-gray-600">Flashcards Studied</div>
                  </CardContent>
                </Card>
              </div>

              {/* Content Sections */}
              <div className="space-y-6">
                {/* Video Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <Video className="mr-2 h-5 w-5" />
                        Video Lecture
                      </CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleSection('video')}
                      >
                        {expandedSection === 'video' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  {expandedSection === 'video' && (
                    <CardContent>
                      <div className="flex items-center space-x-4">
                        <img 
                          src={videoContent.thumbnailUrl} 
                          alt={videoContent.title}
                          className="w-32 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{videoContent.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{videoContent.description}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>{formatDuration(videoContent.duration)}</span>
                            <span>{videoContent.watchTime}/{videoContent.duration} minutes watched</span>
                          </div>
                        </div>
                        <Button onClick={() => setSelectedTab('video')}>
                          <Play className="mr-2 h-4 w-4" />
                          {videoContent.watchTime > 0 ? 'Continue' : 'Start'}
                        </Button>
                      </div>
                    </CardContent>
                  )}
                </Card>

                {/* Documents Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <FileText className="mr-2 h-5 w-5" />
                        Documents ({documents.length})
                      </CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleSection('documents')}
                      >
                        {expandedSection === 'documents' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  {expandedSection === 'documents' && (
                    <CardContent>
                      <div className="space-y-3">
                        {documents.map((doc) => (
                          <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-3">
                              {getFileIcon(doc.fileType)}
                              <div>
                                <h4 className="font-medium text-gray-900">{doc.title}</h4>
                                <p className="text-sm text-gray-600">{doc.description}</p>
                                <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
                                  <span>{formatFileSize(doc.fileSize)}</span>
                                  {doc.isRequired && <Badge variant="outline" className="text-xs">Required</Badge>}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button variant="outline" size="sm">
                                <Eye className="mr-1 h-3 w-3" />
                                View
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>

                {/* Assignments Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <PenTool className="mr-2 h-5 w-5" />
                        Assignments ({assignments.length})
                      </CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleSection('assignments')}
                      >
                        {expandedSection === 'assignments' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  {expandedSection === 'assignments' && (
                    <CardContent>
                      <div className="space-y-4">
                        {assignments.map((assignment) => (
                          <div key={assignment.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="font-semibold text-gray-900">{assignment.title}</h4>
                                <p className="text-sm text-gray-600 mt-1">{assignment.description}</p>
                              </div>
                              {getStatusBadge(assignment.status)}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                              <div>
                                <span className="font-medium">Due Date:</span> {assignment.dueDate}
                              </div>
                              <div>
                                <span className="font-medium">Max Score:</span> {assignment.maxScore} points
                              </div>
                              <div>
                                <span className="font-medium">Estimated Time:</span> {formatDuration(assignment.estimatedTime)}
                              </div>
                              <div>
                                <span className="font-medium">Format:</span> {assignment.submissionFormat.replace('_', ' ')}
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="text-sm text-gray-500">
                                {assignment.isRequired && <span className="text-red-600">Required</span>}
                              </div>
                              <Button 
                                size="sm"
                                onClick={() => handleSubmitAssignment(assignment.id)}
                              >
                                {assignment.status === 'not_started' ? 'Start Assignment' : 
                                 assignment.status === 'in_progress' ? 'Continue' : 
                                 assignment.status === 'submitted' ? 'View Submission' : 'View Results'}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>

                {/* Quiz Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <HelpCircle className="mr-2 h-5 w-5" />
                        Quizzes ({quizzes.length})
                      </CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleSection('quiz')}
                      >
                        {expandedSection === 'quiz' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  {expandedSection === 'quiz' && (
                    <CardContent>
                      <div className="space-y-4">
                        {quizzes.map((quiz) => (
                          <div key={quiz.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="font-semibold text-gray-900">{quiz.title}</h4>
                                <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
                              </div>
                              {getStatusBadge(quiz.status)}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                              <div>
                                <span className="font-medium">Questions:</span> {quiz.totalQuestions}
                              </div>
                              <div>
                                <span className="font-medium">Time Limit:</span> {quiz.timeLimit} minutes
                              </div>
                              <div>
                                <span className="font-medium">Attempts:</span> {quiz.attempts.length}/{quiz.maxAttempts}
                              </div>
                              <div>
                                <span className="font-medium">Passing Score:</span> {quiz.passingScore}%
                              </div>
                            </div>
                            
                            {quiz.attempts.length > 0 && (
                              <div className="mb-3 p-3 bg-green-50 rounded-lg">
                                <div className="text-sm">
                                  <span className="font-medium text-green-800">Best Score:</span>
                                  <span className="text-green-600 ml-2">{Math.max(...quiz.attempts.map(a => a.score))}%</span>
                                </div>
                              </div>
                            )}
                            
                            <div className="flex justify-between items-center">
                              <div className="text-sm text-gray-500">
                                {quiz.isRequired && <span className="text-red-600">Required</span>}
                              </div>
                              <Button 
                                size="sm"
                                onClick={() => handleTakeQuiz(quiz.id)}
                                disabled={quiz.attempts.length >= quiz.maxAttempts}
                              >
                                {quiz.status === 'not_started' ? 'Take Quiz' : 
                                 quiz.status === 'completed' ? 'Retake Quiz' : 'Continue Quiz'}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>

                {/* Flashcards Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center">
                        <Brain className="mr-2 h-5 w-5" />
                        Flashcard Sets ({flashcardSets.length})
                      </CardTitle>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => toggleSection('flashcards')}
                      >
                        {expandedSection === 'flashcards' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardHeader>
                  {expandedSection === 'flashcards' && (
                    <CardContent>
                      <div className="space-y-4">
                        {flashcardSets.map((set) => (
                          <div key={set.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div>
                                <h4 className="font-semibold text-gray-900">{set.title}</h4>
                                <p className="text-sm text-gray-600 mt-1">{set.description}</p>
                              </div>
                              <div className="text-right text-sm">
                                <div className="text-gray-600">{set.studiedCards}/{set.totalCards} studied</div>
                                <div className="text-green-600">{set.masteredCards} mastered</div>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <div className="flex justify-between text-sm text-gray-600 mb-1">
                                <span>Progress</span>
                                <span>{Math.round((set.studiedCards / set.totalCards) * 100)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${(set.studiedCards / set.totalCards) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="text-sm text-gray-500">
                                {set.lastStudied && `Last studied: ${set.lastStudied}`}
                              </div>
                              <Button 
                                size="sm"
                                onClick={() => handleStudyFlashcards(set.id)}
                              >
                                {set.studiedCards === 0 ? 'Start Studying' : 'Continue Studying'}
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              </div>
            </div>
          )}

          {/* Video Tab */}
          {selectedTab === 'video' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{videoContent.title}</h2>
                
                {/* Video Player Placeholder */}
                <div className="relative bg-black rounded-lg overflow-hidden mb-4">
                  <img 
                    src={videoContent.thumbnailUrl} 
                    alt={videoContent.title}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button 
                      size="lg"
                      className="bg-white/20 hover:bg-white/30 text-white border-white/50"
                      onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                    >
                      {isVideoPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                    </Button>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center space-x-4 text-white">
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        {isVideoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      
                      <div className="flex-1">
                        <div className="w-full bg-white/30 rounded-full h-1">
                          <div 
                            className="bg-white h-1 rounded-full transition-all duration-300"
                            style={{ width: `${(videoCurrentTime / videoContent.duration) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <span className="text-sm">
                        {Math.floor(videoCurrentTime)}:{String(Math.floor((videoCurrentTime % 1) * 60)).padStart(2, '0')} / 
                        {Math.floor(videoContent.duration)}:{String(Math.floor((videoContent.duration % 1) * 60)).padStart(2, '0')}
                      </span>
                      
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <Volume2 className="h-4 w-4" />
                      </Button>
                      
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <Settings className="h-4 w-4" />
                      </Button>
                      
                      <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                        <Maximize className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{videoContent.description}</p>
                
                {/* Video Chapters */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Chapters</h3>
                  <div className="space-y-2">
                    {videoContent.chapters.map((chapter) => (
                      <div 
                        key={chapter.id} 
                        className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">{chapter.id}</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{chapter.title}</h4>
                            <p className="text-sm text-gray-500">{formatDuration(chapter.duration)}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {selectedTab === 'documents' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Course Documents</h2>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download All
                </Button>
              </div>
              
              <div className="grid gap-4">
                {documents.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          {getFileIcon(doc.fileType)}
                          <div>
                            <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{doc.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span>{formatFileSize(doc.fileSize)}</span>
                              <span>Uploaded: {doc.uploadedAt}</span>
                              {doc.isRequired && <Badge variant="outline" className="text-xs">Required</Badge>}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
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
              
              <div className="space-y-6">
                {assignments.map((assignment) => (
                  <Card key={assignment.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle>{assignment.title}</CardTitle>
                        {getStatusBadge(assignment.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{assignment.description}</p>
                      
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Instructions:</h4>
                        <p className="text-sm text-gray-600">{assignment.instructions}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Due Date:</span>
                          <span className="ml-2 text-gray-600">{assignment.dueDate}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Max Score:</span>
                          <span className="ml-2 text-gray-600">{assignment.maxScore} points</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Estimated Time:</span>
                          <span className="ml-2 text-gray-600">{formatDuration(assignment.estimatedTime)}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Submission Format:</span>
                          <span className="ml-2 text-gray-600">{assignment.submissionFormat.replace('_', ' ')}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div>
                          {assignment.isRequired && (
                            <Badge variant="outline" className="text-red-600 border-red-200">
                              Required
                            </Badge>
                          )}
                        </div>
                        <Button onClick={() => handleSubmitAssignment(assignment.id)}>
                          {assignment.status === 'not_started' ? 'Start Assignment' : 
                           assignment.status === 'in_progress' ? 'Continue Working' : 
                           assignment.status === 'submitted' ? 'View Submission' : 'View Results'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Tab */}
          {selectedTab === 'quiz' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Quizzes</h2>
              
              <div className="space-y-6">
                {quizzes.map((quiz) => (
                  <Card key={quiz.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle>{quiz.title}</CardTitle>
                        {getStatusBadge(quiz.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{quiz.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">Questions:</span>
                          <span className="ml-2 text-gray-600">{quiz.totalQuestions}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Time Limit:</span>
                          <span className="ml-2 text-gray-600">{quiz.timeLimit} minutes</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Attempts Remaining:</span>
                          <span className="ml-2 text-gray-600">{quiz.maxAttempts - quiz.attempts.length}</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">Passing Score:</span>
                          <span className="ml-2 text-gray-600">{quiz.passingScore}%</span>
                        </div>
                      </div>
                      
                      {quiz.attempts.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Previous Attempts:</h4>
                          <div className="space-y-2">
                            {quiz.attempts.map((attempt) => (
                              <div key={attempt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                  <span className="font-medium">Attempt {attempt.attemptNumber}</span>
                                  <span className="ml-4 text-gray-600">Completed: {attempt.completedAt}</span>
                                </div>
                                <div className="text-right">
                                  <div className={`font-bold ${
                                    attempt.score >= quiz.passingScore ? 'text-green-600' : 'text-red-600'
                                  }`}>
                                    {attempt.score}%
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {attempt.timeSpent} minutes
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <div>
                          {quiz.isRequired && (
                            <Badge variant="outline" className="text-red-600 border-red-200">
                              Required
                            </Badge>
                          )}
                        </div>
                        <Button 
                          onClick={() => handleTakeQuiz(quiz.id)}
                          disabled={quiz.attempts.length >= quiz.maxAttempts}
                        >
                          {quiz.status === 'not_started' ? 'Take Quiz' : 
                           quiz.status === 'completed' && quiz.attempts.length < quiz.maxAttempts ? 'Retake Quiz' : 
                           quiz.attempts.length >= quiz.maxAttempts ? 'No Attempts Left' : 'Continue Quiz'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Flashcards Tab */}
          {selectedTab === 'flashcards' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Flashcard Sets</h2>
              
              <div className="grid gap-6">
                {flashcardSets.map((set) => (
                  <Card key={set.id}>
                    <CardHeader>
                      <CardTitle>{set.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{set.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">{set.totalCards}</div>
                          <div className="text-sm text-gray-600">Total Cards</div>
                        </div>
                        <div className="text-center p-3 bg-yellow-50 rounded-lg">
                          <div className="text-2xl font-bold text-yellow-600">{set.studiedCards}</div>
                          <div className="text-sm text-gray-600">Studied</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{set.masteredCards}</div>
                          <div className="text-sm text-gray-600">Mastered</div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Progress</span>
                          <span>{Math.round((set.studiedCards / set.totalCards) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(set.studiedCards / set.totalCards) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                          {set.lastStudied ? `Last studied: ${set.lastStudied}` : 'Not started yet'}
                          <br />
                          Estimated time: {formatDuration(set.estimatedTime)}
                        </div>
                        <Button onClick={() => handleStudyFlashcards(set.id)}>
                          <Brain className="mr-2 h-4 w-4" />
                          {set.studiedCards === 0 ? 'Start Studying' : 'Continue Studying'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notes Sidebar */}
        {showNotes && (
          <div className="w-80 bg-white border-l border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-900">My Notes</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowNotes(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Take notes while learning..."
              className="w-full h-96 p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            
            <div className="mt-4 flex space-x-2">
              <Button size="sm" className="flex-1">
                <Download className="mr-2 h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}