// Mock data that reflects the ERD structure and relationships

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'lecturer' | 'student';
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  // Student specific fields
  nim?: string;
  enrollmentYear?: number;
  // Lecturer specific fields
  employeeId?: string;
  department?: string;
  isApproved?: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  thumbnailUrl: string;
  instructorId: string;
  instructorName: string;
  instructorAvatar?: string;
  maxStudents?: number;
  currentEnrollments: number;
  price: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  prerequisites: string[];
  learningObjectives: string[];
  accessType: 'free' | 'paid' | 'premium';
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
  estimatedHours: number;
  language: string;
  level: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrolledAt: string;
  completedAt?: string;
  progress: number; // 0-100
  status: 'active' | 'completed' | 'dropped';
  lastAccessedAt: string;
  certificateIssued?: boolean;
}

export interface LearningUnit {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment' | 'flashcard';
  content?: string;
  videoUrl?: string;
  duration?: number; // in minutes
  order: number;
  isRequired: boolean;
  estimatedTime: string;
  resources?: UnitResource[];
  prerequisites?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UnitResource {
  id: string;
  name: string;
  type: 'pdf' | 'link' | 'video' | 'document';
  url: string;
  size?: string;
}

export interface StudentProgress {
  id: string;
  studentId: string;
  courseId: string;
  unitId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  startedAt?: string;
  completedAt?: string;
  timeSpent: number; // in minutes
  attempts: number;
  lastAccessedAt: string;
}

export interface UnitCompletion {
  id: string;
  studentId: string;
  unitId: string;
  completedAt: string;
  score?: number;
  timeSpent: number;
  attempts: number;
}

export interface Document {
  id: string;
  unitId: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
  downloadCount: number;
}

export interface Assignment {
  id: string;
  unitId: string;
  title: string;
  description: string;
  instructions: string;
  dueDate: string;
  maxPoints: number;
  submissionType: 'file' | 'text' | 'both';
  allowedFileTypes: string[];
  maxFileSize: number;
  maxAttempts: number;
  rubric?: RubricCriteria[];
  createdAt: string;
  updatedAt: string;
}

export interface RubricCriteria {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
  levels: RubricLevel[];
}

export interface RubricLevel {
  id: string;
  name: string;
  description: string;
  points: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  textContent?: string;
  files: SubmissionFile[];
  status: 'submitted' | 'graded' | 'returned';
  grade?: number;
  feedback?: string;
  gradedAt?: string;
  gradedBy?: string;
  attempt: number;
}

export interface SubmissionFile {
  id: string;
  submissionId: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
}

export interface Quiz {
  id: string;
  unitId: string;
  title: string;
  description: string;
  instructions: string;
  timeLimit?: number; // in minutes
  maxAttempts: number;
  passingScore: number;
  questions: QuizQuestion[];
  randomizeQuestions: boolean;
  showCorrectAnswers: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  type: 'multiple_choice' | 'true_false' | 'short_answer' | 'essay';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  points: number;
  order: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  startedAt: string;
  submittedAt?: string;
  score?: number;
  answers: QuizAnswer[];
  timeSpent: number;
  attempt: number;
  status: 'in_progress' | 'submitted' | 'graded';
}

export interface QuizAnswer {
  id: string;
  attemptId: string;
  questionId: string;
  answer: string | string[];
  isCorrect?: boolean;
  pointsEarned?: number;
}

export interface FlashcardSet {
  id: string;
  unitId: string;
  title: string;
  description: string;
  cards: Flashcard[];
  createdAt: string;
  updatedAt: string;
}

export interface Flashcard {
  id: string;
  setId: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface FlashcardProgress {
  id: string;
  studentId: string;
  cardId: string;
  lastReviewed?: string;
  nextReview?: string;
  reviewCount: number;
  correctCount: number;
  masteryLevel: number; // 0-100
  easeFactor: number;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@university.edu',
    name: 'System Administrator',
    role: 'admin',
    profilePicture: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20administrator%20portrait%20business%20attire&image_size=square',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    isActive: true
  },
  {
    id: '2',
    email: 'sarah.johnson@university.edu',
    name: 'Dr. Sarah Johnson',
    role: 'lecturer',
    profilePicture: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20professor%20academic%20setting&image_size=square',
    employeeId: 'EMP001',
    department: 'Computer Science',
    isApproved: true,
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    isActive: true
  },
  {
    id: '3',
    email: 'john.smith@student.university.edu',
    name: 'John Smith',
    role: 'student',
    profilePicture: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20male%20student%20casual%20friendly&image_size=square',
    nim: 'STU2024001',
    enrollmentYear: 2024,
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    isActive: true
  },
  {
    id: '4',
    email: 'emily.davis@student.university.edu',
    name: 'Emily Davis',
    role: 'student',
    profilePicture: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20female%20student%20studying%20books&image_size=square',
    nim: 'STU2024002',
    enrollmentYear: 2024,
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    isActive: true
  }
];

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced React Development',
    description: 'Master advanced React concepts including hooks, context, performance optimization, and modern patterns.',
    category: 'Web Development',
    difficulty: 'advanced',
    duration: '8 weeks',
    thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=react%20javascript%20programming%20code%20modern%20web%20development&image_size=landscape_16_9',
    instructorId: '2',
    instructorName: 'Dr. Sarah Johnson',
    instructorAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20professor%20academic%20setting&image_size=square',
    maxStudents: 50,
    currentEnrollments: 32,
    price: 299,
    rating: 4.8,
    reviewCount: 156,
    tags: ['React', 'JavaScript', 'Frontend', 'Hooks', 'Performance'],
    prerequisites: ['Basic JavaScript', 'HTML/CSS', 'React Fundamentals'],
    learningObjectives: [
      'Master advanced React hooks and custom hooks',
      'Implement complex state management patterns',
      'Optimize React application performance',
      'Build scalable component architectures'
    ],
    accessType: 'paid',
    status: 'published',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    estimatedHours: 40,
    language: 'English',
    level: 'Advanced'
  },
  {
    id: '2',
    title: 'Introduction to Machine Learning',
    description: 'Learn the fundamentals of machine learning with hands-on projects and real-world applications.',
    category: 'Data Science',
    difficulty: 'intermediate',
    duration: '10 weeks',
    thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=machine%20learning%20artificial%20intelligence%20data%20science%20algorithms&image_size=landscape_16_9',
    instructorId: '2',
    instructorName: 'Dr. Sarah Johnson',
    instructorAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20professor%20academic%20setting&image_size=square',
    maxStudents: 40,
    currentEnrollments: 28,
    price: 399,
    rating: 4.9,
    reviewCount: 203,
    tags: ['Machine Learning', 'Python', 'Data Science', 'AI', 'Algorithms'],
    prerequisites: ['Basic Python', 'Statistics', 'Linear Algebra'],
    learningObjectives: [
      'Understand core ML algorithms and concepts',
      'Implement ML models using Python and scikit-learn',
      'Evaluate and improve model performance',
      'Apply ML to real-world problems'
    ],
    accessType: 'paid',
    status: 'published',
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    estimatedHours: 50,
    language: 'English',
    level: 'Intermediate'
  },
  {
    id: '3',
    title: 'Web Design Fundamentals',
    description: 'Learn the principles of modern web design, UX/UI best practices, and responsive design.',
    category: 'Design',
    difficulty: 'beginner',
    duration: '6 weeks',
    thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=web%20design%20ui%20ux%20modern%20interface%20colorful&image_size=landscape_16_9',
    instructorId: '2',
    instructorName: 'Dr. Sarah Johnson',
    instructorAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20professor%20academic%20setting&image_size=square',
    maxStudents: 60,
    currentEnrollments: 45,
    price: 199,
    rating: 4.7,
    reviewCount: 89,
    tags: ['Web Design', 'UI/UX', 'CSS', 'Responsive Design', 'Figma'],
    prerequisites: ['Basic HTML/CSS'],
    learningObjectives: [
      'Master design principles and color theory',
      'Create responsive and accessible designs',
      'Use modern design tools effectively',
      'Build user-centered interfaces'
    ],
    accessType: 'paid',
    status: 'published',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    estimatedHours: 30,
    language: 'English',
    level: 'Beginner'
  }
];

