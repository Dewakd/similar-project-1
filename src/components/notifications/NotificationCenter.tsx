import React, { useState } from 'react';
import { Bell, X, Check, Clock, AlertCircle, BookOpen, Calendar, MessageSquare, Award, Settings } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { Modal } from '../ui/Modal';

interface Notification {
  id: string;
  type: 'assignment' | 'deadline' | 'course_update' | 'grade' | 'message' | 'achievement' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  actionUrl?: string;
  metadata?: {
    courseId?: string;
    courseName?: string;
    assignmentId?: string;
    dueDate?: string;
    grade?: string;
  };
}

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: 'student' | 'lecturer' | 'admin';
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ isOpen, onClose, userRole }) => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'assignments' | 'deadlines' | 'updates'>('all');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'assignment',
      title: 'New Assignment: React Fundamentals Project',
      message: 'A new assignment has been posted in Web Development Fundamentals. Due in 5 days.',
      timestamp: '2024-01-15T10:30:00Z',
      read: false,
      priority: 'high',
      actionUrl: '/student/assignments/react-project',
      metadata: {
        courseId: 'course-1',
        courseName: 'Web Development Fundamentals',
        assignmentId: 'assignment-1',
        dueDate: '2024-01-20T23:59:00Z'
      }
    },
    {
      id: '2',
      type: 'deadline',
      title: 'Assignment Due Tomorrow',
      message: 'JavaScript Basics Quiz is due tomorrow at 11:59 PM. Don\'t forget to submit!',
      timestamp: '2024-01-14T09:00:00Z',
      read: false,
      priority: 'high',
      actionUrl: '/student/quiz/js-basics',
      metadata: {
        courseId: 'course-2',
        courseName: 'JavaScript Essentials',
        dueDate: '2024-01-16T23:59:00Z'
      }
    },
    {
      id: '3',
      type: 'grade',
      title: 'Grade Posted: CSS Styling Assignment',
      message: 'Your grade for the CSS Styling Assignment has been posted. You scored 92/100.',
      timestamp: '2024-01-13T14:20:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/student/grades/css-assignment',
      metadata: {
        courseId: 'course-1',
        courseName: 'Web Development Fundamentals',
        grade: '92/100'
      }
    },
    {
      id: '4',
      type: 'course_update',
      title: 'Course Content Updated',
      message: 'New video lectures have been added to Module 3: Advanced React Concepts.',
      timestamp: '2024-01-12T16:45:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/student/course/react-advanced/module-3',
      metadata: {
        courseId: 'course-3',
        courseName: 'Advanced React Development'
      }
    },
    {
      id: '5',
      type: 'achievement',
      title: 'Achievement Unlocked: Fast Learner',
      message: 'Congratulations! You\'ve completed 5 lessons in a single day.',
      timestamp: '2024-01-11T20:15:00Z',
      read: true,
      priority: 'low',
      actionUrl: '/student/achievements'
    },
    {
      id: '6',
      type: 'message',
      title: 'New Message from Instructor',
      message: 'Dr. Smith has sent you a message regarding your recent project submission.',
      timestamp: '2024-01-10T11:30:00Z',
      read: false,
      priority: 'medium',
      actionUrl: '/messages/dr-smith'
    },
    {
      id: '7',
      type: 'system',
      title: 'Scheduled Maintenance',
      message: 'The platform will undergo maintenance on Jan 20, 2024 from 2:00 AM to 4:00 AM EST.',
      timestamp: '2024-01-09T08:00:00Z',
      read: true,
      priority: 'low'
    }
  ]);

  // Add lecturer-specific notifications
  const lecturerNotifications: Notification[] = [
    {
      id: 'l1',
      type: 'assignment',
      title: 'New Submission: React Project',
      message: '15 students have submitted their React Fundamentals Project. Review pending.',
      timestamp: '2024-01-15T11:00:00Z',
      read: false,
      priority: 'high',
      actionUrl: '/lecturer/assignments/react-project/submissions',
      metadata: {
        courseId: 'course-1',
        courseName: 'Web Development Fundamentals'
      }
    },
    {
      id: 'l2',
      type: 'deadline',
      title: 'Grading Deadline Approaching',
      message: 'You have 8 assignments pending grading. Deadline: Jan 18, 2024.',
      timestamp: '2024-01-14T10:00:00Z',
      read: false,
      priority: 'high',
      actionUrl: '/lecturer/grading/pending'
    },
    {
      id: 'l3',
      type: 'message',
      title: 'Student Question: Array Methods',
      message: 'Sarah Johnson has posted a question about JavaScript array methods in the discussion forum.',
      timestamp: '2024-01-13T15:30:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/lecturer/discussions/array-methods'
    }
  ];

  // Add admin-specific notifications
  const adminNotifications: Notification[] = [
    {
      id: 'a1',
      type: 'system',
      title: 'New Lecturer Application',
      message: 'Dr. Emily Chen has applied to become a lecturer. Review required.',
      timestamp: '2024-01-15T09:00:00Z',
      read: false,
      priority: 'high',
      actionUrl: '/admin/lecturer-applications/emily-chen'
    },
    {
      id: 'a2',
      type: 'system',
      title: 'Course Approval Request',
      message: 'Advanced Machine Learning course is pending approval from Dr. Wilson.',
      timestamp: '2024-01-14T14:00:00Z',
      read: false,
      priority: 'medium',
      actionUrl: '/admin/course-approvals/ml-advanced'
    },
    {
      id: 'a3',
      type: 'system',
      title: 'System Performance Alert',
      message: 'Server response time has increased by 15% in the last 24 hours.',
      timestamp: '2024-01-13T12:00:00Z',
      read: true,
      priority: 'medium',
      actionUrl: '/admin/system/performance'
    }
  ];

  // Combine notifications based on user role
  const allNotifications = [
    ...notifications,
    ...(userRole === 'lecturer' ? lecturerNotifications : []),
    ...(userRole === 'admin' ? adminNotifications : [])
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const filteredNotifications = allNotifications.filter(notification => {
    switch (filter) {
      case 'unread':
        return !notification.read;
      case 'assignments':
        return notification.type === 'assignment';
      case 'deadlines':
        return notification.type === 'deadline';
      case 'updates':
        return notification.type === 'course_update';
      default:
        return true;
    }
  });

  const unreadCount = allNotifications.filter(n => !n.read).length;

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'assignment':
        return <BookOpen className="w-5 h-5" />;
      case 'deadline':
        return <Clock className="w-5 h-5" />;
      case 'course_update':
        return <AlertCircle className="w-5 h-5" />;
      case 'grade':
        return <Award className="w-5 h-5" />;
      case 'message':
        return <MessageSquare className="w-5 h-5" />;
      case 'achievement':
        return <Award className="w-5 h-5" />;
      case 'system':
        return <Settings className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: Notification['type'], priority: Notification['priority']) => {
    if (priority === 'high') return 'text-red-600 bg-red-100';
    if (priority === 'medium') return 'text-yellow-600 bg-yellow-100';
    
    switch (type) {
      case 'assignment':
        return 'text-blue-600 bg-blue-100';
      case 'deadline':
        return 'text-orange-600 bg-orange-100';
      case 'course_update':
        return 'text-green-600 bg-green-100';
      case 'grade':
        return 'text-purple-600 bg-purple-100';
      case 'message':
        return 'text-indigo-600 bg-indigo-100';
      case 'achievement':
        return 'text-yellow-600 bg-yellow-100';
      case 'system':
        return 'text-gray-600 bg-gray-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Bell className="w-6 h-6 text-gray-700" />
          <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="text-xs">
              {unreadCount}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              <Check className="w-4 h-4 mr-1" />
              Mark all read
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-4 border-b border-gray-200 bg-gray-50">
        {[
          { key: 'all', label: 'All' },
          { key: 'unread', label: 'Unread' },
          { key: 'assignments', label: 'Assignments' },
          { key: 'deadlines', label: 'Deadlines' },
          { key: 'updates', label: 'Updates' }
        ].map(tab => (
          <button
            key={tab.key}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
              filter === tab.key 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
            }`}
            onClick={() => setFilter(tab.key as any)}
          >
            {tab.label}
            {tab.key === 'unread' && unreadCount > 0 && (
              <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications.length === 0 ? (
          <div className="p-8 text-center">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No notifications found</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map(notification => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-gray-50 transition-colors ${
                  !notification.read ? 'bg-blue-50/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${getNotificationColor(notification.type, notification.priority)}`}>
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h4 className={`text-sm font-medium ${
                          !notification.read ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        
                        {notification.metadata && (
                          <div className="flex items-center gap-2 mt-2">
                            {notification.metadata.courseName && (
                              <Badge variant="outline" className="text-xs">
                                {notification.metadata.courseName}
                              </Badge>
                            )}
                            {notification.metadata.dueDate && (
                              <div className="flex items-center gap-1 text-xs text-orange-600">
                                <Calendar className="w-3 h-3" />
                                Due: {new Date(notification.metadata.dueDate).toLocaleDateString()}
                              </div>
                            )}
                            {notification.metadata.grade && (
                              <Badge variant="success" className="text-xs">
                                Grade: {notification.metadata.grade}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {!notification.read && (
                          <button
                            className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                            onClick={() => markAsRead(notification.id)}
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                          onClick={() => deleteNotification(notification.id)}
                          title="Delete notification"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {formatTimestamp(notification.timestamp)}
                      </span>
                      
                      {notification.actionUrl && (
                        <Button variant="ghost" size="sm" className="text-xs">
                          View Details
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">
            {filteredNotifications.length} notification{filteredNotifications.length !== 1 ? 's' : ''}
          </span>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4 mr-1" />
            Notification Settings
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default NotificationCenter;