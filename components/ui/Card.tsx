import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  MoreVertical,
  Heart,
  Share2,
  Bookmark,
  Eye,
  Download,
  Edit,
  Trash2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Star,
  Clock,
  Calendar,
  User,
  Users,
  BookOpen,
  Play,
  FileText,
  Award,
  TrendingUp,
  Target,
  CheckCircle,
  AlertCircle,
  Info,
  Image as ImageIcon,
  Video,
  File,
  Link,
  Tag,
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';

// Base Card Component
interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'outlined' | 'elevated' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  clickable?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'default',
  size = 'md',
  rounded = 'md',
  clickable = false,
  onClick,
  disabled = false,
  loading = false,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'outlined':
        return 'bg-white border-2 border-gray-200';
      case 'elevated':
        return 'bg-white shadow-lg border border-gray-100';
      case 'filled':
        return 'bg-gray-50 border border-gray-200';
      default:
        return 'bg-white shadow-sm border border-gray-200';
    }
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'p-3';
      case 'lg':
        return 'p-6';
      default:
        return 'p-4';
    }
  };
  
  const getRoundedStyles = () => {
    switch (rounded) {
      case 'none':
        return 'rounded-none';
      case 'sm':
        return 'rounded-sm';
      case 'lg':
        return 'rounded-lg';
      case 'xl':
        return 'rounded-xl';
      case 'full':
        return 'rounded-full';
      default:
        return 'rounded-md';
    }
  };
  
  return (
    <div
      className={cn(
        'transition-all duration-200',
        getVariantStyles(),
        getSizeStyles(),
        getRoundedStyles(),
        {
          'cursor-pointer hover:shadow-md transform hover:-translate-y-1': clickable && !disabled,
          'opacity-50 cursor-not-allowed': disabled,
          'animate-pulse': loading,
        },
        className
      )}
      onClick={clickable && !disabled ? onClick : undefined}
    >
      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
        </div>
      ) : (
        children
      )}
    </div>
  );
};

// Card Header Component
interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className,
  actions,
}) => {
  return (
    <div className={cn('flex items-center justify-between mb-4', className)}>
      <div className="flex-1">{children}</div>
      {actions && <div className="flex items-center space-x-2">{actions}</div>}
    </div>
  );
};

// Card Title Component
interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const CardTitle: React.FC<CardTitleProps> = ({
  children,
  className,
  size = 'md',
  as: Component = 'h3',
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-sm font-medium';
      case 'lg':
        return 'text-lg font-semibold';
      case 'xl':
        return 'text-xl font-bold';
      default:
        return 'text-base font-semibold';
    }
  };
  
  return (
    <Component className={cn('text-gray-900', getSizeStyles(), className)}>
      {children}
    </Component>
  );
};

// Card Content Component
interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('text-gray-600', className)}>
      {children}
    </div>
  );
};

// Card Footer Component
interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right' | 'between';
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className,
  align = 'left',
}) => {
  const getAlignStyles = () => {
    switch (align) {
      case 'center':
        return 'justify-center';
      case 'right':
        return 'justify-end';
      case 'between':
        return 'justify-between';
      default:
        return 'justify-start';
    }
  };
  
  return (
    <div className={cn('flex items-center mt-4', getAlignStyles(), className)}>
      {children}
    </div>
  );
};

