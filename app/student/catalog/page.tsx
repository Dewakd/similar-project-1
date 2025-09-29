'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Search, Filter, BookOpen, Clock, Users, Star, Lock, Globe } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  durationHours: number;
  courseType: 'public' | 'password';
  rating: number;
  enrolledStudents: number;
  category: string;
  thumbnail: string;
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'Learn the fundamentals of React including components, state, and props.',
    instructor: 'Dr. Sarah Johnson',
    durationHours: 24,
    courseType: 'public',
    rating: 4.8,
    enrolledStudents: 1250,
    category: 'Frontend Development',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=React%20programming%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '2',
    title: 'Advanced JavaScript Concepts',
    description: 'Deep dive into advanced JavaScript topics including closures, prototypes, and async programming.',
    instructor: 'Prof. Michael Chen',
    durationHours: 36,
    courseType: 'password',
    rating: 4.9,
    enrolledStudents: 890,
    category: 'JavaScript',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript%20programming%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '3',
    title: 'Data Science with Python',
    description: 'Learn data analysis, visualization, and machine learning using Python.',
    instructor: 'Dr. Emily Rodriguez',
    durationHours: 48,
    courseType: 'public',
    rating: 4.7,
    enrolledStudents: 2100,
    category: 'Data Science & Analytics',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20data%20science%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '4',
    title: 'Machine Learning Fundamentals',
    description: 'Introduction to machine learning algorithms and their practical applications.',
    instructor: 'Dr. Alex Kumar',
    durationHours: 40,
    courseType: 'public',
    rating: 4.6,
    enrolledStudents: 1800,
    category: 'Machine Learning & AI',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Machine%20learning%20AI%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '5',
    title: 'iOS App Development with Swift',
    description: 'Build native iOS applications using Swift and Xcode.',
    instructor: 'Prof. Lisa Wang',
    durationHours: 32,
    courseType: 'password',
    rating: 4.7,
    enrolledStudents: 950,
    category: 'Mobile Development',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=iOS%20Swift%20mobile%20development%20course&image_size=landscape_4_3'
  },
  {
    id: '6',
    title: 'Node.js Backend Development',
    description: 'Create scalable backend applications with Node.js and Express.',
    instructor: 'Dr. James Miller',
    durationHours: 28,
    courseType: 'public',
    rating: 4.5,
    enrolledStudents: 1400,
    category: 'Backend Development',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20backend%20development%20course&image_size=landscape_4_3'
  },
  {
    id: '7',
    title: 'Cybersecurity Essentials',
    description: 'Learn fundamental cybersecurity concepts and best practices.',
    instructor: 'Prof. Maria Garcia',
    durationHours: 35,
    courseType: 'public',
    rating: 4.8,
    enrolledStudents: 1100,
    category: 'Cybersecurity',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Cybersecurity%20protection%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '8',
    title: 'UI/UX Design Principles',
    description: 'Master user interface and user experience design fundamentals.',
    instructor: 'Dr. Sophie Brown',
    durationHours: 30,
    courseType: 'public',
    rating: 4.9,
    enrolledStudents: 2200,
    category: 'UI/UX Design',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=UI%20UX%20design%20course%20thumbnail&image_size=landscape_4_3'
  },
  {
    id: '9',
    title: 'Digital Marketing Strategy',
    description: 'Comprehensive guide to digital marketing and social media strategies.',
    instructor: 'Prof. David Lee',
    durationHours: 25,
    courseType: 'password',
    rating: 4.4,
    enrolledStudents: 1600,
    category: 'Digital Marketing',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Digital%20marketing%20strategy%20course&image_size=landscape_4_3'
  },
  {
    id: '10',
    title: 'Blockchain Development',
    description: 'Learn blockchain technology and smart contract development.',
    instructor: 'Dr. Robert Kim',
    durationHours: 42,
    courseType: 'public',
    rating: 4.6,
    enrolledStudents: 800,
    category: 'Blockchain & Cryptocurrency',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Blockchain%20cryptocurrency%20development%20course&image_size=landscape_4_3'
  },
  {
    id: '11',
    title: 'AWS Cloud Architecture',
    description: 'Design and deploy scalable applications on Amazon Web Services.',
    instructor: 'Prof. Jennifer Taylor',
    durationHours: 38,
    courseType: 'public',
    rating: 4.7,
    enrolledStudents: 1300,
    category: 'DevOps & Cloud',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=AWS%20cloud%20architecture%20course&image_size=landscape_4_3'
  },
  {
    id: '12',
    title: 'Unity Game Development',
    description: 'Create 2D and 3D games using Unity game engine.',
    instructor: 'Dr. Mark Wilson',
    durationHours: 45,
    courseType: 'password',
    rating: 4.8,
    enrolledStudents: 1050,
    category: 'Game Development',
    thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Unity%20game%20development%20course&image_size=landscape_4_3'
  }
];

