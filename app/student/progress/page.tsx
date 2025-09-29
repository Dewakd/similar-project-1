'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Award, 
  BookOpen, 
  CheckCircle, 
  AlertCircle, 
  BarChart3, 
  PieChart, 
  Calendar, 
  Filter, 
  Download, 
  Share2, 
  Eye, 
  ArrowUp, 
  ArrowDown, 
  Minus, 
  Star, 
  Trophy, 
  Flame, 
  Zap, 
  Brain, 
  Users, 
  FileText, 
  Video, 
  HelpCircle, 
  Calculator, 
  Lightbulb, 
  ChevronRight, 
  ChevronDown, 
  MoreHorizontal, 
  RefreshCw, 
  Settings, 
  Info, 
  ExternalLink, 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward, 
  Bookmark, 
  Flag, 
  MessageSquare, 
  ThumbsUp, 
  Heart, 
  Sparkles, 
  GraduationCap, 
  Medal, 
  Crown, 
  Gem, 
  Shield, 
  Sword, 
  Wand2, 
  Rocket, 
  Mountain, 
  Compass, 
  Map, 
  Route, 
  Navigation, 
  MapPin, 
  Milestone, 
  Timer, 
  Stopwatch, 
  AlarmClock, 
  Hourglass, 
  Activity, 
  Pulse, 
  Gauge, 
  Speedometer, 
  Battery, 
  Signal, 
  Wifi, 
  Bluetooth, 
  Radio, 
  Headphones, 
  Volume2, 
  VolumeX, 
  Mic, 
  Camera, 
  Image, 
  Film, 
  Music, 
  Disc, 
  Radio as RadioIcon
} from 'lucide-react';

// Mock student progress data
const studentData = {
  id: 1,
  name: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  studentId: 'ST2024001',
  enrollmentDate: '2024-01-15',
  totalCourses: 5,
  completedCourses: 2,
  activeCourses: 3,
  totalStudyHours: 156,
  averageGrade: 87.5,
  streak: 12,
  level: 8,
  xp: 2450,
  nextLevelXp: 3000
};

// Mock course progress data
const courseProgress = [
  {
    id: 1,
    title: 'Introduction to Machine Learning',
    code: 'CS 4641',
    instructor: 'Dr. Sarah Wilson',
    progress: 75,
    grade: 89,
    status: 'active',
    totalUnits: 12,
    completedUnits: 9,
    timeSpent: 45,
    lastAccessed: '2024-01-20T10:30:00Z',
    nextDeadline: {
      title: 'Assignment 3: Neural Networks',
      date: '2024-01-25T23:59:00Z',
      type: 'assignment'
    },
    recentActivity: [
      { type: 'quiz', title: 'Linear Regression Quiz', score: 92, date: '2024-01-19' },
      { type: 'assignment', title: 'Data Preprocessing', score: 88, date: '2024-01-17' },
      { type: 'unit', title: 'Decision Trees', completed: true, date: '2024-01-16' }
    ]
  },
  {
    id: 2,
    title: 'Database Systems',
    code: 'CS 3200',
    instructor: 'Prof. Michael Chen',
    progress: 60,
    grade: 85,
    status: 'active',
    totalUnits: 10,
    completedUnits: 6,
    timeSpent: 32,
    lastAccessed: '2024-01-19T14:20:00Z',
    nextDeadline: {
      title: 'Midterm Exam',
      date: '2024-01-28T09:00:00Z',
      type: 'exam'
    },
    recentActivity: [
      { type: 'quiz', title: 'SQL Basics Quiz', score: 78, date: '2024-01-18' },
      { type: 'unit', title: 'Normalization', completed: true, date: '2024-01-15' }
    ]
  },
  {
    id: 3,
    title: 'Web Development',
    code: 'CS 2340',
    instructor: 'Dr. Emily Rodriguez',
    progress: 40,
    grade: 91,
    status: 'active',
    totalUnits: 15,
    completedUnits: 6,
    timeSpent: 28,
    lastAccessed: '2024-01-18T16:45:00Z',
    nextDeadline: {
      title: 'Project Milestone 2',
      date: '2024-01-30T23:59:00Z',
      type: 'project'
    },
    recentActivity: [
      { type: 'assignment', title: 'React Components', score: 95, date: '2024-01-16' },
      { type: 'unit', title: 'JavaScript ES6', completed: true, date: '2024-01-14' }
    ]
  },
  {
    id: 4,
    title: 'Data Structures',
    code: 'CS 1332',
    instructor: 'Prof. David Kim',
    progress: 100,
    grade: 93,
    status: 'completed',
    totalUnits: 14,
    completedUnits: 14,
    timeSpent: 67,
    lastAccessed: '2023-12-15T11:30:00Z',
    completedDate: '2023-12-15'
  },
  {
    id: 5,
    title: 'Computer Organization',
    code: 'CS 2110',
    instructor: 'Dr. Lisa Park',
    progress: 100,
    grade: 87,
    status: 'completed',
    totalUnits: 12,
    completedUnits: 12,
    timeSpent: 54,
    lastAccessed: '2023-11-20T09:15:00Z',
    completedDate: '2023-11-20'
  }
];