// Course Card Component
interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    instructor: string;
    thumbnail?: string;
    duration?: string;
    level?: 'Beginner' | 'Intermediate' | 'Advanced';
    rating?: number;
    studentsCount?: number;
    price?: number;
    category?: string;
    tags?: string[];
    progress?: number;
    isEnrolled?: boolean;
    isFavorite?: boolean;
    lastAccessed?: Date;
  };
  onEnroll?: (courseId: string) => void;
  onFavorite?: (courseId: string) => void;
  onView?: (courseId: string) => void;
  className?: string;
  variant?: 'default' | 'compact' | 'detailed';
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onEnroll,
  onFavorite,
  onView,
  className,
  variant = 'default',
}) => {
  const [isFavorite, setIsFavorite] = useState(course.isFavorite || false);
  
  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    onFavorite?.(course.id);
  };
  
  const getLevelColor = (level?: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  if (variant === 'compact') {
    return (
      <Card
        className={cn('hover:shadow-md transition-shadow', className)}
        clickable
        onClick={() => onView?.(course.id)}
      >
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            {course.thumbnail ? (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <BookOpen className="w-8 h-8 text-gray-400" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{course.title}</h3>
            <p className="text-sm text-gray-600 truncate">{course.instructor}</p>
            
            {course.progress !== undefined && (
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-blue-600 h-1.5 rounded-full transition-all"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
          
          <button
            onClick={handleFavorite}
            className={cn(
              'p-2 rounded-full transition-colors',
              isFavorite
                ? 'text-red-500 hover:text-red-600'
                : 'text-gray-400 hover:text-gray-600'
            )}
          >
            <Heart className={cn('w-4 h-4', { 'fill-current': isFavorite })} />
          </button>
        </div>
      </Card>
    );
  }
  
  return (
    <Card
      className={cn('overflow-hidden hover:shadow-lg transition-shadow', className)}
      clickable
      onClick={() => onView?.(course.id)}
    >
      {/* Thumbnail */}
      <div className="relative h-48 bg-gray-200 -m-4 mb-4">
        {course.thumbnail ? (
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-gray-400" />
          </div>
        )}
        
        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex space-x-2">
          <button
            onClick={handleFavorite}
            className={cn(
              'p-2 rounded-full bg-white bg-opacity-90 transition-colors',
              isFavorite
                ? 'text-red-500 hover:text-red-600'
                : 'text-gray-600 hover:text-gray-800'
            )}
          >
            <Heart className={cn('w-4 h-4', { 'fill-current': isFavorite })} />
          </button>
          
          <button className="p-2 rounded-full bg-white bg-opacity-90 text-gray-600 hover:text-gray-800 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
        
        {/* Level Badge */}
        {course.level && (
          <div className="absolute bottom-3 left-3">
            <span className={cn(
              'px-2 py-1 rounded-full text-xs font-medium',
              getLevelColor(course.level)
            )}>
              {course.level}
            </span>
          </div>
        )}
        
        {/* Play Button for Enrolled Courses */}
        {course.isEnrolled && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="p-4 bg-white bg-opacity-90 rounded-full text-blue-600 hover:bg-opacity-100 transition-all transform hover:scale-110">
              <Play className="w-8 h-8 fill-current" />
            </button>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="space-y-3">
        <div>
          <CardTitle className="line-clamp-2">{course.title}</CardTitle>
          <p className="text-sm text-gray-600 mt-1">{course.instructor}</p>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
        
        {/* Tags */}
        {course.tags && course.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {course.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
            {course.tags.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{course.tags.length - 3}
              </span>
            )}
          </div>
        )}
        
        {/* Progress Bar for Enrolled Courses */}
        {course.isEnrolled && course.progress !== undefined && (
          <div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
        
        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {course.rating && (
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{course.rating.toFixed(1)}</span>
              </div>
            )}
            
            {course.studentsCount && (
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{course.studentsCount.toLocaleString()}</span>
              </div>
            )}
            
            {course.duration && (
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{course.duration}</span>
              </div>
            )}
          </div>
          
          {course.price !== undefined && (
            <div className="font-semibold text-gray-900">
              {course.price === 0 ? 'Free' : `$${course.price}`}
            </div>
          )}
        </div>
      </div>
      
      {/* Footer Actions */}
      <CardFooter align="between" className="mt-4 pt-4 border-t border-gray-100">
        {course.isEnrolled ? (
          <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
            Continue Learning
          </button>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEnroll?.(course.id);
            }}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Enroll Now
          </button>
        )}
        
        <button className="ml-3 p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </CardFooter>
    </Card>
  );
};

// Assignment Card Component
interface AssignmentCardProps {
  assignment: {
    id: string;
    title: string;
    description: string;
    course: string;
    dueDate: Date;
    status: 'pending' | 'submitted' | 'graded' | 'overdue';
    grade?: number;
    maxGrade?: number;
    submissionDate?: Date;
    type: 'quiz' | 'essay' | 'project' | 'presentation';
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    estimatedTime?: string;
  };
  onView?: (assignmentId: string) => void;
  onSubmit?: (assignmentId: string) => void;
  className?: string;
}

export const AssignmentCard: React.FC<AssignmentCardProps> = ({
  assignment,
  onView,
  onSubmit,
  className,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-800';
      case 'graded':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };
  
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz':
        return <CheckCircle className="w-5 h-5" />;
      case 'essay':
        return <FileText className="w-5 h-5" />;
      case 'project':
        return <Target className="w-5 h-5" />;
      case 'presentation':
        return <Play className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };
  
  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-600';
      case 'Medium':
        return 'text-yellow-600';
      case 'Hard':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };
  
  const isOverdue = assignment.status === 'overdue' || 
    (assignment.status === 'pending' && new Date() > assignment.dueDate);
  
  const timeUntilDue = assignment.dueDate.getTime() - new Date().getTime();
  const daysUntilDue = Math.ceil(timeUntilDue / (1000 * 60 * 60 * 24));
  
  return (
    <Card
      className={cn(
        'hover:shadow-md transition-shadow',
        {
          'border-red-200 bg-red-50': isOverdue,
          'border-yellow-200 bg-yellow-50': daysUntilDue <= 3 && daysUntilDue > 0,
        },
        className
      )}
      clickable
      onClick={() => onView?.(assignment.id)}
    >
      <CardHeader>
        <div className="flex items-start space-x-3">
          <div className={cn(
            'p-2 rounded-lg',
            {
              'bg-blue-100 text-blue-600': assignment.type === 'quiz',
              'bg-green-100 text-green-600': assignment.type === 'essay',
              'bg-purple-100 text-purple-600': assignment.type === 'project',
              'bg-orange-100 text-orange-600': assignment.type === 'presentation',
            }
          )}>
            {getTypeIcon(assignment.type)}
          </div>
          
          <div className="flex-1 min-w-0">
            <CardTitle className="line-clamp-1">{assignment.title}</CardTitle>
            <p className="text-sm text-gray-600">{assignment.course}</p>
          </div>
          
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            getStatusColor(assignment.status)
          )}>
            {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
          </span>
        </div>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">
          {assignment.description}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-1 text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>Due: {assignment.dueDate.toLocaleDateString()}</span>
            </div>
            
            {isOverdue ? (
              <span className="text-red-600 font-medium">Overdue</span>
            ) : daysUntilDue <= 3 ? (
              <span className="text-yellow-600 font-medium">
                {daysUntilDue === 0 ? 'Due today' : `${daysUntilDue} days left`}
              </span>
            ) : (
              <span className="text-gray-500">
                {daysUntilDue} days left
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between text-sm">
            {assignment.difficulty && (
              <div className="flex items-center space-x-1">
                <span className="text-gray-500">Difficulty:</span>
                <span className={getDifficultyColor(assignment.difficulty)}>
                  {assignment.difficulty}
                </span>
              </div>
            )}
            
            {assignment.estimatedTime && (
              <div className="flex items-center space-x-1 text-gray-500">
                <Clock className="w-4 h-4" />
                <span>{assignment.estimatedTime}</span>
              </div>
            )}
          </div>
          
          {assignment.status === 'graded' && assignment.grade !== undefined && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Grade:</span>
              <span className="font-semibold text-gray-900">
                {assignment.grade}/{assignment.maxGrade || 100}
              </span>
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter align="between">
        {assignment.status === 'pending' ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSubmit?.(assignment.id);
            }}
            className={cn(
              'flex-1 py-2 px-4 rounded-md font-medium transition-colors',
              isOverdue
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            )}
          >
            {isOverdue ? 'Submit Late' : 'Start Assignment'}
          </button>
        ) : (
          <button className="flex-1 py-2 px-4 rounded-md font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors">
            View Details
          </button>
        )}
        
        <button className="ml-3 p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <MoreVertical className="w-4 h-4" />
        </button>
      </CardFooter>
    </Card>
  );
};

// User Profile Card Component
interface UserProfileCardProps {
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'student' | 'lecturer' | 'admin';
    department?: string;
    joinDate: Date;
    coursesCount?: number;
    studentsCount?: number;
    rating?: number;
    bio?: string;
    skills?: string[];
    achievements?: string[];
    isOnline?: boolean;
    lastSeen?: Date;
  };
  onMessage?: (userId: string) => void;
  onFollow?: (userId: string) => void;
  onView?: (userId: string) => void;
  className?: string;
  variant?: 'default' | 'compact' | 'detailed';
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  onMessage,
  onFollow,
  onView,
  className,
  variant = 'default',
}) => {
  const [isFollowing, setIsFollowing] = useState(false);
  
  const handleFollow = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFollowing(!isFollowing);
    onFollow?.(user.id);
  };
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'lecturer':
        return 'bg-blue-100 text-blue-800';
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-green-100 text-green-800';
    }
  };
  
  if (variant === 'compact') {
    return (
      <Card
        className={cn('hover:shadow-md transition-shadow', className)}
        clickable
        onClick={() => onView?.(user.id)}
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="w-6 h-6 text-gray-400" />
              </div>
            )}
            
            {user.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{user.name}</h3>
            <p className="text-sm text-gray-600 truncate">{user.email}</p>
            
            <div className="flex items-center space-x-2 mt-1">
              <span className={cn(
                'px-2 py-0.5 rounded-full text-xs font-medium',
                getRoleColor(user.role)
              )}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </span>
              
              {user.department && (
                <span className="text-xs text-gray-500">{user.department}</span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMessage?.(user.id);
              }}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleFollow}
              className={cn(
                'px-3 py-1 rounded-md text-sm font-medium transition-colors',
                isFollowing
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              )}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card
      className={cn('text-center hover:shadow-lg transition-shadow', className)}
      clickable
      onClick={() => onView?.(user.id)}
    >
      <div className="relative inline-block mb-4">
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover mx-auto"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto">
            <User className="w-10 h-10 text-gray-400" />
          </div>
        )}
        
        {user.isOnline && (
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full" />
        )}
      </div>
      
      <CardTitle className="mb-1">{user.name}</CardTitle>
      <p className="text-sm text-gray-600 mb-3">{user.email}</p>
      
      <div className="flex items-center justify-center space-x-2 mb-4">
        <span className={cn(
          'px-3 py-1 rounded-full text-sm font-medium',
          getRoleColor(user.role)
        )}>
          {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
        </span>
        
        {user.department && (
          <span className="text-sm text-gray-500">{user.department}</span>
        )}
      </div>
      
      {user.bio && (
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{user.bio}</p>
      )}
      
      {/* Stats */}
      <div className="flex items-center justify-center space-x-6 mb-4 text-sm">
        {user.coursesCount !== undefined && (
          <div className="text-center">
            <div className="font-semibold text-gray-900">{user.coursesCount}</div>
            <div className="text-gray-500">Courses</div>
          </div>
        )}
        
        {user.studentsCount !== undefined && (
          <div className="text-center">
            <div className="font-semibold text-gray-900">{user.studentsCount}</div>
            <div className="text-gray-500">Students</div>
          </div>
        )}
        
        {user.rating && (
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="font-semibold text-gray-900">{user.rating.toFixed(1)}</span>
            </div>
            <div className="text-gray-500">Rating</div>
          </div>
        )}
      </div>
      
      {/* Skills */}
      {user.skills && user.skills.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap justify-center gap-1">
            {user.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
            {user.skills.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{user.skills.length - 3}
              </span>
            )}
          </div>
        </div>
      )}
      
      {/* Actions */}
      <CardFooter align="center">
        <div className="flex items-center space-x-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMessage?.(user.id);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Message</span>
          </button>
          
          <button
            onClick={handleFollow}
            className={cn(
              'flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors',
              isFollowing
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            )}
          >
            <User className="w-4 h-4" />
            <span>{isFollowing ? 'Following' : 'Follow'}</span>
          </button>
        </div>
      </CardFooter>
    </Card>
  );
};

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period?: string;
  };
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  color = 'blue',
  className,
}) => {
  const getColorStyles = () => {
    switch (color) {
      case 'green':
        return 'bg-green-50 text-green-600';
      case 'yellow':
        return 'bg-yellow-50 text-yellow-600';
      case 'red':
        return 'bg-red-50 text-red-600';
      case 'purple':
        return 'bg-purple-50 text-purple-600';
      case 'gray':
        return 'bg-gray-50 text-gray-600';
      default:
        return 'bg-blue-50 text-blue-600';
    }
  };
  
  return (
    <Card className={cn('hover:shadow-md transition-shadow', className)}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          
          {change && (
            <div className="flex items-center mt-2">
              <div className={cn(
                'flex items-center space-x-1 text-sm',
                change.type === 'increase' ? 'text-green-600' : 'text-red-600'
              )}>
                {change.type === 'increase' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingUp className="w-4 h-4 transform rotate-180" />
                )}
                <span>{Math.abs(change.value)}%</span>
              </div>
              
              {change.period && (
                <span className="text-sm text-gray-500 ml-2">
                  vs {change.period}
                </span>
              )}
            </div>
          )}
        </div>
        
        {icon && (
          <div className={cn('p-3 rounded-lg', getColorStyles())}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

// Expandable Card Component
interface ExpandableCardProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
  headerActions?: React.ReactNode;
}

export const ExpandableCard: React.FC<ExpandableCardProps> = ({
  title,
  children,
  defaultExpanded = false,
  className,
  headerActions,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  return (
    <Card className={cn('overflow-hidden', className)}>
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CardTitle>{title}</CardTitle>
        
        <div className="flex items-center space-x-2">
          {headerActions}
          
          <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
            {isExpanded ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
      
      <div className={cn(
        'transition-all duration-300 ease-in-out overflow-hidden',
        {
          'max-h-0 opacity-0': !isExpanded,
          'max-h-96 opacity-100 mt-4': isExpanded,
        }
      )}>
        {children}
      </div>
    </Card>
  );
};

// Components are already exported above
export type {
  CardProps,
  CourseCardProps,
  AssignmentCardProps,
  UserProfileCardProps,
  StatCardProps,
  ExpandableCardProps,
};