// Mock Enrollments
export const mockEnrollments: Enrollment[] = [
  {
    id: '1',
    studentId: '3',
    courseId: '1',
    enrolledAt: '2024-02-01T00:00:00Z',
    progress: 65,
    status: 'active',
    lastAccessedAt: '2024-02-15T10:30:00Z'
  },
  {
    id: '2',
    studentId: '3',
    courseId: '3',
    enrolledAt: '2024-02-05T00:00:00Z',
    progress: 30,
    status: 'active',
    lastAccessedAt: '2024-02-14T15:20:00Z'
  },
  {
    id: '3',
    studentId: '4',
    courseId: '1',
    enrolledAt: '2024-02-03T00:00:00Z',
    progress: 45,
    status: 'active',
    lastAccessedAt: '2024-02-15T09:15:00Z'
  },
  {
    id: '4',
    studentId: '4',
    courseId: '2',
    enrolledAt: '2024-02-08T00:00:00Z',
    progress: 20,
    status: 'active',
    lastAccessedAt: '2024-02-13T14:45:00Z'
  }
];

// Mock Learning Units
export const mockLearningUnits: LearningUnit[] = [
  {
    id: '1',
    courseId: '1',
    title: 'Introduction to Advanced React Patterns',
    description: 'Overview of advanced React concepts and patterns we\'ll cover in this course.',
    type: 'video',
    videoUrl: 'https://example.com/video1.mp4',
    duration: 25,
    order: 1,
    isRequired: true,
    estimatedTime: '25 min',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z'
  },
  {
    id: '2',
    courseId: '1',
    title: 'React Hooks Deep Dive',
    description: 'Comprehensive exploration of React hooks including useState, useEffect, and custom hooks.',
    type: 'video',
    videoUrl: 'https://example.com/video2.mp4',
    duration: 45,
    order: 2,
    isRequired: true,
    estimatedTime: '45 min',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z'
  },
  {
    id: '3',
    courseId: '1',
    title: 'React Hooks Quiz',
    description: 'Test your understanding of React hooks concepts.',
    type: 'quiz',
    order: 3,
    isRequired: true,
    estimatedTime: '15 min',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z'
  },
  {
    id: '4',
    courseId: '1',
    title: 'Component Architecture Assignment',
    description: 'Analyze and improve a React component architecture.',
    type: 'assignment',
    order: 4,
    isRequired: true,
    estimatedTime: '2 hours',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z'
  },
  {
    id: '5',
    courseId: '1',
    title: 'React Hooks Flashcards',
    description: 'Review key React hooks concepts with interactive flashcards.',
    type: 'flashcard',
    order: 5,
    isRequired: false,
    estimatedTime: '15 min',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-15T10:30:00Z'
  }
];