// Mock achievements data
const achievements = [
  {
    id: 1,
    title: 'First Steps',
    description: 'Complete your first learning unit',
    icon: <GraduationCap className="h-6 w-6" />,
    earned: true,
    earnedDate: '2024-01-16',
    category: 'milestone',
    rarity: 'common'
  },
  {
    id: 2,
    title: 'Quiz Master',
    description: 'Score 90% or higher on 5 quizzes',
    icon: <Trophy className="h-6 w-6" />,
    earned: true,
    earnedDate: '2024-01-19',
    category: 'performance',
    rarity: 'rare'
  },
  {
    id: 3,
    title: 'Streak Warrior',
    description: 'Maintain a 10-day study streak',
    icon: <Flame className="h-6 w-6" />,
    earned: true,
    earnedDate: '2024-01-18',
    category: 'consistency',
    rarity: 'epic'
  },
  {
    id: 4,
    title: 'Course Conqueror',
    description: 'Complete your first course',
    icon: <Crown className="h-6 w-6" />,
    earned: true,
    earnedDate: '2023-12-15',
    category: 'milestone',
    rarity: 'legendary'
  },
  {
    id: 5,
    title: 'Speed Learner',
    description: 'Complete 3 units in one day',
    icon: <Zap className="h-6 w-6" />,
    earned: false,
    category: 'speed',
    rarity: 'rare'
  },
  {
    id: 6,
    title: 'Perfect Score',
    description: 'Get 100% on any assessment',
    icon: <Star className="h-6 w-6" />,
    earned: false,
    category: 'performance',
    rarity: 'epic'
  }
];

// Mock study analytics data
const studyAnalytics = {
  weeklyHours: [8, 12, 15, 10, 18, 14, 16],
  dailyActivity: {
    Monday: 2.5,
    Tuesday: 3.2,
    Wednesday: 2.8,
    Thursday: 4.1,
    Friday: 2.9,
    Saturday: 1.5,
    Sunday: 2.0
  },
  subjectDistribution: [
    { subject: 'Machine Learning', hours: 45, percentage: 29 },
    { subject: 'Database Systems', hours: 32, percentage: 21 },
    { subject: 'Web Development', hours: 28, percentage: 18 },
    { subject: 'Data Structures', hours: 67, percentage: 43 },
    { subject: 'Computer Organization', hours: 54, percentage: 35 }
  ],
  performanceTrends: {
    quizzes: [78, 82, 85, 89, 92, 88, 91],
    assignments: [85, 88, 91, 87, 95, 89, 93],
    overall: [81, 85, 88, 88, 93, 88, 92]
  }
};

