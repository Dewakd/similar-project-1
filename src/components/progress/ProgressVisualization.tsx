import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Calendar, Clock, TrendingUp, Award, Target, BookOpen } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Select } from '../ui/Select';
import { mockStudentProgress, mockEnrollments, mockCourses, getStudentStats } from '../../data/mockData';

interface ProgressVisualizationProps {
  studentId: string;
  courseId?: string;
}

interface StudySession {
  date: string;
  timeSpent: number;
  unitsCompleted: number;
  courseName: string;
}

interface WeeklyProgress {
  week: string;
  completed: number;
  target: number;
}

interface CategoryProgress {
  name: string;
  value: number;
  color: string;
}

export const ProgressVisualization: React.FC<ProgressVisualizationProps> = ({
  studentId,
  courseId
}) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'semester'>('month');
  const [viewType, setViewType] = useState<'overview' | 'detailed' | 'analytics'>('overview');

  // Get student data
  const studentStats = getStudentStats(studentId);
  const studentEnrollments = mockEnrollments.filter(e => e.studentId === studentId);
  const studentProgress = mockStudentProgress.filter(p => p.studentId === studentId);

  // Generate mock study sessions data
  const generateStudySessions = (): StudySession[] => {
    const sessions: StudySession[] = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // Simulate study activity (some days have no activity)
      const hasActivity = Math.random() > 0.3;
      if (hasActivity) {
        sessions.push({
          date: date.toISOString().split('T')[0],
          timeSpent: Math.floor(Math.random() * 120) + 30, // 30-150 minutes
          unitsCompleted: Math.floor(Math.random() * 3), // 0-2 units
          courseName: 'React Development'
        });
      }
    }
    
    return sessions;
  };

  // Generate weekly progress data
  const generateWeeklyProgress = (): WeeklyProgress[] => {
    return [
      { week: 'Week 1', completed: 3, target: 4 },
      { week: 'Week 2', completed: 4, target: 4 },
      { week: 'Week 3', completed: 2, target: 4 },
      { week: 'Week 4', completed: 5, target: 4 },
      { week: 'Week 5', completed: 3, target: 4 },
      { week: 'Week 6', completed: 4, target: 4 }
    ];
  };

  // Generate category progress data
  const generateCategoryProgress = (): CategoryProgress[] => {
    return [
      { name: 'Videos', value: 65, color: '#3B82F6' },
      { name: 'Quizzes', value: 80, color: '#10B981' },
      { name: 'Assignments', value: 45, color: '#F59E0B' },
      { name: 'Reading', value: 70, color: '#8B5CF6' },
      { name: 'Flashcards', value: 90, color: '#EF4444' }
    ];
  };

  const studySessions = generateStudySessions();
  const weeklyProgress = generateWeeklyProgress();
  const categoryProgress = generateCategoryProgress();

  // Calculate streaks and achievements
  const calculateStreak = () => {
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;
    
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const hasActivity = studySessions.some(session => session.date === dateStr);
      
      if (hasActivity) {
        tempStreak++;
        if (i === 0) currentStreak = tempStreak;
      } else {
        maxStreak = Math.max(maxStreak, tempStreak);
        tempStreak = 0;
      }
    }
    
    return { current: currentStreak, max: Math.max(maxStreak, tempStreak) };
  };

  const streak = calculateStreak();
  const totalStudyTime = studySessions.reduce((sum, session) => sum + session.timeSpent, 0);
  const averageSessionTime = studySessions.length > 0 ? Math.round(totalStudyTime / studySessions.length) : 0;

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {studentStats.enrolledCourses}
              </div>
              <div className="text-sm text-gray-600">Enrolled Courses</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Target className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {studentStats.averageProgress}%
              </div>
              <div className="text-sm text-gray-600">Avg Progress</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {Math.round(studentStats.totalHoursStudied)}h
              </div>
              <div className="text-sm text-gray-600">Study Time</div>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {streak.current}
              </div>
              <div className="text-sm text-gray-600">Day Streak</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Study Activity Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Study Activity</h3>
          <Select
            value={timeRange}
            onValueChange={(value) => setTimeRange(value as any)}
            options={[
              { value: 'week', label: 'Last Week' },
              { value: 'month', label: 'Last Month' },
              { value: 'semester', label: 'This Semester' }
            ]}
          />
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={studySessions.slice(-14)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                formatter={(value, name) => [
                  name === 'timeSpent' ? `${value} minutes` : value,
                  name === 'timeSpent' ? 'Study Time' : 'Units Completed'
                ]}
              />
              <Bar dataKey="timeSpent" fill="#3B82F6" name="timeSpent" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Progress by Category */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Progress by Content Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryProgress}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryProgress.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="space-y-3">
            {categoryProgress.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {category.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">{category.value}%</span>
                  <Badge 
                    variant={category.value >= 80 ? 'success' : category.value >= 60 ? 'warning' : 'secondary'}
                    size="sm"
                  >
                    {category.value >= 80 ? 'Excellent' : category.value >= 60 ? 'Good' : 'Needs Work'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );

  const renderDetailed = () => (
    <div className="space-y-6">
      {/* Weekly Progress Comparison */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Progress vs Target</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="completed" fill="#10B981" name="Completed" />
              <Bar dataKey="target" fill="#E5E7EB" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Study Patterns */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Study Patterns</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {averageSessionTime}m
            </div>
            <div className="text-sm text-blue-700">Average Session</div>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {streak.max}
            </div>
            <div className="text-sm text-green-700">Longest Streak</div>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-2">
              {studySessions.length}
            </div>
            <div className="text-sm text-purple-700">Total Sessions</div>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {studySessions.slice(-5).reverse().map((session, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-500" />
                <div>
                  <div className="font-medium text-gray-900">
                    {new Date(session.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                  <div className="text-sm text-gray-600">
                    {session.courseName}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-medium text-gray-900">
                  {session.timeSpent}m
                </div>
                <div className="text-sm text-gray-600">
                  {session.unitsCompleted} units
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Performance Trends */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Trends</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="completed" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="target" 
                stroke="#E5E7EB" 
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Insights and Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Insights & Recommendations</h3>
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">Study Consistency</span>
            </div>
            <p className="text-sm text-blue-800">
              You've maintained a {streak.current}-day study streak! Keep up the momentum by studying for at least 30 minutes daily.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-yellow-600" />
              <span className="font-medium text-yellow-900">Focus Areas</span>
            </div>
            <p className="text-sm text-yellow-800">
              Your assignment completion rate is below average. Consider dedicating more time to practical exercises.
            </p>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-green-600" />
              <span className="font-medium text-green-900">Strengths</span>
            </div>
            <p className="text-sm text-green-800">
              Excellent performance on quizzes and flashcard reviews. Your retention rate is above average!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with View Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Progress Analytics</h2>
          <p className="text-gray-600 mt-1">
            Track your learning journey and identify areas for improvement
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={viewType === 'overview' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewType('overview')}
          >
            Overview
          </Button>
          <Button
            variant={viewType === 'detailed' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewType('detailed')}
          >
            Detailed
          </Button>
          <Button
            variant={viewType === 'analytics' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewType('analytics')}
          >
            Analytics
          </Button>
        </div>
      </div>

      {/* Content based on view type */}
      {viewType === 'overview' && renderOverview()}
      {viewType === 'detailed' && renderDetailed()}
      {viewType === 'analytics' && renderAnalytics()}
    </div>
  );
};

export default ProgressVisualization;