// Mock Student Progress
export const mockStudentProgress: StudentProgress[] = [
  {
    id: '1',
    studentId: '3',
    courseId: '1',
    unitId: '1',
    status: 'completed',
    startedAt: '2024-02-01T10:00:00Z',
    completedAt: '2024-02-01T10:25:00Z',
    timeSpent: 25,
    attempts: 1,
    lastAccessedAt: '2024-02-01T10:25:00Z'
  },
  {
    id: '2',
    studentId: '3',
    courseId: '1',
    unitId: '2',
    status: 'completed',
    startedAt: '2024-02-02T14:00:00Z',
    completedAt: '2024-02-02T14:45:00Z',
    timeSpent: 45,
    attempts: 1,
    lastAccessedAt: '2024-02-02T14:45:00Z'
  },
  {
    id: '3',
    studentId: '3',
    courseId: '1',
    unitId: '3',
    status: 'in_progress',
    startedAt: '2024-02-03T09:00:00Z',
    timeSpent: 8,
    attempts: 1,
    lastAccessedAt: '2024-02-15T10:30:00Z'
  }
];

// Mock Quiz Data
export const mockQuiz: Quiz = {
  id: '1',
  unitId: '3',
  title: 'React Hooks Fundamentals Quiz',
  description: 'Test your understanding of React hooks concepts and best practices.',
  instructions: 'Answer all questions to the best of your ability. You have 15 minutes to complete this quiz.',
  timeLimit: 15,
  maxAttempts: 3,
  passingScore: 70,
  randomizeQuestions: true,
  showCorrectAnswers: true,
  questions: [
    {
      id: '1',
      quizId: '1',
      type: 'multiple_choice',
      question: 'What does the useState hook return?',
      options: [
        'A single state value',
        'An array with state value and setter function',
        'An object with state properties',
        'A function to update state'
      ],
      correctAnswer: 'An array with state value and setter function',
      explanation: 'useState returns an array where the first element is the current state value and the second element is a function to update that state.',
      points: 10,
      order: 1
    },
    {
      id: '2',
      quizId: '1',
      type: 'true_false',
      question: 'useEffect runs after every render by default.',
      options: ['True', 'False'],
      correctAnswer: 'True',
      explanation: 'By default, useEffect runs after every completed render, both after the first render and after every update.',
      points: 10,
      order: 2
    },
    {
      id: '3',
      quizId: '1',
      type: 'short_answer',
      question: 'What is the purpose of the dependency array in useEffect?',
      correctAnswer: 'To control when the effect should re-run',
      explanation: 'The dependency array tells React when to re-run the effect. If empty, it runs once. If omitted, it runs after every render.',
      points: 15,
      order: 3
    }
  ],
  createdAt: '2024-01-20T00:00:00Z',
  updatedAt: '2024-02-15T10:30:00Z'
};

