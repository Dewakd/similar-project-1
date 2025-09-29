import React, { useState } from 'react';
import { Calendar, Download, Filter, TrendingUp, TrendingDown, Users, Clock, BookOpen, Award, Eye, BarChart3, PieChart, LineChart } from 'lucide-react';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Select } from '../../../components/ui/Select';
import { Progress } from '../../../components/ui/Progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Line, PieChart as RechartsPieChart, Cell, AreaChart, Area } from 'recharts';
import { mockCourses, mockEnrollments, mockStudentProgress } from '../../data/mockData';

const CourseAnalytics: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState('course-1');
  const [timeRange, setTimeRange] = useState('30d');
  const [viewType, setViewType] = useState('overview');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalStudents: 156,
      activeStudents: 142,
      completionRate: 78,
      averageProgress: 65,
      totalTimeSpent: 2340, // hours
      averageRating: 4.6,
      totalRevenue: 15600,
      certificatesIssued: 89
    },
    engagement: {
      dailyActiveUsers: [
        { date: '2024-01-01', users: 45 },
        { date: '2024-01-02', users: 52 },
        { date: '2024-01-03', users: 48 },
        { date: '2024-01-04', users: 61 },
        { date: '2024-01-05', users: 55 },
        { date: '2024-01-06', users: 38 },
        { date: '2024-01-07', users: 42 },
      ],
      sessionDuration: [
        { week: 'Week 1', duration: 45 },
        { week: 'Week 2', duration: 52 },
        { week: 'Week 3', duration: 48 },
        { week: 'Week 4', duration: 55 },
      ],
      contentEngagement: [
        { type: 'Video', views: 1250, completion: 85 },
        { type: 'Quiz', attempts: 890, completion: 92 },
        { type: 'Assignment', submissions: 145, completion: 78 },
        { type: 'Reading', views: 980, completion: 65 },
        { type: 'Flashcard', sessions: 560, completion: 88 },
      ]
    },
    performance: {
      gradeDistribution: [
        { grade: 'A', count: 45, percentage: 28.8 },
        { grade: 'B', count: 52, percentage: 33.3 },
        { grade: 'C', count: 38, percentage: 24.4 },
        { grade: 'D', count: 15, percentage: 9.6 },
        { grade: 'F', count: 6, percentage: 3.9 },
      ],
      unitCompletion: [
        { unit: 'Introduction', completion: 98 },
        { unit: 'Fundamentals', completion: 92 },
        { unit: 'Advanced Topics', completion: 78 },
        { unit: 'Projects', completion: 65 },
        { unit: 'Final Assessment', completion: 45 },
      ],
      quizPerformance: [
        { quiz: 'Quiz 1', avgScore: 85, attempts: 156 },
        { quiz: 'Quiz 2', avgScore: 78, attempts: 142 },
        { quiz: 'Quiz 3', avgScore: 82, attempts: 128 },
        { quiz: 'Quiz 4', avgScore: 76, attempts: 115 },
        { quiz: 'Final Quiz', avgScore: 88, attempts: 89 },
      ]
    },
    demographics: {
      ageGroups: [
        { age: '18-24', count: 45, color: '#8884d8' },
        { age: '25-34', count: 62, color: '#82ca9d' },
        { age: '35-44', count: 35, color: '#ffc658' },
        { age: '45-54', count: 12, color: '#ff7300' },
        { age: '55+', count: 2, color: '#8dd1e1' },
      ],
      locations: [
        { country: 'United States', count: 45 },
        { country: 'United Kingdom', count: 28 },
        { country: 'Canada', count: 22 },
        { country: 'Australia', count: 18 },
        { country: 'Germany', count: 15 },
        { country: 'Others', count: 28 },
      ],
      devices: [
        { device: 'Desktop', count: 89, color: '#8884d8' },
        { device: 'Mobile', count: 52, color: '#82ca9d' },
        { device: 'Tablet', count: 15, color: '#ffc658' },
      ]
    }
  };

  const selectedCourseData = mockCourses.find(course => course.id === selectedCourse);
  const courseEnrollments = mockEnrollments.filter(enrollment => enrollment.courseId === selectedCourse);

  const renderOverviewCards = () => (
    <Grid cols={4} gap={6} className="mb-8">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Total Students</p>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.totalStudents}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+12% from last month</span>
            </div>
          </div>
          <div className="p-3 bg-blue-100 rounded-full">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Completion Rate</p>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.completionRate}%</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+5% from last month</span>
            </div>
          </div>
          <div className="p-3 bg-green-100 rounded-full">
            <Award className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Avg. Time Spent</p>
            <p className="text-2xl font-bold text-gray-900">{Math.round(analyticsData.overview.totalTimeSpent / analyticsData.overview.totalStudents)}h</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingDown className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-600">-3% from last month</span>
            </div>
          </div>
          <div className="p-3 bg-purple-100 rounded-full">
            <Clock className="w-6 h-6 text-purple-600" />
          </div>
        </div>
      </Card>
      
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Average Rating</p>
            <p className="text-2xl font-bold text-gray-900">{analyticsData.overview.averageRating}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600">+0.2 from last month</span>
            </div>
          </div>
          <div className="p-3 bg-yellow-100 rounded-full">
            <Award className="w-6 h-6 text-yellow-600" />
          </div>
        </div>
      </Card>
    </Grid>
  );

  const renderEngagementCharts = () => (
    <Grid cols={2} gap={6} className="mb-8">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Active Users</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={analyticsData.engagement.dailyActiveUsers}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="users" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
      
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Engagement</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData.engagement.contentEngagement}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completion" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Grid>
  );

  const renderPerformanceCharts = () => (
    <Grid cols={2} gap={6} className="mb-8">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsPieChart>
            <Pie
              data={analyticsData.performance.gradeDistribution}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="count"
              label={({ grade, percentage }) => `${grade}: ${percentage}%`}
            >
              {analyticsData.performance.gradeDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#6b7280'][index]} />
              ))}
            </Pie>
            <Tooltip />
          </RechartsPieChart>
        </ResponsiveContainer>
      </Card>
      
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Unit Completion Rates</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData.performance.unitCompletion}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="unit" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completion" fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Grid>
  );

  const renderStudentList = () => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Student Performance</h3>
        <div className="flex items-center gap-4">
          <Select value="all" onValueChange={() => {}}>
            <option value="all">All Students</option>
            <option value="struggling">Struggling Students</option>
            <option value="excelling">Excelling Students</option>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-900">Student</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Progress</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Grade</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Time Spent</th>
              <th className="text-left py-3 px-4 font-medium text-gray-900">Last Active</th>
              <th className="text-right py-3 px-4 font-medium text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courseEnrollments.slice(0, 10).map((enrollment, index) => {
              const progress = Math.floor(Math.random() * 100);
              const grade = ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)];
              const timeSpent = Math.floor(Math.random() * 50) + 10;
              
              return (
                <tr key={enrollment.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">
                          {enrollment.studentId.slice(-2)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Student {index + 1}</div>
                        <div className="text-sm text-gray-600">student{index + 1}@email.com</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Progress value={progress} className="flex-1 h-2" />
                      <span className="text-sm text-gray-600 w-12">{progress}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge 
                      variant={grade === 'A' ? 'success' : grade === 'B' ? 'primary' : grade === 'C' ? 'warning' : 'destructive'}
                    >
                      {grade}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-600">{timeSpent}h</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-gray-600">2 hours ago</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );

  const renderDemographics = () => (
    <Grid cols={2} gap={6} className="mb-8">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Age Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsPieChart>
            <Pie
              data={analyticsData.demographics.ageGroups}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="count"
              label={({ age, count }) => `${age}: ${count}`}
            >
              {analyticsData.demographics.ageGroups.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </RechartsPieChart>
        </ResponsiveContainer>
      </Card>
      
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Device Usage</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analyticsData.demographics.devices}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="device" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </Grid>
  );

  return (
    <Layout>
      <Header title="Course Analytics" />
      <Container>
        {/* Controls */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Select value={selectedCourse} onValueChange={setSelectedCourse}>
              {mockCourses.slice(0, 5).map(course => (
                <option key={course.id} value={course.id}>{course.title}</option>
              ))}
            </Select>
            
            <Select value={timeRange} onValueChange={setTimeRange}>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </Select>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewType === 'overview' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setViewType('overview')}
              >
                Overview
              </button>
              <button
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewType === 'engagement' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setViewType('engagement')}
              >
                Engagement
              </button>
              <button
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewType === 'performance' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setViewType('performance')}
              >
                Performance
              </button>
              <button
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewType === 'demographics' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
                onClick={() => setViewType('demographics')}
              >
                Demographics
              </button>
            </div>
            
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Course Info */}
        {selectedCourseData && (
          <Card className="p-6 mb-8">
            <div className="flex items-center gap-4">
              <img
                src={selectedCourseData.thumbnail}
                alt={selectedCourseData.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{selectedCourseData.title}</h2>
                <p className="text-gray-600">{selectedCourseData.description}</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant="secondary">{selectedCourseData.category}</Badge>
                  <Badge variant="outline">{selectedCourseData.difficulty}</Badge>
                  <span className="text-sm text-gray-600">{courseEnrollments.length} enrolled</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Content based on view type */}
        {viewType === 'overview' && (
          <>
            {renderOverviewCards()}
            {renderEngagementCharts()}
            {renderStudentList()}
          </>
        )}
        
        {viewType === 'engagement' && (
          <>
            {renderEngagementCharts()}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Duration Trends</h3>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsLineChart data={analyticsData.engagement.sessionDuration}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="duration" stroke="#3b82f6" strokeWidth={2} />
                </RechartsLineChart>
              </ResponsiveContainer>
            </Card>
          </>
        )}
        
        {viewType === 'performance' && (
          <>
            {renderPerformanceCharts()}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quiz Performance Trends</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={analyticsData.performance.quizPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="quiz" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="avgScore" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </>
        )}
        
        {viewType === 'demographics' && (
          <>
            {renderDemographics()}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Geographic Distribution</h3>
              <div className="space-y-4">
                {analyticsData.demographics.locations.map((location, index) => (
                  <div key={location.country} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{location.country}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(location.count / analyticsData.overview.totalStudents) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 w-8">{location.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </>
        )}
      </Container>
    </Layout>
  );
};

export default CourseAnalytics;