export default function ProgressPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('month'); // week, month, semester, all
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [showCompletedCourses, setShowCompletedCourses] = useState(true);

  const activeCourses = courseProgress.filter(course => course.status === 'active');
  const completedCourses = courseProgress.filter(course => course.status === 'completed');
  const earnedAchievements = achievements.filter(achievement => achievement.earned);
  const availableAchievements = achievements.filter(achievement => !achievement.earned);

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800';
      case 'rare': return 'bg-blue-100 text-blue-800';
      case 'epic': return 'bg-purple-100 text-purple-800';
      case 'legendary': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTimeSpent = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)}m`;
    return `${Math.round(hours)}h`;
  };

  const getTimeUntilDeadline = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days left`;
  };

  const getDeadlineUrgency = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'overdue';
    if (diffDays <= 1) return 'urgent';
    if (diffDays <= 3) return 'warning';
    return 'normal';
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'courses', label: 'Course Progress', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'achievements', label: 'Achievements', icon: <Trophy className="h-4 w-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="h-4 w-4" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Learning Progress</h1>
              <p className="text-gray-600 mt-1">
                Track your academic journey and achievements
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="semester">This Semester</option>
                <option value="all">All Time</option>
              </select>
              
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
              
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share Progress
              </Button>
            </div>
          </div>
          
          {/* Navigation Tabs */}
          <div className="mt-6">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Overall Progress</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {Math.round((studentData.completedCourses / studentData.totalCourses) * 100)}%
                      </p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Target className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Courses Completed</span>
                      <span>{studentData.completedCourses}/{studentData.totalCourses}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(studentData.completedCourses / studentData.totalCourses) * 100}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Average Grade</p>
                      <p className={`text-2xl font-bold ${getGradeColor(studentData.averageGrade)}`}>
                        {studentData.averageGrade}%
                      </p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-lg">
                      <Award className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-green-600">+2.5% from last month</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Study Streak</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {studentData.streak} days
                      </p>
                    </div>
                    <div className="p-3 bg-orange-100 rounded-lg">
                      <Flame className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <Flame className="h-4 w-4 text-orange-500 mr-1" />
                    <span className="text-orange-600">Keep it up!</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Study Hours</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {studentData.totalStudyHours}h
                      </p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Clock className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center text-sm">
                    <Clock className="h-4 w-4 text-purple-500 mr-1" />
                    <span className="text-purple-600">This semester</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Level Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-yellow-500" />
                  <span>Level Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Level {studentData.level}</h3>
                      <p className="text-gray-600">Learning Explorer</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">XP Progress</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {studentData.xp} / {studentData.nextLevelXp}
                    </p>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div 
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(studentData.xp / studentData.nextLevelXp) * 100}%` }}
                  />
                </div>
                
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{studentData.nextLevelXp - studentData.xp} XP to next level</span>
                  <span>{Math.round((studentData.xp / studentData.nextLevelXp) * 100)}%</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Active Courses Quick View */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Active Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activeCourses.slice(0, 3).map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{course.title}</h4>
                          <p className="text-sm text-gray-600">{course.code}</p>
                          <div className="mt-2">
                            <div className="flex justify-between text-sm text-gray-600 mb-1">
                              <span>Progress</span>
                              <span>{course.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`${getProgressColor(course.progress)} h-2 rounded-full transition-all duration-300`}
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="ml-4 text-right">
                          <p className={`text-lg font-semibold ${getGradeColor(course.grade)}`}>
                            {course.grade}%
                          </p>
                          <p className="text-sm text-gray-600">
                            {course.completedUnits}/{course.totalUnits} units
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {activeCourses.length > 3 && (
                    <Button 
                      variant="outline" 
                      className="w-full mt-4"
                      onClick={() => setActiveTab('courses')}
                    >
                      View All Courses
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>
              
              {/* Recent Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {earnedAchievements.slice(0, 4).map((achievement) => (
                      <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`p-2 rounded-lg ${
                          achievement.rarity === 'legendary' ? 'bg-yellow-100' :
                          achievement.rarity === 'epic' ? 'bg-purple-100' :
                          achievement.rarity === 'rare' ? 'bg-blue-100' : 'bg-gray-100'
                        }`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                          <p className="text-sm text-gray-600">{achievement.description}</p>
                        </div>
                        <Badge className={getRarityColor(achievement.rarity)}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={() => setActiveTab('achievements')}
                  >
                    View All Achievements
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
        
        {/* Course Progress Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <select 
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Courses</option>
                  <option value="active">Active Courses</option>
                  <option value="completed">Completed Courses</option>
                </select>
                
                <label className="flex items-center space-x-2">
                  <input 
                    type="checkbox"
                    checked={showCompletedCourses}
                    onChange={(e) => setShowCompletedCourses(e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Show completed courses</span>
                </label>
              </div>
            </div>
            
            {/* Active Courses */}
            {activeCourses.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Courses</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {activeCourses.map((course) => (
                    <Card key={course.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg">{course.title}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">
                              {course.code} • {course.instructor}
                            </p>
                          </div>
                          <Badge className={`${
                            course.progress >= 80 ? 'bg-green-100 text-green-800' :
                            course.progress >= 60 ? 'bg-blue-100 text-blue-800' :
                            course.progress >= 40 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {course.progress}% Complete
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Course Progress</span>
                            <span>{course.completedUnits}/{course.totalUnits} units</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                              className={`${getProgressColor(course.progress)} h-3 rounded-full transition-all duration-300`}
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="text-center">
                            <p className={`text-lg font-semibold ${getGradeColor(course.grade)}`}>
                              {course.grade}%
                            </p>
                            <p className="text-xs text-gray-600">Current Grade</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-semibold text-gray-900">
                              {formatTimeSpent(course.timeSpent)}
                            </p>
                            <p className="text-xs text-gray-600">Time Spent</p>
                          </div>
                          <div className="text-center">
                            <p className="text-lg font-semibold text-gray-900">
                              {new Date(course.lastAccessed).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-gray-600">Last Accessed</p>
                          </div>
                        </div>
                        
                        {/* Next Deadline */}
                        {course.nextDeadline && (
                          <div className={`p-3 rounded-lg mb-4 ${
                            getDeadlineUrgency(course.nextDeadline.date) === 'overdue' ? 'bg-red-50 border border-red-200' :
                            getDeadlineUrgency(course.nextDeadline.date) === 'urgent' ? 'bg-orange-50 border border-orange-200' :
                            getDeadlineUrgency(course.nextDeadline.date) === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
                            'bg-blue-50 border border-blue-200'
                          }`}>
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-gray-900">{course.nextDeadline.title}</p>
                                <p className="text-sm text-gray-600 capitalize">{course.nextDeadline.type}</p>
                              </div>
                              <div className="text-right">
                                <p className={`text-sm font-medium ${
                                  getDeadlineUrgency(course.nextDeadline.date) === 'overdue' ? 'text-red-600' :
                                  getDeadlineUrgency(course.nextDeadline.date) === 'urgent' ? 'text-orange-600' :
                                  getDeadlineUrgency(course.nextDeadline.date) === 'warning' ? 'text-yellow-600' :
                                  'text-blue-600'
                                }`}>
                                  {getTimeUntilDeadline(course.nextDeadline.date)}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {new Date(course.nextDeadline.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Recent Activity */}
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Recent Activity</h4>
                          <div className="space-y-2">
                            {course.recentActivity.slice(0, 3).map((activity, index) => (
                              <div key={index} className="flex items-center justify-between text-sm">
                                <div className="flex items-center space-x-2">
                                  {activity.type === 'quiz' && <HelpCircle className="h-4 w-4 text-blue-500" />}
                                  {activity.type === 'assignment' && <FileText className="h-4 w-4 text-green-500" />}
                                  {activity.type === 'unit' && <BookOpen className="h-4 w-4 text-purple-500" />}
                                  <span className="text-gray-700">{activity.title}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {activity.score && (
                                    <span className={`font-medium ${getGradeColor(activity.score)}`}>
                                      {activity.score}%
                                    </span>
                                  )}
                                  {activity.completed && (
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                  )}
                                  <span className="text-gray-500">{activity.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <Button className="w-full">
                            Continue Learning
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
            
            {/* Completed Courses */}
            {showCompletedCourses && completedCourses.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Completed Courses</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {completedCourses.map((course) => (
                    <Card key={course.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base">{course.title}</CardTitle>
                            <p className="text-sm text-gray-600 mt-1">
                              {course.code} • {course.instructor}
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Completed
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="text-center">
                            <p className={`text-xl font-bold ${getGradeColor(course.grade)}`}>
                              {course.grade}%
                            </p>
                            <p className="text-xs text-gray-600">Final Grade</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xl font-bold text-gray-900">
                              {formatTimeSpent(course.timeSpent)}
                            </p>
                            <p className="text-xs text-gray-600">Total Time</p>
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <p className="text-sm text-gray-600">Completed on</p>
                          <p className="font-medium text-gray-900">
                            {new Date(course.completedDate).toLocaleDateString()}
                          </p>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <Button variant="outline" className="w-full">
                            <Eye className="mr-2 h-4 w-4" />
                            Review Course
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            {/* Achievement Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-yellow-100 rounded-lg inline-block mb-3">
                    <Trophy className="h-8 w-8 text-yellow-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{earnedAchievements.length}</p>
                  <p className="text-sm text-gray-600">Achievements Earned</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-purple-100 rounded-lg inline-block mb-3">
                    <Crown className="h-8 w-8 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {earnedAchievements.filter(a => a.rarity === 'legendary').length}
                  </p>
                  <p className="text-sm text-gray-600">Legendary</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-blue-100 rounded-lg inline-block mb-3">
                    <Gem className="h-8 w-8 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {earnedAchievements.filter(a => a.rarity === 'epic').length}
                  </p>
                  <p className="text-sm text-gray-600">Epic</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="text-center p-6">
                  <div className="p-3 bg-green-100 rounded-lg inline-block mb-3">
                    <Star className="h-8 w-8 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {Math.round((earnedAchievements.length / achievements.length) * 100)}%
                  </p>
                  <p className="text-sm text-gray-600">Completion Rate</p>
                </CardContent>
              </Card>
            </div>
            
            {/* Earned Achievements */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Earned Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {earnedAchievements.map((achievement) => (
                  <Card key={achievement.id} className="relative overflow-hidden">
                    <div className={`absolute top-0 right-0 w-16 h-16 ${
                      achievement.rarity === 'legendary' ? 'bg-gradient-to-br from-yellow-400 to-orange-500' :
                      achievement.rarity === 'epic' ? 'bg-gradient-to-br from-purple-400 to-pink-500' :
                      achievement.rarity === 'rare' ? 'bg-gradient-to-br from-blue-400 to-indigo-500' :
                      'bg-gradient-to-br from-gray-400 to-gray-500'
                    } transform rotate-45 translate-x-6 -translate-y-6`} />
                    
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`p-3 rounded-lg ${
                          achievement.rarity === 'legendary' ? 'bg-yellow-100' :
                          achievement.rarity === 'epic' ? 'bg-purple-100' :
                          achievement.rarity === 'rare' ? 'bg-blue-100' : 'bg-gray-100'
                        }`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                          <div className="flex items-center justify-between mt-3">
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {achievement.rarity}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              Earned {new Date(achievement.earnedDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Available Achievements */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableAchievements.map((achievement) => (
                  <Card key={achievement.id} className="opacity-75">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-gray-100 rounded-lg">
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{achievement.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                          <div className="flex items-center justify-between mt-3">
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {achievement.rarity}
                            </Badge>
                            <span className="text-xs text-gray-500">Not earned</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Study Time Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Study Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {studyAnalytics.weeklyHours.map((hours, index) => {
                      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                      const maxHours = Math.max(...studyAnalytics.weeklyHours);
                      return (
                        <div key={index} className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-600 w-8">{days[index]}</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-3">
                            <div 
                              className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${(hours / maxHours) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900 w-8">{hours}h</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Subject Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {studyAnalytics.subjectDistribution.map((subject, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${
                            index === 0 ? 'bg-blue-500' :
                            index === 1 ? 'bg-green-500' :
                            index === 2 ? 'bg-yellow-500' :
                            index === 3 ? 'bg-purple-500' : 'bg-red-500'
                          }`} />
                          <span className="text-sm font-medium text-gray-900">{subject.subject}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-gray-900">{subject.hours}h</span>
                          <span className="text-xs text-gray-500 ml-2">({subject.percentage}%)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Performance Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Quiz Scores</h4>
                    <div className="space-y-2">
                      {studyAnalytics.performanceTrends.quizzes.map((score, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Week {index + 1}</span>
                          <span className={`font-medium ${getGradeColor(score)}`}>{score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Assignment Scores</h4>
                    <div className="space-y-2">
                      {studyAnalytics.performanceTrends.assignments.map((score, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Week {index + 1}</span>
                          <span className={`font-medium ${getGradeColor(score)}`}>{score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Overall Performance</h4>
                    <div className="space-y-2">
                      {studyAnalytics.performanceTrends.overall.map((score, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Week {index + 1}</span>
                          <span className={`font-medium ${getGradeColor(score)}`}>{score}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Study Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Study Insights</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Improving Performance</h4>
                        <p className="text-sm text-gray-600">Your quiz scores have improved by 18% over the last month.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Clock className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Optimal Study Time</h4>
                        <p className="text-sm text-gray-600">You're most productive on Fridays with an average of 18 hours.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Target className="h-5 w-5 text-yellow-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">Focus Area</h4>
                        <p className="text-sm text-gray-600">Consider spending more time on Database Systems to improve your grade.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Study Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">Weekly Study Goal</span>
                        <span className="text-sm text-gray-600">85/100 hours</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">Grade Target</span>
                        <span className="text-sm text-gray-600">87.5/90%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '97%' }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">Course Completion</span>
                        <span className="text-sm text-gray-600">2/5 courses</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '40%' }} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}