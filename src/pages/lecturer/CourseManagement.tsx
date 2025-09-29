import React, { useState } from 'react';
import { Search, Filter, Plus, Edit, Eye, MoreVertical, Users, BookOpen, Clock, TrendingUp, Settings, Archive, Copy, Trash2, Download, Upload, BarChart3 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem } from '../../../components/ui/Dropdown';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Select } from '../../../components/ui/Select';

// Mock data for courses
interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'draft' | 'published' | 'archived';
  enrolledStudents: number;
  maxStudents: number;
  completionRate: number;
  totalUnits: number;
  completedUnits: number;
  createdAt: string;
  lastUpdated: string;
  thumbnail: string;
  rating: number;
  totalRatings: number;
  revenue: number;
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to React Development',
    description: 'Learn the fundamentals of React.js and build modern web applications',
    category: 'Web Development',
    difficulty: 'beginner',
    status: 'published',
    enrolledStudents: 45,
    maxStudents: 50,
    completionRate: 78,
    totalUnits: 12,
    completedUnits: 12,
    createdAt: '2024-01-15',
    lastUpdated: '2024-01-20',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20react%20development%20course%20thumbnail%20with%20blue%20gradient&image_size=landscape_4_3',
    rating: 4.8,
    totalRatings: 32,
    revenue: 2250
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    description: 'Master advanced JavaScript concepts including closures, prototypes, and async programming',
    category: 'Programming',
    difficulty: 'advanced',
    status: 'published',
    enrolledStudents: 28,
    maxStudents: 30,
    completionRate: 65,
    totalUnits: 15,
    completedUnits: 15,
    createdAt: '2024-02-01',
    lastUpdated: '2024-02-10',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=advanced%20javascript%20programming%20course%20with%20dark%20theme&image_size=landscape_4_3',
    rating: 4.9,
    totalRatings: 18,
    revenue: 1680
  },
  {
    id: '3',
    title: 'Database Design Fundamentals',
    description: 'Learn how to design efficient and scalable database systems',
    category: 'Database',
    difficulty: 'intermediate',
    status: 'draft',
    enrolledStudents: 0,
    maxStudents: 40,
    completionRate: 0,
    totalUnits: 10,
    completedUnits: 7,
    createdAt: '2024-02-15',
    lastUpdated: '2024-02-18',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=database%20design%20course%20with%20data%20visualization&image_size=landscape_4_3',
    rating: 0,
    totalRatings: 0,
    revenue: 0
  },
  {
    id: '4',
    title: 'Python for Data Science',
    description: 'Complete guide to using Python for data analysis and machine learning',
    category: 'Data Science',
    difficulty: 'intermediate',
    status: 'published',
    enrolledStudents: 67,
    maxStudents: 80,
    completionRate: 72,
    totalUnits: 18,
    completedUnits: 18,
    createdAt: '2024-01-10',
    lastUpdated: '2024-02-05',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=python%20data%20science%20course%20with%20charts%20and%20graphs&image_size=landscape_4_3',
    rating: 4.7,
    totalRatings: 45,
    revenue: 4020
  },
  {
    id: '5',
    title: 'Mobile App Development with Flutter',
    description: 'Build cross-platform mobile applications using Flutter framework',
    category: 'Mobile Development',
    difficulty: 'intermediate',
    status: 'archived',
    enrolledStudents: 23,
    maxStudents: 35,
    completionRate: 85,
    totalUnits: 14,
    completedUnits: 14,
    createdAt: '2023-11-20',
    lastUpdated: '2024-01-05',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=flutter%20mobile%20app%20development%20course%20with%20phone%20mockups&image_size=landscape_4_3',
    rating: 4.6,
    totalRatings: 19,
    revenue: 1380
  }
];