// Mock Flashcard Set
export const mockFlashcardSet: FlashcardSet = {
  id: '1',
  unitId: '5',
  title: 'React Hooks Fundamentals',
  description: 'Master the essential React hooks with interactive flashcards',
  cards: [
    {
      id: '1',
      setId: '1',
      front: 'What does the useState hook do?',
      back: 'useState is a React hook that allows you to add state to functional components. It returns an array with the current state value and a function to update it.',
      difficulty: 'easy',
      category: 'State Management',
      tags: ['useState', 'state', 'hooks'],
      order: 1,
      createdAt: '2024-01-20T00:00:00Z',
      updatedAt: '2024-02-15T10:30:00Z'
    },
    {
      id: '2',
      setId: '1',
      front: 'When should you use useEffect?',
      back: 'useEffect is used for side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after every completed render.',
      difficulty: 'medium',
      category: 'Side Effects',
      tags: ['useEffect', 'side-effects', 'lifecycle'],
      order: 2,
      createdAt: '2024-01-20T00:00:00Z',
      updatedAt: '2024-02-15T10:30:00Z'
    },
    {
      id: '3',
      setId: '1',
      front: 'What is the dependency array in useEffect?',
      back: 'The dependency array is the second argument to useEffect that determines when the effect should re-run. If empty [], the effect runs once. If omitted, it runs after every render.',
      difficulty: 'hard',
      category: 'Side Effects',
      tags: ['useEffect', 'dependencies', 'optimization'],
      order: 3,
      createdAt: '2024-01-20T00:00:00Z',
      updatedAt: '2024-02-15T10:30:00Z'
    }
  ],
  createdAt: '2024-01-20T00:00:00Z',
  updatedAt: '2024-02-15T10:30:00Z'
};

// Mock Assignment
export const mockAssignment: Assignment = {
  id: '1',
  unitId: '4',
  title: 'React Component Architecture Analysis',
  description: 'Analyze and document the component architecture of a React application, focusing on component composition, state management, and performance optimization strategies.',
  instructions: `## Assignment Instructions\n\n### Objective\nAnalyze a React application's component architecture and provide recommendations for improvement.\n\n### Requirements\n1. **Component Analysis** (25 points)\n   - Identify all components and their relationships\n   - Document component hierarchy\n   - Analyze prop drilling and state management\n\n2. **Performance Review** (25 points)\n   - Identify performance bottlenecks\n   - Suggest optimization strategies\n   - Document re-rendering patterns`,
  dueDate: '2024-02-20T23:59:00Z',
  maxPoints: 100,
  submissionType: 'both',
  allowedFileTypes: ['pdf', 'docx', 'png', 'jpg', 'jpeg'],
  maxFileSize: 10,
  maxAttempts: 3,
  rubric: [
    {
      id: '1',
      name: 'Component Analysis',
      description: 'Quality of component identification and relationship analysis',
      maxPoints: 25,
      levels: [
        { id: '1', name: 'Excellent', description: 'Comprehensive analysis with clear insights', points: 25 },
        { id: '2', name: 'Good', description: 'Solid analysis with minor gaps', points: 20 },
        { id: '3', name: 'Satisfactory', description: 'Basic analysis meeting requirements', points: 15 },
        { id: '4', name: 'Needs Improvement', description: 'Incomplete or unclear analysis', points: 10 }
      ]
    }
  ],
  createdAt: '2024-01-20T00:00:00Z',
  updatedAt: '2024-02-15T10:30:00Z'
};