export default function CourseCatalog() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredCourses, setFilteredCourses] = useState<Course[]>(mockCourses);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const categories = [
    'All',
    'JavaScript',
    'Python', 
    'Frontend Development',
    'Backend Development',
    'Data Science & Analytics',
    'Machine Learning & AI',
    'Mobile Development',
    'DevOps & Cloud',
    'Cybersecurity',
    'UI/UX Design',
    'Digital Marketing',
    'Game Development',
    'Blockchain & Cryptocurrency'
  ];

  const getCategoryCount = (category: string) => {
    if (category === 'All') return courses.length;
    return courses.filter(course => course.category === category).length;
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  useEffect(() => {
    let filtered = courses;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    setFilteredCourses(filtered);
  }, [courses, searchTerm, selectedCategory]);

  const handleEnroll = (courseId: string) => {
    // Handle course enrollment
    console.log('Enrolling in course:', courseId);
  };

  const getCourseTypeIcon = (courseType: string) => {
    return courseType === 'public' ? <Globe className="h-4 w-4" /> : <Lock className="h-4 w-4" />;
  };

  const getCourseTypeText = (courseType: string) => {
    return courseType === 'public' ? 'Public' : 'Password Protected';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Catalog</h1>
        <p className="text-gray-600">Discover and enroll in courses to advance your learning journey</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search courses by title, description, or instructor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={clearFilters}
              className="whitespace-nowrap"
              disabled={searchTerm === '' && selectedCategory === 'All'}
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>
        
        {/* Category Filter */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-medium text-gray-700">Filter by Topic</h3>
            {categories.length > 6 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAllCategories(!showAllCategories)}
                className="text-xs"
              >
                {showAllCategories ? 'View Less' : 'View More'}
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {(showAllCategories ? categories : categories.slice(0, 6)).map(category => {
              const count = getCategoryCount(category);
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-300'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Results Summary */}
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>
            Showing {filteredCourses.length} of {courses.length} courses
            {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </span>
          {(searchTerm || selectedCategory !== 'All') && (
            <span className="text-blue-600 font-medium">
              {filteredCourses.length} result{filteredCourses.length !== 1 ? 's' : ''} found
            </span>
          )}
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow duration-200">
            <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start my-2">
                <div className="flex items-center text-sm text-gray-600">
                  {getCourseTypeIcon(course.courseType)}
                  <span className="ml-1">{getCourseTypeText(course.courseType)}</span>
                </div>
              </div>
              <CardTitle className="text-lg">{course.title}</CardTitle>
              <p className="text-sm text-gray-600">by {course.instructor}</p>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                {course.description}
              </p>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {course.durationHours} hours
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {course.enrolledStudents.toLocaleString()}
                </div>
              </div>
              <div className="flex justify-center">
                <Button
                  onClick={() => handleEnroll(course.id)}
                  className="bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 w-full"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Enroll Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
        </div>
      )}
    </div>
  );
}