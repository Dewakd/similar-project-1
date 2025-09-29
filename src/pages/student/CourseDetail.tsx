import React, { useState } from 'react';
import { ArrowLeft, Play, Star, Users, Clock, BookOpen, Award, Download, Share2, Heart, CheckCircle, Lock, Calendar, Globe, Target, Trophy, MessageCircle, ThumbsUp, Flag } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Tooltip } from '../../../components/ui/Tooltip';

// Mock data for course detail
interface CourseDetail {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructor: {
    id: string;
    name: string;
    avatar: string;
    title: string;
    bio: string;
    rating: number;
    totalStudents: number;
    totalCourses: number;
    yearsExperience: number;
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
  learningObjectives: string[];
  targetAudience: string[];
  courseIncludes: string[];
  units: LearningUnit[];
  reviews: Review[];
  faqs: FAQ[];
}

interface LearningUnit {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment' | 'project';
  duration: string;
  isCompleted: boolean;
  isLocked: boolean;
  resources: number;
}

interface Review {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  isHelpful: boolean;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

const mockCourse: CourseDetail = {
  id: '1',
  title: 'Complete React Developer Course',
  description: 'Master React.js from basics to advanced concepts including hooks, context, and modern patterns. This comprehensive course will take you from a complete beginner to an advanced React developer. You\'ll learn by building real-world projects and understanding the core concepts that make React so powerful.',
  category: 'Web Development',
  difficulty: 'beginner',
  instructor: {
    id: '1',
    name: 'Dr. Sarah Johnson',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20instructor%20avatar&image_size=square',
    title: 'Senior Frontend Developer & React Expert',
    bio: 'Dr. Sarah Johnson is a seasoned frontend developer with over 8 years of experience in React development. She has worked with top tech companies and has taught thousands of students worldwide.',
    rating: 4.9,
    totalStudents: 45000,
    totalCourses: 12,
    yearsExperience: 8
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
  tags: ['React', 'JavaScript', 'Frontend', 'Hooks', 'Context API', 'Redux'],
  isEnrolled: false,
  isFavorite: false,
  certificate: true,
  level: 'Beginner to Advanced',
  language: 'English',
  prerequisites: ['Basic HTML/CSS knowledge', 'JavaScript fundamentals', 'Understanding of ES6+ features'],
  learningObjectives: [
    'Build modern React applications from scratch',
    'Master React Hooks and functional components',
    'Implement state management with Context API and Redux',
    'Create responsive and interactive user interfaces',
    'Deploy React applications to production',
    'Write clean, maintainable, and testable code'
  ],
  targetAudience: [
    'Beginner developers wanting to learn React',
    'Frontend developers looking to upgrade their skills',
    'Full-stack developers needing React expertise',
    'Anyone interested in modern web development'
  ],
  courseIncludes: [
    '24 comprehensive video lessons',
    '15+ hands-on coding exercises',
    '5 real-world projects',
    'Downloadable resources and code samples',
    'Certificate of completion',
    'Lifetime access to course materials',
    'Direct instructor support',
    '30-day money-back guarantee'
  ],
  units: [
    {
      id: '1',
      title: 'Introduction to React',
      description: 'Learn the basics of React, JSX, and component structure',
      type: 'video',
      duration: '45 min',
      isCompleted: false,
      isLocked: false,
      resources: 3
    },
    {
      id: '2',
      title: 'Components and Props',
      description: 'Understanding React components and how to pass data with props',
      type: 'video',
      duration: '60 min',
      isCompleted: false,
      isLocked: false,
      resources: 5
    },
    {
      id: '3',
      title: 'State and Event Handling',
      description: 'Managing component state and handling user interactions',
      type: 'video',
      duration: '75 min',
      isCompleted: false,
      isLocked: false,
      resources: 4
    },
    {
      id: '4',
      title: 'React Hooks Deep Dive',
      description: 'Master useState, useEffect, and custom hooks',
      type: 'video',
      duration: '90 min',
      isCompleted: false,
      isLocked: false,
      resources: 6
    },
    {
      id: '5',
      title: 'Building Your First Project',
      description: 'Create a todo application using React fundamentals',
      type: 'project',
      duration: '2 hours',
      isCompleted: false,
      isLocked: true,
      resources: 8
    }
  ],
  reviews: [
    {
      id: '1',
      user: {
        name: 'Alex Chen',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20male%20asian&image_size=square'
      },
      rating: 5,
      comment: 'Excellent course! Dr. Johnson explains complex concepts in a very clear and understandable way. The projects are practical and really help solidify the learning.',
      date: '2024-02-10',
      helpful: 24,
      isHelpful: false
    },
    {
      id: '2',
      user: {
        name: 'Maria Rodriguez',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20female%20hispanic&image_size=square'
      },
      rating: 5,
      comment: 'This course transformed my understanding of React. The step-by-step approach and real-world examples made learning enjoyable and effective.',
      date: '2024-02-08',
      helpful: 18,
      isHelpful: true
    },
    {
      id: '3',
      user: {
        name: 'David Thompson',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20male%20caucasian&image_size=square'
      },
      rating: 4,
      comment: 'Great content and well-structured. Would have liked more advanced topics, but overall a solid foundation course.',
      date: '2024-02-05',
      helpful: 12,
      isHelpful: false
    }
  ],
  faqs: [
    {
      id: '1',
      question: 'Do I need prior programming experience?',
      answer: 'Basic knowledge of HTML, CSS, and JavaScript is recommended. We provide a quick refresher in the first module.'
    },
    {
      id: '2',
      question: 'How long do I have access to the course?',
      answer: 'You have lifetime access to all course materials, including future updates and additions.'
    },
    {
      id: '3',
      question: 'Is there a certificate upon completion?',
      answer: 'Yes, you will receive a certificate of completion that you can add to your LinkedIn profile or resume.'
    },
    {
      id: '4',
      question: 'Can I get help if I\'m stuck?',
      answer: 'Absolutely! You can ask questions in the course discussion forum, and I personally respond to student queries.'
    }
  ]
};

const CourseDetail: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'instructor' | 'reviews' | 'faq'>('overview');
  const [expandedUnit, setExpandedUnit] = useState<string | null>(null);
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const handleEnroll = () => {
    console.log('Enrolling in course:', mockCourse.id);
    // In real app, this would call enrollment API
  };

  const handleFavorite = () => {
    console.log('Toggle favorite:', mockCourse.id);
    // In real app, this would update favorites
  };

  const handleShare = () => {
    console.log('Sharing course:', mockCourse.id);
    // In real app, this would open share dialog
  };

  const handleReviewHelpful = (reviewId: string) => {
    console.log('Mark review helpful:', reviewId);
    // In real app, this would update review helpfulness
  };

  const getDifficultyBadge = (difficulty: CourseDetail['difficulty']) => {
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

  const getUnitIcon = (type: LearningUnit['type']) => {
    switch (type) {
      case 'video':
        return <Play className="h-4 w-4" />;
      case 'reading':
        return <BookOpen className="h-4 w-4" />;
      case 'quiz':
        return <CheckCircle className="h-4 w-4" />;
      case 'assignment':
        return <Target className="h-4 w-4" />;
      case 'project':
        return <Trophy className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-500 fill-current'
            : i < rating
            ? 'text-yellow-500 fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <Layout variant="default">
      <Container>
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Catalog
          </Button>
        </div>

        {/* Course Header */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden mb-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Course Image */}
            <div className="lg:col-span-1">
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img 
                  src={mockCourse.thumbnail} 
                  alt={mockCourse.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Course Info */}
            <div className="lg:col-span-2 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getDifficultyBadge(mockCourse.difficulty)}
                    <Badge variant="outline" size="sm">{mockCourse.category}</Badge>
                    {mockCourse.certificate && (
                      <Badge variant="secondary" size="sm">
                        <Award className="h-3 w-3 mr-1" />
                        Certificate
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{mockCourse.title}</h1>
                  <p className="text-gray-600 mb-4">{mockCourse.description}</p>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-1">
                      {renderStars(mockCourse.rating)}
                      <span className="font-medium ml-2">{mockCourse.rating}</span>
                      <span className="text-sm text-gray-500">({mockCourse.totalRatings.toLocaleString()} reviews)</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{mockCourse.enrolledStudents.toLocaleString()} students</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{mockCourse.totalUnits} units</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{mockCourse.estimatedDuration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Globe className="h-4 w-4" />
                      <span>{mockCourse.language}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Tooltip content="Add to favorites">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={handleFavorite}
                    >
                      <Heart className={`h-4 w-4 ${mockCourse.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </Button>
                  </Tooltip>
                  <Tooltip content="Share course">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={handleShare}
                    >
                      <Share2 className="h-4 w-4 text-gray-600" />
                    </Button>
                  </Tooltip>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm border mb-6">
              <div className="border-b">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'curriculum', label: 'Curriculum' },
                    { id: 'instructor', label: 'Instructor' },
                    { id: 'reviews', label: 'Reviews' },
                    { id: 'faq', label: 'FAQ' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
              
              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">What you'll learn</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {mockCourse.learningObjectives.map((objective, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{objective}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Prerequisites</h3>
                      <ul className="space-y-2">
                        {mockCourse.prerequisites.map((prereq, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-gray-700">{prereq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Who this course is for</h3>
                      <ul className="space-y-2">
                        {mockCourse.targetAudience.map((audience, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-gray-700">{audience}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                
                {/* Curriculum Tab */}
                {activeTab === 'curriculum' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Course Content ({mockCourse.totalUnits} units)
                    </h3>
                    <div className="space-y-3">
                      {mockCourse.units.map((unit, index) => (
                        <div key={unit.id} className="border rounded-lg">
                          <button
                            onClick={() => setExpandedUnit(expandedUnit === unit.id ? null : unit.id)}
                            className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className={`p-2 rounded-lg ${
                                  unit.isLocked ? 'bg-gray-100' : 'bg-blue-100'
                                }`}>
                                  {unit.isLocked ? (
                                    <Lock className="h-4 w-4 text-gray-500" />
                                  ) : (
                                    getUnitIcon(unit.type)
                                  )}
                                </div>
                                <div>
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium text-gray-900">
                                      {index + 1}. {unit.title}
                                    </span>
                                    {unit.isCompleted && (
                                      <CheckCircle className="h-4 w-4 text-green-500" />
                                    )}
                                  </div>
                                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>{unit.duration}</span>
                                    <span>{unit.resources} resources</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-500">
                                {unit.type.charAt(0).toUpperCase() + unit.type.slice(1)}
                              </div>
                            </div>
                          </button>
                          
                          {expandedUnit === unit.id && (
                            <div className="px-4 pb-4 border-t bg-gray-50">
                              <p className="text-gray-700 mt-3">{unit.description}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Instructor Tab */}
                {activeTab === 'instructor' && (
                  <div>
                    <div className="flex items-start space-x-4 mb-6">
                      <img 
                        src={mockCourse.instructor.avatar} 
                        alt={mockCourse.instructor.name}
                        className="w-16 h-16 rounded-full"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900">{mockCourse.instructor.name}</h3>
                        <p className="text-gray-600 mb-2">{mockCourse.instructor.title}</p>
                        <div className="flex items-center space-x-1 mb-2">
                          {renderStars(mockCourse.instructor.rating)}
                          <span className="font-medium ml-2">{mockCourse.instructor.rating}</span>
                          <span className="text-sm text-gray-500">Instructor Rating</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{mockCourse.instructor.totalStudents.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Students</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{mockCourse.instructor.totalCourses}</div>
                        <div className="text-sm text-gray-600">Courses</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{mockCourse.instructor.yearsExperience}+</div>
                        <div className="text-sm text-gray-600">Years Experience</div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">About the Instructor</h4>
                      <p className="text-gray-700">{mockCourse.instructor.bio}</p>
                    </div>
                  </div>
                )}
                
                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold text-gray-900">Student Reviews</h3>
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          {renderStars(mockCourse.rating)}
                          <span className="font-medium ml-2">{mockCourse.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({mockCourse.totalRatings.toLocaleString()} reviews)</span>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {mockCourse.reviews.map((review) => (
                        <div key={review.id} className="border-b pb-6 last:border-b-0">
                          <div className="flex items-start space-x-3">
                            <img 
                              src={review.user.avatar} 
                              alt={review.user.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <div>
                                  <div className="font-medium text-gray-900">{review.user.name}</div>
                                  <div className="flex items-center space-x-2">
                                    <div className="flex items-center space-x-1">
                                      {renderStars(review.rating)}
                                    </div>
                                    <span className="text-sm text-gray-500">{review.date}</span>
                                  </div>
                                </div>
                              </div>
                              <p className="text-gray-700 mb-3">{review.comment}</p>
                              <div className="flex items-center space-x-4">
                                <button 
                                  onClick={() => handleReviewHelpful(review.id)}
                                  className={`flex items-center space-x-1 text-sm ${
                                    review.isHelpful ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                                  }`}
                                >
                                  <ThumbsUp className="h-4 w-4" />
                                  <span>Helpful ({review.helpful})</span>
                                </button>
                                <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700">
                                  <Flag className="h-4 w-4" />
                                  <span>Report</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* FAQ Tab */}
                {activeTab === 'faq' && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
                    <div className="space-y-3">
                      {mockCourse.faqs.map((faq) => (
                        <div key={faq.id} className="border rounded-lg">
                          <button
                            onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                            className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium text-gray-900">{faq.question}</span>
                              <div className={`transform transition-transform ${
                                expandedFAQ === faq.id ? 'rotate-180' : ''
                              }`}>
                                <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </div>
                            </div>
                          </button>
                          
                          {expandedFAQ === faq.id && (
                            <div className="px-4 pb-4 border-t bg-gray-50">
                              <p className="text-gray-700 mt-3">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Enrollment Card */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-6 sticky top-6">
              <div className="text-center mb-4">
                {mockCourse.originalPrice && (
                  <div className="text-lg text-gray-500 line-through mb-1">${mockCourse.originalPrice}</div>
                )}
                <div className="text-3xl font-bold text-gray-900">
                  {mockCourse.price === 0 ? 'Free' : `$${mockCourse.price}`}
                </div>
                {mockCourse.originalPrice && (
                  <div className="text-sm text-green-600 font-medium">
                    Save ${(mockCourse.originalPrice - mockCourse.price).toFixed(2)} ({Math.round((1 - mockCourse.price / mockCourse.originalPrice) * 100)}% off)
                  </div>
                )}
              </div>
              
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full mb-3"
                onClick={handleEnroll}
              >
                {mockCourse.isEnrolled ? 'Continue Learning' : 'Enroll Now'}
              </Button>
              
              <Button variant="outline" size="lg" className="w-full mb-4">
                <Play className="h-4 w-4 mr-2" />
                Preview Course
              </Button>
              
              <div className="text-center text-sm text-gray-600 mb-4">
                30-day money-back guarantee
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">This course includes:</h4>
                <ul className="space-y-2">
                  {mockCourse.courseIncludes.map((item, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Course Tags */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h4 className="font-medium text-gray-900 mb-3">Course Tags</h4>
              <div className="flex flex-wrap gap-2">
                {mockCourse.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
};

export default CourseDetail;