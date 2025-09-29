import React, { useState } from 'react';
import { BookOpen, Play, Clock, CheckCircle, Star, TrendingUp, Target, Award, Search, Filter, Calendar, MessageSquare, Brain, Zap } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';

// Mock data based on ERD structure
const mockStudentStats = {
  enrolledCourses: 4,
  completedCourses: 2,
  totalProgress: 68,
  streakDays: 7,
  totalPoints: 1250,
  rank: 15
};

const mockEnrolledCourses = [
  {
    id: '1',
    title: 'Introduction to Programming',
    lecturer: 'Dr. Jane Smith',
    description: 'Learn the fundamentals of programming using Python',
    progress: 75,
    totalUnits: 12,
    completedUnits: 9,
    nextUnit: 'Functions and Modules',
    estimatedTime: '2 hours',
    difficulty: 'Beginner',
    category: 'Programming',
    rating: 4.8,
    enrollmentDate: '2024-01-10',
    lastAccessed: '2024-01-15',
    status: 'in_progress'
  },
  {
    id: '2',
    title: 'Web Development Fundamentals',
    lecturer: 'Prof. Michael Chen',
    description: 'Build modern web applications with HTML, CSS, and JavaScript',
    progress: 45,
    totalUnits: 10,
    completedUnits: 4,
    nextUnit: 'CSS Grid and Flexbox',
    estimatedTime: '1.5 hours',
    difficulty: 'Intermediate',
    category: 'Web Development',
    rating: 4.6,
    enrollmentDate: '2024-01-08',
    lastAccessed: '2024-01-14',
    status: 'in_progress'
  },
  {
    id: '3',
    title: 'Database Design',
    lecturer: 'Dr. Sarah Johnson',
    description: 'Learn to design efficient and scalable databases',
    progress: 100,
    totalUnits: 8,
    completedUnits: 8,
    nextUnit: null,
    estimatedTime: null,
    difficulty: 'Intermediate',
    category: 'Database',
    rating: 4.9,
    enrollmentDate: '2024-01-05',
    lastAccessed: '2024-01-12',
    status: 'completed'
  },
  {
    id: '4',
    title: 'Data Structures and Algorithms',
    lecturer: 'Prof. John Doe',
    description: 'Master fundamental computer science concepts',
    progress: 20,
    totalUnits: 15,
    completedUnits: 3,
    nextUnit: 'Arrays and Linked Lists',
    estimatedTime: '3 hours',
    difficulty: 'Advanced',
    category: 'Computer Science',
    rating: 4.7,
    enrollmentDate: '2024-01-12',
    lastAccessed: '2024-01-13',
    status: 'in_progress'
  }
];

const mockRecommendedCourses = [
  {
    id: '5',
    title: 'Machine Learning Basics',
    lecturer: 'Dr. Emily Rodriguez',
    description: 'Introduction to ML concepts and practical applications',
    difficulty: 'Advanced',
    category: 'AI/ML',
    rating: 4.8,
    students: 127,
    duration: '8 weeks',
    price: 'Free',
    tags: ['Python', 'AI', 'Data Science']
  },
  {
    id: '6',
    title: 'Mobile App Development',
    lecturer: 'Prof. David Kim',
    description: 'Build native mobile apps for iOS and Android',
    difficulty: 'Intermediate',
    category: 'Mobile Development',
    rating: 4.5,
    students: 89,
    duration: '10 weeks',
    price: 'Free',
    tags: ['React Native', 'Flutter', 'Mobile']
  },
  {
    id: '7',
    title: 'Cloud Computing Fundamentals',
    lecturer: 'Dr. Lisa Wang',
    description: 'Learn cloud platforms and deployment strategies',
    difficulty: 'Intermediate',
    category: 'Cloud Computing',
    rating: 4.6,
    students: 156,
    duration: '6 weeks',
    price: 'Free',
    tags: ['AWS', 'Azure', 'DevOps']
  }
];

const mockUpcomingDeadlines = [
  {
    id: '1',
    title: 'Programming Assignment 3',
    course: 'Introduction to Programming',
    dueDate: '2024-01-20',
    type: 'assignment',
    status: 'pending'
  },
  {
    id: '2',
    title: 'Web Development Quiz',
    course: 'Web Development Fundamentals',
    dueDate: '2024-01-22',
    type: 'quiz',
    status: 'pending'
  },
  {
    id: '3',
    title: 'Algorithm Analysis Project',
    course: 'Data Structures and Algorithms',
    dueDate: '2024-01-25',
    type: 'project',
    status: 'pending'
  }
];

const mockRecentActivity = [
  {
    id: '1',
    type: 'completion',
    message: 'Completed "Variables and Data Types" in Introduction to Programming',
    timestamp: '2 hours ago',
    points: 50
  },
  {
    id: '2',
    type: 'quiz',
    message: 'Scored 85% on HTML Basics Quiz',
    timestamp: '1 day ago',
    points: 85
  },
  {
    id: '3',
    type: 'achievement',
    message: 'Earned "7-Day Streak" badge',
    timestamp: '2 days ago',
    points: 100
  },
  {
    id: '4',
    type: 'submission',
    message: 'Submitted Database Schema Assignment',
    timestamp: '3 days ago',
    points: 0
  }
];

const StudentDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'completion':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'quiz':
        return <Brain className="h-4 w-4 text-blue-600" />;
      case 'achievement':
        return <Award className="h-4 w-4 text-yellow-600" />;
      case 'submission':
        return <Clock className="h-4 w-4 text-orange-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getDeadlineIcon = (type: string) => {
    switch (type) {
      case 'assignment':
        return <BookOpen className="h-4 w-4 text-blue-600" />;
      case 'quiz':
        return <Brain className="h-4 w-4 text-purple-600" />;
      case 'project':
        return <Target className="h-4 w-4 text-green-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: string;
    trendUp?: boolean;
  }> = ({ title, value, icon, trend, trendUp }) => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className={`text-sm ${trendUp ? 'text-green-600' : 'text-red-600'} flex items-center mt-1`}>
              <TrendingUp className={`h-4 w-4 mr-1 ${!trendUp ? 'rotate-180' : ''}`} />
              {trend}
            </p>
          )}
        </div>
        <div className="p-3 bg-blue-50 rounded-full">
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <Layout variant="dashboard">
      <Header
        title="My Learning Dashboard"
        subtitle="Continue your learning journey and discover new courses"
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              AI Tutor
            </Button>
            <Button variant="primary" size="sm">
              <Search className="h-4 w-4 mr-2" />
              Browse Courses
            </Button>
          </div>
        }
      />

      <Container>
        {/* Stats Overview */}
        <Grid columns={4} gap={6} className="mb-8">
          <StatCard
            title="Enrolled Courses"
            value={mockStudentStats.enrolledCourses}
            icon={<BookOpen className="h-6 w-6 text-blue-600" />}
          />
          <StatCard
            title="Overall Progress"
            value={`${mockStudentStats.totalProgress}%`}
            icon={<TrendingUp className="h-6 w-6 text-green-600" />}
            trend="+12% this week"
            trendUp={true}
          />
          <StatCard
            title="Learning Streak"
            value={`${mockStudentStats.streakDays} days`}
            icon={<Zap className="h-6 w-6 text-yellow-600" />}
            trend="Keep it up!"
            trendUp={true}
          />
          <StatCard
            title="Total Points"
            value={mockStudentStats.totalPoints.toLocaleString()}
            icon={<Award className="h-6 w-6 text-purple-600" />}
            trend="Rank #15"
            trendUp={true}
          />
        </Grid>

        <Grid columns={3} gap={6}>
          {/* My Courses */}
          <div className="col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">My Courses</h2>
                  <div className="flex items-center space-x-3">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="divide-y">
                {mockEnrolledCourses.map((course) => (
                  <div key={course.id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                              <BookOpen className="h-6 w-6 text-white" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-900">{course.title}</h3>
                            <p className="text-sm text-gray-600">by {course.lecturer}</p>
                            <div className="flex items-center space-x-4 mt-2">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-xs text-gray-600">{course.rating}</span>
                              </div>
                              <Badge variant="secondary" size="sm">
                                {course.difficulty}
                              </Badge>
                              <Badge 
                                variant={course.status === 'completed' ? 'success' : 'primary'}
                                size="sm"
                              >
                                {course.status === 'completed' ? 'Completed' : 'In Progress'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>
                              {course.status === 'completed' 
                                ? 'Course Completed!' 
                                : `Next: ${course.nextUnit}`
                              }
                            </span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                          <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                            <span>{course.completedUnits}/{course.totalUnits} units completed</span>
                            {course.estimatedTime && (
                              <span>{course.estimatedTime} remaining</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        {course.status === 'completed' ? (
                          <Button variant="outline" size="sm">
                            <Award className="h-4 w-4 mr-1" />
                            Certificate
                          </Button>
                        ) : (
                          <Button variant="primary" size="sm">
                            <Play className="h-4 w-4 mr-1" />
                            Continue
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Courses */}
            <div className="bg-white rounded-lg shadow-sm border mt-6">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Recommended for You</h2>
                <p className="text-sm text-gray-600">Based on your learning progress and interests</p>
              </div>
              
              <div className="p-6">
                <Grid columns={1} gap={4}>
                  {mockRecommendedCourses.map((course) => (
                    <div key={course.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900">{course.title}</h3>
                          <p className="text-sm text-gray-600">by {course.lecturer}</p>
                          <p className="text-xs text-gray-500 mt-1">{course.description}</p>
                          <div className="flex items-center space-x-4 mt-3">
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-xs text-gray-600">{course.rating}</span>
                            </div>
                            <span className="text-xs text-gray-600">{course.students} students</span>
                            <span className="text-xs text-gray-600">{course.duration}</span>
                            <Badge variant="success" size="sm">{course.price}</Badge>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {course.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" size="sm">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="ml-4">
                          <Button variant="outline" size="sm">
                            Enroll Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </Grid>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {mockUpcomingDeadlines.map((deadline) => (
                    <div key={deadline.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {getDeadlineIcon(deadline.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{deadline.title}</p>
                        <p className="text-xs text-gray-600">{deadline.course}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{deadline.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  View All Deadlines
                </Button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{activity.message}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-500">{activity.timestamp}</span>
                          {activity.points > 0 && (
                            <Badge variant="success" size="sm">
                              +{activity.points} pts
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  View All Activity
                </Button>
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </Layout>
  );
};

export default StudentDashboard;