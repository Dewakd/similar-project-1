import React, { useState } from 'react';
import { BookOpen, Users, TrendingUp, Clock, Plus, Eye, Edit, MoreHorizontal, Search, Filter, BarChart3, FileText, MessageSquare, Calendar } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from '../../../components/ui/Dropdown';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';

// Mock data based on ERD structure
const mockLecturerStats = {
  totalCourses: 5,
  totalStudents: 142,
  avgCompletionRate: 78.5,
  pendingAssignments: 8,
  totalLearningUnits: 45,
  activeDiscussions: 12
};

const mockCourses = [
  {
    id: '1',
    title: 'Introduction to Programming',
    description: 'Learn the fundamentals of programming using Python',
    status: 'active',
    enrolledStudents: 45,
    totalUnits: 12,
    completedUnits: 8,
    completionRate: 67,
    createdDate: '2024-01-10',
    lastUpdated: '2024-01-15',
    category: 'Programming',
    difficulty: 'Beginner'
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    description: 'Advanced concepts in computer science',
    status: 'active',
    enrolledStudents: 38,
    totalUnits: 15,
    completedUnits: 12,
    completionRate: 80,
    createdDate: '2024-01-08',
    lastUpdated: '2024-01-14',
    category: 'Computer Science',
    difficulty: 'Advanced'
  },
  {
    id: '3',
    title: 'Web Development Fundamentals',
    description: 'Build modern web applications',
    status: 'draft',
    enrolledStudents: 0,
    totalUnits: 10,
    completedUnits: 0,
    completionRate: 0,
    createdDate: '2024-01-15',
    lastUpdated: '2024-01-15',
    category: 'Web Development',
    difficulty: 'Intermediate'
  },
  {
    id: '4',
    title: 'Database Design',
    description: 'Learn to design efficient databases',
    status: 'active',
    enrolledStudents: 32,
    totalUnits: 8,
    completedUnits: 6,
    completionRate: 75,
    createdDate: '2024-01-05',
    lastUpdated: '2024-01-12',
    category: 'Database',
    difficulty: 'Intermediate'
  },
  {
    id: '5',
    title: 'Machine Learning Basics',
    description: 'Introduction to ML concepts and applications',
    status: 'active',
    enrolledStudents: 27,
    totalUnits: 20,
    completedUnits: 5,
    completionRate: 25,
    createdDate: '2024-01-01',
    lastUpdated: '2024-01-10',
    category: 'AI/ML',
    difficulty: 'Advanced'
  }
];

const mockRecentActivity = [
  {
    id: '1',
    type: 'submission',
    message: 'New assignment submission from Alice Cooper',
    course: 'Introduction to Programming',
    timestamp: '2 hours ago',
    urgent: true
  },
  {
    id: '2',
    type: 'question',
    message: 'Bob Wilson asked a question in Data Structures',
    course: 'Data Structures and Algorithms',
    timestamp: '4 hours ago',
    urgent: false
  },
  {
    id: '3',
    type: 'completion',
    message: '5 students completed Unit 3 in Web Development',
    course: 'Web Development Fundamentals',
    timestamp: '1 day ago',
    urgent: false
  },
  {
    id: '4',
    type: 'enrollment',
    message: '3 new students enrolled in Database Design',
    course: 'Database Design',
    timestamp: '2 days ago',
    urgent: false
  }
];

const mockUpcomingDeadlines = [
  {
    id: '1',
    title: 'Programming Assignment 3',
    course: 'Introduction to Programming',
    dueDate: '2024-01-20',
    submissions: 32,
    totalStudents: 45,
    status: 'active'
  },
  {
    id: '2',
    title: 'Algorithm Analysis Quiz',
    course: 'Data Structures and Algorithms',
    dueDate: '2024-01-22',
    submissions: 15,
    totalStudents: 38,
    status: 'active'
  },
  {
    id: '3',
    title: 'Database Schema Project',
    course: 'Database Design',
    dueDate: '2024-01-25',
    submissions: 8,
    totalStudents: 32,
    status: 'active'
  }
];

const LecturerDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'submission':
        return <FileText className="h-4 w-4 text-blue-600" />;
      case 'question':
        return <MessageSquare className="h-4 w-4 text-green-600" />;
      case 'completion':
        return <TrendingUp className="h-4 w-4 text-purple-600" />;
      case 'enrollment':
        return <Users className="h-4 w-4 text-orange-600" />;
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
        title="Lecturer Dashboard"
        subtitle="Manage your courses and track student progress"
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Course
            </Button>
          </div>
        }
      />

      <Container>
        {/* Stats Overview */}
        <Grid columns={4} gap={6} className="mb-8">
          <StatCard
            title="Total Courses"
            value={mockLecturerStats.totalCourses}
            icon={<BookOpen className="h-6 w-6 text-blue-600" />}
          />
          <StatCard
            title="Total Students"
            value={mockLecturerStats.totalStudents}
            icon={<Users className="h-6 w-6 text-green-600" />}
            trend="+12 this month"
            trendUp={true}
          />
          <StatCard
            title="Avg Completion"
            value={`${mockLecturerStats.avgCompletionRate}%`}
            icon={<TrendingUp className="h-6 w-6 text-purple-600" />}
            trend="+5.2% from last month"
            trendUp={true}
          />
          <StatCard
            title="Pending Reviews"
            value={mockLecturerStats.pendingAssignments}
            icon={<Clock className="h-6 w-6 text-orange-600" />}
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
                    <div className="relative">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <Input
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                        size="sm"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="divide-y">
                {mockCourses.map((course) => (
                  <div key={course.id} className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <BookOpen className="h-5 w-5 text-blue-600" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-medium text-gray-900">{course.title}</h3>
                            <p className="text-sm text-gray-600">{course.description}</p>
                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-xs text-gray-500">
                                {course.enrolledStudents} students
                              </span>
                              <span className="text-xs text-gray-500">
                                {course.totalUnits} units
                              </span>
                              <Badge 
                                variant={course.status === 'active' ? 'success' : 'warning'}
                                size="sm"
                              >
                                {course.status}
                              </Badge>
                              <Badge variant="secondary" size="sm">
                                {course.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        {course.status === 'active' && (
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                              <span>Course Progress</span>
                              <span>{course.completionRate}%</span>
                            </div>
                            <Progress value={course.completionRate} className="h-2" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Dropdown>
                          <DropdownTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownTrigger>
                          <DropdownContent>
                            <DropdownItem>Manage Students</DropdownItem>
                            <DropdownItem>View Analytics</DropdownItem>
                            <DropdownItem>Export Data</DropdownItem>
                            <DropdownItem>Course Settings</DropdownItem>
                            <DropdownItem destructive>Archive Course</DropdownItem>
                          </DropdownContent>
                        </Dropdown>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity & Upcoming Deadlines */}
          <div className="space-y-6">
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
                        <p className="text-xs text-gray-600">
                          {activity.course} • {activity.timestamp}
                        </p>
                      </div>
                      {activity.urgent && (
                        <Badge variant="error" size="sm">
                          Urgent
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  View All Activity
                </Button>
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {mockUpcomingDeadlines.map((deadline) => (
                    <div key={deadline.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-gray-900">{deadline.title}</h3>
                        <Badge variant="warning" size="sm">
                          <Calendar className="h-3 w-3 mr-1" />
                          {deadline.dueDate}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-3">{deadline.course}</p>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                        <span>Submissions</span>
                        <span>{deadline.submissions}/{deadline.totalStudents}</span>
                      </div>
                      <Progress 
                        value={(deadline.submissions / deadline.totalStudents) * 100} 
                        className="h-2" 
                      />
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  View All Deadlines
                </Button>
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </Layout>
  );
};

export default LecturerDashboard;