// Helper functions to get related data
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

export const getCourseById = (id: string): Course | undefined => {
  return mockCourses.find(course => course.id === id);
};

export const getEnrollmentsByStudentId = (studentId: string): Enrollment[] => {
  return mockEnrollments.filter(enrollment => enrollment.studentId === studentId);
};

export const getEnrollmentsByCourseId = (courseId: string): Enrollment[] => {
  return mockEnrollments.filter(enrollment => enrollment.courseId === courseId);
};

export const getLearningUnitsByCourseId = (courseId: string): LearningUnit[] => {
  return mockLearningUnits.filter(unit => unit.courseId === courseId);
};

export const getStudentProgressByStudentAndCourse = (studentId: string, courseId: string): StudentProgress[] => {
  return mockStudentProgress.filter(progress => 
    progress.studentId === studentId && progress.courseId === courseId
  );
};

export const getCoursesByInstructorId = (instructorId: string): Course[] => {
  return mockCourses.filter(course => course.instructorId === instructorId);
};

export const getStudentsByCourseId = (courseId: string): User[] => {
  const enrollments = getEnrollmentsByCourseId(courseId);
  return enrollments.map(enrollment => 
    getUserById(enrollment.studentId)
  ).filter(Boolean) as User[];
};

// Statistics helpers
export const getCourseStats = () => {
  return {
    totalCourses: mockCourses.length,
    publishedCourses: mockCourses.filter(course => course.status === 'published').length,
    totalStudents: mockUsers.filter(user => user.role === 'student').length,
    totalEnrollments: mockEnrollments.length,
    averageRating: mockCourses.reduce((sum, course) => sum + course.rating, 0) / mockCourses.length
  };
};

export const getStudentStats = (studentId: string) => {
  const enrollments = getEnrollmentsByStudentId(studentId);
  const completedCourses = enrollments.filter(enrollment => enrollment.status === 'completed');
  const averageProgress = enrollments.reduce((sum, enrollment) => sum + enrollment.progress, 0) / enrollments.length;
  
  return {
    enrolledCourses: enrollments.length,
    completedCourses: completedCourses.length,
    averageProgress: Math.round(averageProgress),
    totalHoursStudied: enrollments.reduce((sum, enrollment) => {
      const course = getCourseById(enrollment.courseId);
      return sum + (course ? (course.estimatedHours * enrollment.progress / 100) : 0);
    }, 0)
  };
};

export const getLecturerStats = (lecturerId: string) => {
  const courses = getCoursesByInstructorId(lecturerId);
  const totalEnrollments = courses.reduce((sum, course) => sum + course.currentEnrollments, 0);
  const averageRating = courses.reduce((sum, course) => sum + course.rating, 0) / courses.length;
  
  return {
    totalCourses: courses.length,
    publishedCourses: courses.filter(course => course.status === 'published').length,
    totalStudents: totalEnrollments,
    averageRating: Math.round(averageRating * 10) / 10,
    totalRevenue: courses.reduce((sum, course) => sum + (course.price * course.currentEnrollments), 0)
  };
};

// Export all mock data as default
export default {
  users: mockUsers,
  courses: mockCourses,
  enrollments: mockEnrollments,
  learningUnits: mockLearningUnits,
  studentProgress: mockStudentProgress,
  quiz: mockQuiz,
  flashcardSet: mockFlashcardSet,
  assignment: mockAssignment
};