import React, { useState } from 'react';
import { Users, BookOpen, GraduationCap, TrendingUp, Clock, CheckCircle, XCircle, Eye, MoreHorizontal, Search, Filter, Plus, Download } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from '../../../components/ui/Dropdown';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';

// Mock data based on ERD structure
const mockStats = {
  totalUsers: 1247,
  totalCourses: 89,
  pendingLecturers: 12,
  activeStudents: 1156,
  completionRate: 78.5,
  monthlyGrowth: 15.2
};

const mockPendingLecturers = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@university.edu',
    employeeId: 'EMP001',
    department: 'Computer Science',
    submissionDate: '2024-01-15',
    qualifications: 'PhD in Computer Science, 10+ years teaching experience',
    status: 'pending_approval'
  },
  {
    id: '2',
    name: 'Prof. Michael Chen',
    email: 'michael.chen@university.edu',
    employeeId: 'EMP002',
    department: 'Mathematics',
    submissionDate: '2024-01-14',
    qualifications: 'PhD in Applied Mathematics, Research publications',
    status: 'pending_approval'
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@university.edu',
    employeeId: 'EMP003',
    department: 'Physics',
    submissionDate: '2024-01-13',
    qualifications: 'PhD in Theoretical Physics, 8 years industry experience',
    status: 'pending_approval'
  }
];

const mockRecentUsers = [
  {
    id: '1',
    name: 'Alice Cooper',
    email: 'alice.cooper@student.edu',
    role: 'student',
    nim: 'STU001',
    joinDate: '2024-01-15',
    status: 'active',
    coursesEnrolled: 3
  },
  {
    id: '2',
    name: 'Bob Wilson',
    email: 'bob.wilson@student.edu',
    role: 'student',
    nim: 'STU002',
    joinDate: '2024-01-14',
    status: 'active',
    coursesEnrolled: 2
  },
  {
    id: '3',
    name: 'Dr. Jane Smith',
    email: 'jane.smith@university.edu',
    role: 'lecturer',
    nim: 'LEC001',
    joinDate: '2024-01-12',
    status: 'active',
    coursesCreated: 5
  }
];

const mockCourses = [
  {
    id: '1',
    title: 'Introduction to Programming',
    lecturer: 'Dr. Jane Smith',
    students: 45,
    status: 'active',
    createdDate: '2024-01-10',
    completionRate: 82
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    lecturer: 'Prof. John Doe',
    students: 38,
    status: 'active',
    createdDate: '2024-01-08',
    completionRate: 75
  },
  {
    id: '3',
    title: 'Web Development Fundamentals',
    lecturer: 'Dr. Sarah Johnson',
    students: 52,
    status: 'draft',
    createdDate: '2024-01-15',
    completionRate: 0
  }
];

const AdminDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [pendingLecturers, setPendingLecturers] = useState(mockPendingLecturers);

  const handleApproveLecturer = (lecturerId: string) => {
    setPendingLecturers(prev => 
      prev.map(lecturer => 
        lecturer.id === lecturerId 
          ? { ...lecturer, status: 'approved' }
          : lecturer
      ).filter(lecturer => lecturer.status === 'pending_approval')
    );
    // In real app, this would make an API call
    alert('Lecturer approved successfully!');
  };

  const handleRejectLecturer = (lecturerId: string) => {
    setPendingLecturers(prev => 
      prev.filter(lecturer => lecturer.id !== lecturerId)
    );
    // In real app, this would make an API call
    alert('Lecturer application rejected.');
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
        title="Admin Dashboard"
        subtitle="Manage users, courses, and platform settings"
        actions={
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        }
      />

      <Container>
        {/* Stats Overview */}
        <Grid columns={4} gap={6} className="mb-8">
          <StatCard
            title="Total Users"
            value={mockStats.totalUsers.toLocaleString()}
            icon={<Users className="h-6 w-6 text-blue-600" />}
            trend="+15.2% from last month"
            trendUp={true}
          />
          <StatCard
            title="Active Courses"
            value={mockStats.totalCourses}
            icon={<BookOpen className="h-6 w-6 text-green-600" />}
            trend="+8 new this month"
            trendUp={true}
          />
          <StatCard
            title="Pending Approvals"
            value={mockStats.pendingLecturers}
            icon={<Clock className="h-6 w-6 text-orange-600" />}
          />
          <StatCard
            title="Completion Rate"
            value={`${mockStats.completionRate}%`}
            icon={<TrendingUp className="h-6 w-6 text-purple-600" />}
            trend="+3.2% from last month"
            trendUp={true}
          />
        </Grid>

        {/* Pending Lecturer Approvals */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Pending Lecturer Approvals</h2>
                <p className="text-sm text-gray-600">Review and approve new lecturer applications</p>
              </div>
              <Badge variant="warning" className="px-3 py-1">
                {pendingLecturers.length} Pending
              </Badge>
            </div>
          </div>
          
          <div className="divide-y">
            {pendingLecturers.length === 0 ? (
              <div className="px-6 py-8 text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">All caught up!</h3>
                <p className="text-gray-600">No pending lecturer approvals at the moment.</p>
              </div>
            ) : (
              pendingLecturers.map((lecturer) => (
                <div key={lecturer.id} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <GraduationCap className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900">{lecturer.name}</h3>
                          <p className="text-sm text-gray-600">{lecturer.email}</p>
                          <p className="text-xs text-gray-500">
                            {lecturer.department} • ID: {lecturer.employeeId} • Applied: {lecturer.submissionDate}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Qualifications:</span> {lecturer.qualifications}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-gray-600 hover:text-gray-900"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleApproveLecturer(lecturer.id)}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="error"
                        size="sm"
                        onClick={() => handleRejectLecturer(lecturer.id)}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <Grid columns={2} gap={6}>
          {/* Recent Users */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Recent Users</h2>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {mockRecentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-600">
                          {user.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={user.role === 'lecturer' ? 'primary' : 'secondary'}
                        size="sm"
                      >
                        {user.role}
                      </Badge>
                      <Dropdown>
                        <DropdownTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownTrigger>
                        <DropdownContent>
                          <DropdownItem>View Profile</DropdownItem>
                          <DropdownItem>Edit User</DropdownItem>
                          <DropdownItem destructive>Deactivate</DropdownItem>
                        </DropdownContent>
                      </Dropdown>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Course Overview */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Course Overview</h2>
                <Button variant="ghost" size="sm">
                  Manage All
                </Button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {mockCourses.map((course) => (
                  <div key={course.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{course.title}</p>
                      <p className="text-xs text-gray-600">
                        by {course.lecturer} • {course.students} students
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={course.status === 'active' ? 'success' : 'warning'}
                        size="sm"
                      >
                        {course.status}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {course.completionRate}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </Layout>
  );
};

export default AdminDashboard;