const statusOptions = [
  { value: 'all', label: 'All Courses' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Draft' },
  { value: 'archived', label: 'Archived' }
];

const categoryOptions = [
  { value: 'all', label: 'All Categories' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Programming', label: 'Programming' },
  { value: 'Database', label: 'Database' },
  { value: 'Data Science', label: 'Data Science' },
  { value: 'Mobile Development', label: 'Mobile Development' }
];

const difficultyOptions = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

const CourseManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || course.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'all' || course.difficulty === difficultyFilter;
    
    return matchesSearch && matchesStatus && matchesCategory && matchesDifficulty;
  });

  const getStatusBadge = (status: Course['status']) => {
    const variants = {
      published: 'success',
      draft: 'warning',
      archived: 'secondary'
    } as const;
    
    return (
      <Badge variant={variants[status]} size="sm">
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getDifficultyBadge = (difficulty: Course['difficulty']) => {
    const variants = {
      beginner: 'success',
      intermediate: 'warning',
      advanced: 'error'
    } as const;
    
    return (
      <Badge variant={variants[difficulty]} size="sm">
        {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
      </Badge>
    );
  };

  const handleCourseAction = (action: string, courseId: string) => {
    console.log(`${action} course:`, courseId);
    // In real app, this would call appropriate API endpoints
  };

  const renderCourseCard = (course: Course) => (
    <div key={course.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{course.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
          </div>
          
          <Dropdown>
            <DropdownTrigger>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownTrigger>
            <DropdownContent>
              <DropdownItem onClick={() => handleCourseAction('view', course.id)}>
                <Eye className="h-4 w-4 mr-2" />
                View Course
              </DropdownItem>
              <DropdownItem onClick={() => handleCourseAction('edit', course.id)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Course
              </DropdownItem>
              <DropdownItem onClick={() => handleCourseAction('analytics', course.id)}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </DropdownItem>
              <DropdownItem onClick={() => handleCourseAction('settings', course.id)}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </DropdownItem>
              <DropdownItem onClick={() => handleCourseAction('duplicate', course.id)}>
                <Copy className="h-4 w-4 mr-2" />
                Duplicate
              </DropdownItem>
              <DropdownItem onClick={() => handleCourseAction('export', course.id)}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </DropdownItem>
              {course.status === 'published' && (
                <DropdownItem onClick={() => handleCourseAction('archive', course.id)}>
                  <Archive className="h-4 w-4 mr-2" />
                  Archive
                </DropdownItem>
              )}
              <DropdownItem 
                onClick={() => handleCourseAction('delete', course.id)}
                className="text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownItem>
            </DropdownContent>
          </Dropdown>
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          {getStatusBadge(course.status)}
          {getDifficultyBadge(course.difficulty)}
          <Badge variant="outline" size="sm">{course.category}</Badge>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">{course.enrolledStudents}/{course.maxStudents}</span>
              </div>
              <div className="flex items-center space-x-1">
                <BookOpen className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">{course.totalUnits} units</span>
              </div>
            </div>
            {course.status === 'published' && (
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">${course.revenue}</div>
                <div className="text-xs text-gray-500">revenue</div>
              </div>
            )}
          </div>
          
          {course.status === 'published' && (
            <div>
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Completion Rate</span>
                <span>{course.completionRate}%</span>
              </div>
              <Progress value={course.completionRate} className="h-2" />
            </div>
          )}
          
          {course.status === 'draft' && (
            <div>
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Course Progress</span>
                <span>{course.completedUnits}/{course.totalUnits} units</span>
              </div>
              <Progress value={(course.completedUnits / course.totalUnits) * 100} className="h-2" />
            </div>
          )}
          
          {course.rating > 0 && (
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-1">
                <span className="text-yellow-500">★</span>
                <span className="font-medium">{course.rating}</span>
                <span className="text-gray-500">({course.totalRatings})</span>
              </div>
              <span className="text-xs text-gray-500">
                Updated {new Date(course.lastUpdated).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex space-x-2 mt-4">
          <Button 
            variant="primary" 
            size="sm" 
            className="flex-1"
            onClick={() => handleCourseAction('view', course.id)}
          >
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1"
            onClick={() => handleCourseAction('edit', course.id)}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>
    </div>
  );

  const renderCourseList = (course: Course) => (
    <div key={course.id} className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center space-x-6">
        <div className="w-24 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-1">{course.description}</p>
              
              <div className="flex items-center space-x-2 mb-2">
                {getStatusBadge(course.status)}
                {getDifficultyBadge(course.difficulty)}
                <Badge variant="outline" size="sm">{course.category}</Badge>
              </div>
            </div>
            
            <Dropdown>
              <DropdownTrigger>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownTrigger>
              <DropdownContent>
                <DropdownItem onClick={() => handleCourseAction('view', course.id)}>
                  <Eye className="h-4 w-4 mr-2" />
                  View Course
                </DropdownItem>
                <DropdownItem onClick={() => handleCourseAction('edit', course.id)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Course
                </DropdownItem>
                <DropdownItem onClick={() => handleCourseAction('analytics', course.id)}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </DropdownItem>
                <DropdownItem onClick={() => handleCourseAction('settings', course.id)}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownItem>
                <DropdownItem onClick={() => handleCourseAction('duplicate', course.id)}>
                  <Copy className="h-4 w-4 mr-2" />
                  Duplicate
                </DropdownItem>
                <DropdownItem onClick={() => handleCourseAction('export', course.id)}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </DropdownItem>
                {course.status === 'published' && (
                  <DropdownItem onClick={() => handleCourseAction('archive', course.id)}>
                    <Archive className="h-4 w-4 mr-2" />
                    Archive
                  </DropdownItem>
                )}
                <DropdownItem 
                  onClick={() => handleCourseAction('delete', course.id)}
                  className="text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownItem>
              </DropdownContent>
            </Dropdown>
          </div>
          
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">{course.enrolledStudents}/{course.maxStudents}</span>
            </div>
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">{course.totalUnits} units</span>
            </div>
            {course.status === 'published' && (
              <>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">{course.completionRate}% completion</span>
                </div>
                <div className="text-right">
                  <span className="font-medium text-gray-900">${course.revenue}</span>
                  <span className="text-gray-500 ml-1">revenue</span>
                </div>
              </>
            )}
            {course.status === 'draft' && (
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">{course.completedUnits}/{course.totalUnits} completed</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout variant="default">
      <Header
        title="Course Management"
        subtitle={`Manage your ${mockCourses.length} courses`}
        actions={
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Course
          </Button>
        }
      />

      <Container>
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              <Select
                options={statusOptions}
                value={statusFilter}
                onChange={setStatusFilter}
                placeholder="Status"
              />
              <Select
                options={categoryOptions}
                value={categoryFilter}
                onChange={setCategoryFilter}
                placeholder="Category"
              />
              <Select
                options={difficultyOptions}
                value={difficultyFilter}
                onChange={setDifficultyFilter}
                placeholder="Difficulty"
              />
              
              <div className="flex space-x-2">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  Grid
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  List
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Course Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{mockCourses.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Published</p>
                <p className="text-2xl font-bold text-green-600">
                  {mockCourses.filter(c => c.status === 'published').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-purple-600">
                  {mockCourses.reduce((sum, course) => sum + course.enrolledStudents, 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-yellow-600">
                  ${mockCourses.reduce((sum, course) => sum + course.revenue, 0)}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredCourses.length} of {mockCourses.length} courses
          </p>
        </div>

        {/* Course Grid/List */}
        {viewMode === 'grid' ? (
          <Grid columns={3} gap={6}>
            {filteredCourses.map(renderCourseCard)}
          </Grid>
        ) : (
          <div className="space-y-4">
            {filteredCourses.map(renderCourseList)}
          </div>
        )}

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all' || difficultyFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Get started by creating your first course'}
            </p>
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Course
            </Button>
          </div>
        )}
      </Container>
    </Layout>
  );
};

export default CourseManagement;