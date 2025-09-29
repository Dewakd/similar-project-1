import React, { useState } from 'react';
import { Search, Filter, Star, Users, Clock, BookOpen, Play, Heart, Share2, ChevronRight, Award, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Select } from '../../../components/ui/Select';

// Mock data for courses
interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructor: {
    id: string;
    name: string;
    avatar: string;
    title: string;
    rating: number;
  };
  thumbnail: string;
  price: number;
  originalPrice?: number;
  rating: number;
  totalRatings: number;
  enrolledStudents: number;
  totalUnits: number;
  estimatedDuration: string;
  lastUpdated: string;
  tags: string[];
  isEnrolled: boolean;
  isFavorite: boolean;
  completionRate?: number;
  certificate: boolean;
  level: string;
  language: string;
  prerequisites: string[];
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Complete React Developer Course',
    description: 'Master React.js from basics to advanced concepts including hooks, context, and modern patterns',
    shortDescription: 'Learn React.js from scratch and build modern web applications',
    category: 'Web Development',
    difficulty: 'beginner',
    instructor: {
      id: '1',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20instructor%20avatar&image_size=square',
      title: 'Senior Frontend Developer',
      rating: 4.9
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20react%20development%20course%20thumbnail%20with%20blue%20gradient&image_size=landscape_4_3',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.8,
    totalRatings: 2847,
    enrolledStudents: 15420,
    totalUnits: 24,
    estimatedDuration: '12 weeks',
    lastUpdated: '2024-02-15',
    tags: ['React', 'JavaScript', 'Frontend', 'Hooks'],
    isEnrolled: false,
    isFavorite: false,
    certificate: true,
    level: 'Beginner to Advanced',
    language: 'English',
    prerequisites: ['Basic HTML/CSS', 'JavaScript fundamentals']
  },
  {
    id: '2',
    title: 'Advanced JavaScript Mastery',
    description: 'Deep dive into advanced JavaScript concepts, design patterns, and modern ES6+ features',
    shortDescription: 'Master advanced JavaScript concepts and modern programming patterns',
    category: 'Programming',
    difficulty: 'advanced',
    instructor: {
      id: '2',
      name: 'Prof. Michael Chen',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20male%20instructor%20avatar%20asian&image_size=square',
      title: 'JavaScript Expert & Author',
      rating: 4.9
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=advanced%20javascript%20programming%20course%20with%20dark%20theme&image_size=landscape_4_3',
    price: 149.99,
    rating: 4.9,
    totalRatings: 1256,
    enrolledStudents: 8934,
    totalUnits: 18,
    estimatedDuration: '8 weeks',
    lastUpdated: '2024-02-10',
    tags: ['JavaScript', 'ES6+', 'Design Patterns', 'Advanced'],
    isEnrolled: true,
    isFavorite: true,
    completionRate: 65,
    certificate: true,
    level: 'Advanced',
    language: 'English',
    prerequisites: ['Intermediate JavaScript', 'DOM manipulation']
  },
  {
    id: '3',
    title: 'Python for Data Science',
    description: 'Complete guide to data analysis, visualization, and machine learning with Python',
    shortDescription: 'Learn data science with Python from basics to machine learning',
    category: 'Data Science',
    difficulty: 'intermediate',
    instructor: {
      id: '3',
      name: 'Dr. Emily Rodriguez',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20data%20scientist%20avatar&image_size=square',
      title: 'Data Science Lead',
      rating: 4.8
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=python%20data%20science%20course%20with%20charts%20and%20graphs&image_size=landscape_4_3',
    price: 119.99,
    originalPrice: 179.99,
    rating: 4.7,
    totalRatings: 3421,
    enrolledStudents: 12567,
    totalUnits: 32,
    estimatedDuration: '16 weeks',
    lastUpdated: '2024-02-08',
    tags: ['Python', 'Data Science', 'Machine Learning', 'Pandas'],
    isEnrolled: false,
    isFavorite: true,
    certificate: true,
    level: 'Intermediate',
    language: 'English',
    prerequisites: ['Basic Python', 'Statistics fundamentals']
  },
  {
    id: '4',
    title: 'Mobile App Development with Flutter',
    description: 'Build beautiful cross-platform mobile apps using Flutter and Dart',
    shortDescription: 'Create stunning mobile apps for iOS and Android with Flutter',
    category: 'Mobile Development',
    difficulty: 'intermediate',
    instructor: {
      id: '4',
      name: 'Alex Thompson',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20mobile%20developer%20avatar&image_size=square',
      title: 'Mobile Development Expert',
      rating: 4.7
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=flutter%20mobile%20app%20development%20course%20with%20phone%20mockups&image_size=landscape_4_3',
    price: 99.99,
    rating: 4.6,
    totalRatings: 1876,
    enrolledStudents: 7234,
    totalUnits: 28,
    estimatedDuration: '14 weeks',
    lastUpdated: '2024-02-05',
    tags: ['Flutter', 'Dart', 'Mobile', 'Cross-platform'],
    isEnrolled: false,
    isFavorite: false,
    certificate: true,
    level: 'Intermediate',
    language: 'English',
    prerequisites: ['Basic programming', 'OOP concepts']
  },
  {
    id: '5',
    title: 'Database Design & SQL Mastery',
    description: 'Learn database design principles and master SQL for data management',
    shortDescription: 'Master database design and SQL for efficient data management',
    category: 'Database',
    difficulty: 'beginner',
    instructor: {
      id: '5',
      name: 'Dr. Robert Kim',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20database%20expert%20avatar&image_size=square',
      title: 'Database Architect',
      rating: 4.8
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=database%20design%20course%20with%20data%20visualization&image_size=landscape_4_3',
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.5,
    totalRatings: 2156,
    enrolledStudents: 9876,
    totalUnits: 20,
    estimatedDuration: '10 weeks',
    lastUpdated: '2024-01-28',
    tags: ['SQL', 'Database', 'MySQL', 'PostgreSQL'],
    isEnrolled: false,
    isFavorite: false,
    certificate: true,
    level: 'Beginner to Intermediate',
    language: 'English',
    prerequisites: ['Basic computer skills']
  },
  {
    id: '6',
    title: 'Machine Learning Fundamentals',
    description: 'Introduction to machine learning algorithms and practical applications',
    shortDescription: 'Learn machine learning from basics to practical implementation',
    category: 'AI/Machine Learning',
    difficulty: 'intermediate',
    instructor: {
      id: '6',
      name: 'Dr. Lisa Wang',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20AI%20researcher%20avatar&image_size=square',
      title: 'AI Research Scientist',
      rating: 4.9
    },
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=machine%20learning%20course%20with%20neural%20networks&image_size=landscape_4_3',
    price: 159.99,
    rating: 4.8,
    totalRatings: 1654,
    enrolledStudents: 5432,
    totalUnits: 26,
    estimatedDuration: '12 weeks',
    lastUpdated: '2024-02-12',
    tags: ['Machine Learning', 'AI', 'Python', 'TensorFlow'],
    isEnrolled: false,
    isFavorite: false,
    certificate: true,
    level: 'Intermediate to Advanced',
    language: 'English',
    prerequisites: ['Python programming', 'Statistics', 'Linear algebra']
  }
];

const categoryOptions = [
  { value: 'all', label: 'All Categories' },
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Programming', label: 'Programming' },
  { value: 'Data Science', label: 'Data Science' },
  { value: 'Mobile Development', label: 'Mobile Development' },
  { value: 'Database', label: 'Database' },
  { value: 'AI/Machine Learning', label: 'AI/Machine Learning' }
];

const difficultyOptions = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

const priceOptions = [
  { value: 'all', label: 'All Prices' },
  { value: 'free', label: 'Free' },
  { value: 'under50', label: 'Under $50' },
  { value: 'under100', label: 'Under $100' },
  { value: 'under200', label: 'Under $200' },
  { value: 'over200', label: 'Over $200' }
];

const sortOptions = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'students', label: 'Most Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' }
];

const CourseCatalog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'all' || course.difficulty === difficultyFilter;
    
    let matchesPrice = true;
    if (priceFilter === 'free') matchesPrice = course.price === 0;
    else if (priceFilter === 'under50') matchesPrice = course.price < 50;
    else if (priceFilter === 'under100') matchesPrice = course.price < 100;
    else if (priceFilter === 'under200') matchesPrice = course.price < 200;
    else if (priceFilter === 'over200') matchesPrice = course.price >= 200;
    
    return matchesSearch && matchesCategory && matchesDifficulty && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'students':
        return b.enrolledStudents - a.enrolledStudents;
      case 'newest':
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      case 'price_low':
        return a.price - b.price;
      case 'price_high':
        return b.price - a.price;
      default:
        return 0;
    }
  });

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

  const handleEnroll = (courseId: string) => {
    console.log('Enrolling in course:', courseId);
    // In real app, this would call enrollment API
  };

  const handleFavorite = (courseId: string) => {
    console.log('Toggle favorite:', courseId);
    // In real app, this would update favorites
  };

  const handleShare = (courseId: string) => {
    console.log('Sharing course:', courseId);
    // In real app, this would open share dialog
  };

  const renderCourseCard = (course: Course) => (
    <div key={course.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
      <div className="relative">
        <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {course.originalPrice && (
          <div className="absolute top-3 left-3">
            <Badge variant="error" size="sm">
              {Math.round((1 - course.price / course.originalPrice) * 100)}% OFF
            </Badge>
          </div>
        )}
        
        <div className="absolute top-3 right-3 flex space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="bg-white/80 backdrop-blur-sm"
            onClick={() => handleFavorite(course.id)}
          >
            <Heart className={`h-4 w-4 ${course.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="bg-white/80 backdrop-blur-sm"
            onClick={() => handleShare(course.id)}
          >
            <Share2 className="h-4 w-4 text-gray-600" />
          </Button>
        </div>
        
        {course.isEnrolled && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2">
              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                <span>Progress</span>
                <span>{course.completionRate}%</span>
              </div>
              <Progress value={course.completionRate || 0} className="h-1" />
            </div>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">{course.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{course.shortDescription}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          {getDifficultyBadge(course.difficulty)}
          <Badge variant="outline" size="sm">{course.category}</Badge>
          {course.certificate && (
            <Badge variant="secondary" size="sm">
              <Award className="h-3 w-3 mr-1" />
              Certificate
            </Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-2 mb-3">
          <img 
            src={course.instructor.avatar} 
            alt={course.instructor.name}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-gray-600">{course.instructor.name}</span>
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 text-yellow-500 fill-current" />
            <span className="text-xs text-gray-500">{course.instructor.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{course.enrolledStudents.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <BookOpen className="h-4 w-4" />
              <span>{course.totalUnits} units</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{course.estimatedDuration}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-medium">{course.rating}</span>
              <span className="text-sm text-gray-500">({course.totalRatings.toLocaleString()})</span>
            </div>
          </div>
          
          <div className="text-right">
            {course.originalPrice && (
              <div className="text-sm text-gray-500 line-through">${course.originalPrice}</div>
            )}
            <div className="text-lg font-bold text-gray-900">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {course.isEnrolled ? (
            <Button variant="primary" className="flex-1">
              <Play className="h-4 w-4 mr-2" />
              Continue Learning
            </Button>
          ) : (
            <Button 
              variant="primary" 
              className="flex-1"
              onClick={() => handleEnroll(course.id)}
            >
              Enroll Now
            </Button>
          )}
          <Button variant="outline" size="sm">
            Preview
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-1 mt-3">
          {course.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="outline" size="sm" className="text-xs">
              {tag}
            </Badge>
          ))}
          {course.tags.length > 3 && (
            <Badge variant="outline" size="sm" className="text-xs">
              +{course.tags.length - 3}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Layout variant="default">
      <Header
        title="Course Catalog"
        subtitle="Discover and enroll in courses to advance your skills"
      />

      <Container>
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search courses, instructors, or topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
            
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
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
                <Select
                  options={priceOptions}
                  value={priceFilter}
                  onChange={setPriceFilter}
                  placeholder="Price"
                />
                <Select
                  options={sortOptions}
                  value={sortBy}
                  onChange={setSortBy}
                  placeholder="Sort by"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Featured Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categoryOptions.slice(1).map((category) => {
              const courseCount = mockCourses.filter(c => c.category === category.value).length;
              return (
                <button
                  key={category.value}
                  onClick={() => setCategoryFilter(category.value)}
                  className={`p-4 rounded-lg border text-center hover:shadow-md transition-shadow ${
                    categoryFilter === category.value 
                      ? 'bg-blue-50 border-blue-200 text-blue-700' 
                      : 'bg-white border-gray-200 text-gray-700'
                  }`}
                >
                  <div className="text-sm font-medium">{category.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{courseCount} courses</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {searchTerm ? `Search Results for "${searchTerm}"` : 'All Courses'}
            </h2>
            <p className="text-sm text-gray-600">
              Showing {filteredCourses.length} of {mockCourses.length} courses
            </p>
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <Grid columns={3} gap={6}>
            {filteredCourses.map(renderCourseCard)}
          </Grid>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters to find more courses.
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('all');
                setDifficultyFilter('all');
                setPriceFilter('all');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredCourses.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline">
              Load More Courses
            </Button>
          </div>
        )}
      </Container>
    </Layout>
  );
};

export default CourseCatalog;