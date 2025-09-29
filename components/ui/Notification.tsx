import React, { useState, useEffect, useCallback, createContext, useContext, useRef } from 'react';
import { cn } from '@/lib/utils';
import {
  Bell,
  X,
  Check,
  AlertCircle,
  Info,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Mail,
  MessageSquare,
  Calendar,
  User,
  BookOpen,
  Award,
  Clock,
  Settings,
  Trash2,
  MarkAsRead,
  Filter,
  Search,
  ChevronDown,
  Volume2,
  VolumeX,
} from 'lucide-react';

// Notification types and interfaces
interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  category?: 'system' | 'course' | 'assignment' | 'message' | 'achievement' | 'reminder';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  timestamp: Date;
  read?: boolean;
  actionUrl?: string;
  actionLabel?: string;
  avatar?: string;
  metadata?: Record<string, any>;
  persistent?: boolean;
  autoClose?: boolean;
  duration?: number;
}

interface ToastNotification extends NotificationData {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  showProgress?: boolean;
}

// Notification Context
interface NotificationContextType {
  notifications: NotificationData[];
  addNotification: (notification: Omit<NotificationData, 'id' | 'timestamp'>) => string;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Notification Provider
interface NotificationProviderProps {
  children: React.ReactNode;
  maxNotifications?: number;
  defaultDuration?: number;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
  maxNotifications = 100,
  defaultDuration = 5000,
}) => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);
  
  const addNotification = useCallback((notification: Omit<NotificationData, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNotification: NotificationData = {
      ...notification,
      id,
      timestamp: new Date(),
      read: false,
      duration: notification.duration ?? defaultDuration,
    };
    
    setNotifications(prev => {
      const updated = [newNotification, ...prev];
      return updated.slice(0, maxNotifications);
    });
    
    return id;
  }, [maxNotifications, defaultDuration]);
  
  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);
  
  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  }, []);
  
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);
  
  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);
  
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    unreadCount,
  };
  
  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// Toast Notification Component
interface ToastProps {
  notification: ToastNotification;
  onClose: (id: string) => void;
  className?: string;
}

const Toast: React.FC<ToastProps> = ({ notification, onClose, className }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(100);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const intervalRef = useRef<NodeJS.Timeout>();
  
  const getTypeStyles = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };
  
  const getTypeIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };
  
  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => onClose(notification.id), 300);
  }, [notification.id, onClose]);
  
  useEffect(() => {
    setIsVisible(true);
    
    if (notification.autoClose !== false && notification.duration && notification.duration > 0) {
      timeoutRef.current = setTimeout(handleClose, notification.duration);
      
      if (notification.showProgress) {
        const interval = 50;
        const steps = notification.duration / interval;
        const progressStep = 100 / steps;
        
        intervalRef.current = setInterval(() => {
          setProgress(prev => {
            const newProgress = prev - progressStep;
            return newProgress <= 0 ? 0 : newProgress;
          });
        }, interval);
      }
    }
    
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [notification.duration, notification.autoClose, notification.showProgress, handleClose]);
  
  return (
    <div
      className={cn(
        'max-w-sm w-full border rounded-lg shadow-lg p-4 transition-all duration-300 transform',
        getTypeStyles(),
        {
          'translate-x-0 opacity-100': isVisible,
          'translate-x-full opacity-0': !isVisible,
        },
        className
      )}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getTypeIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium mb-1">{notification.title}</h4>
          <p className="text-sm opacity-90">{notification.message}</p>
          
          {notification.actionUrl && notification.actionLabel && (
            <button
              onClick={() => window.open(notification.actionUrl, '_blank')}
              className="mt-2 text-sm font-medium underline hover:no-underline transition-all"
            >
              {notification.actionLabel}
            </button>
          )}
        </div>
        
        <button
          onClick={handleClose}
          className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      
      {notification.showProgress && notification.autoClose !== false && (
        <div className="mt-3 w-full bg-black bg-opacity-10 rounded-full h-1">
          <div
            className="h-1 rounded-full bg-current transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

// Toast Container Component
interface ToastContainerProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  maxToasts?: number;
  className?: string;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  position = 'top-right',
  maxToasts = 5,
  className,
}) => {
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  
  const addToast = useCallback((toast: Omit<ToastNotification, 'id' | 'timestamp'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastNotification = {
      ...toast,
      id,
      timestamp: new Date(),
      position,
    };
    
    setToasts(prev => {
      const updated = [newToast, ...prev];
      return updated.slice(0, maxToasts);
    });
    
    return id;
  }, [position, maxToasts]);
  
  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);
  
  const getPositionStyles = () => {
    switch (position) {
      case 'top-right':
        return 'top-4 right-4';
      case 'top-left':
        return 'top-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      default:
        return 'top-4 right-4';
    }
  };
  
  // Expose addToast globally
  useEffect(() => {
    (window as any).addToast = addToast;
    return () => {
      delete (window as any).addToast;
    };
  }, [addToast]);
  
  return (
    <div
      className={cn(
        'fixed z-50 space-y-2',
        getPositionStyles(),
        className
      )}
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          notification={toast}
          onClose={removeToast}
        />
      ))}
    </div>
  );
};

// Notification Bell Component
interface NotificationBellProps {
  onClick?: () => void;
  className?: string;
  showBadge?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  onClick,
  className,
  showBadge = true,
  size = 'md',
}) => {
  const { unreadCount } = useNotifications();
  
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
  };
  
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative p-2 text-gray-600 hover:text-gray-800 transition-colors',
        className
      )}
    >
      <Bell className={sizeClasses[size]} />
      
      {showBadge && unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[1.25rem] h-5 flex items-center justify-center px-1">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </button>
  );
};

// Notification Center Component
interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  maxHeight?: string;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  isOpen,
  onClose,
  className,
  maxHeight = '32rem',
}) => {
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
    clearAll,
    unreadCount,
  } = useNotifications();
  
  const [filter, setFilter] = useState<'all' | 'unread' | string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'course':
        return <BookOpen className="w-4 h-4" />;
      case 'assignment':
        return <Calendar className="w-4 h-4" />;
      case 'message':
        return <MessageSquare className="w-4 h-4" />;
      case 'achievement':
        return <Award className="w-4 h-4" />;
      case 'reminder':
        return <Clock className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };
  
  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-red-500';
      case 'high':
        return 'border-l-orange-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-300';
    }
  };
  
  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread' && notification.read) return false;
    if (filter !== 'all' && filter !== 'unread' && notification.category !== filter) return false;
    if (searchQuery && !notification.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !notification.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });
  
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-25"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className={cn(
        'absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl',
        className
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
              {unreadCount > 0 && (
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                title={soundEnabled ? 'Disable sound' : 'Enable sound'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
              
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="p-4 border-b border-gray-200 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="flex-1 px-3 py-1 border border-gray-300 rounded-md text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="all">All notifications</option>
                <option value="unread">Unread only</option>
                <option value="course">Course updates</option>
                <option value="assignment">Assignments</option>
                <option value="message">Messages</option>
                <option value="achievement">Achievements</option>
                <option value="reminder">Reminders</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>
          
          {/* Actions */}
          {notifications.length > 0 && (
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                <MarkAsRead className="w-4 h-4" />
                <span>Mark all as read</span>
              </button>
              
              <button
                onClick={clearAll}
                className="flex items-center space-x-2 text-sm text-red-600 hover:text-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear all</span>
              </button>
            </div>
          )}
          
          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto" style={{ maxHeight }}>
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-gray-500">
                <Bell className="w-8 h-8 mb-2" />
                <p className="text-sm">
                  {searchQuery || filter !== 'all' ? 'No matching notifications' : 'No notifications yet'}
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      'p-4 border-l-4 hover:bg-gray-50 transition-colors cursor-pointer',
                      getPriorityColor(notification.priority),
                      {
                        'bg-blue-50': !notification.read,
                        'bg-white': notification.read,
                      }
                    )}
                    onClick={() => {
                      if (!notification.read) {
                        markAsRead(notification.id);
                      }
                      if (notification.actionUrl) {
                        window.open(notification.actionUrl, '_blank');
                      }
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {notification.avatar ? (
                          <img
                            src={notification.avatar}
                            alt=""
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <div className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center',
                            {
                              'bg-green-100 text-green-600': notification.type === 'success',
                              'bg-red-100 text-red-600': notification.type === 'error',
                              'bg-yellow-100 text-yellow-600': notification.type === 'warning',
                              'bg-blue-100 text-blue-600': notification.type === 'info',
                            }
                          )}>
                            {getCategoryIcon(notification.category)}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className={cn(
                            'text-sm truncate',
                            {
                              'font-semibold text-gray-900': !notification.read,
                              'font-medium text-gray-700': notification.read,
                            }
                          )}>
                            {notification.title}
                          </h4>
                          
                          <div className="flex items-center space-x-2 ml-2">
                            <span className="text-xs text-gray-500 whitespace-nowrap">
                              {formatTimestamp(notification.timestamp)}
                            </span>
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeNotification(notification.id);
                              }}
                              className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        
                        <p className={cn(
                          'text-sm mt-1 line-clamp-2',
                          {
                            'text-gray-800': !notification.read,
                            'text-gray-600': notification.read,
                          }
                        )}>
                          {notification.message}
                        </p>
                        
                        {notification.actionLabel && (
                          <button className="text-xs text-blue-600 hover:text-blue-700 mt-2 font-medium">
                            {notification.actionLabel}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Inline Notification Component
interface InlineNotificationProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
  showIcon?: boolean;
  actions?: { label: string; onClick: () => void }[];
}

export const InlineNotification: React.FC<InlineNotificationProps> = ({
  type,
  title,
  message,
  onClose,
  className,
  showIcon = true,
  actions = [],
}) => {
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };
  
  const getTypeIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };
  
  return (
    <div className={cn(
      'border rounded-lg p-4',
      getTypeStyles(),
      className
    )}>
      <div className="flex items-start space-x-3">
        {showIcon && (
          <div className="flex-shrink-0">
            {getTypeIcon()}
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          {title && (
            <h4 className="text-sm font-medium mb-1">{title}</h4>
          )}
          <p className="text-sm">{message}</p>
          
          {actions.length > 0 && (
            <div className="flex items-center space-x-4 mt-3">
              {actions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="text-sm font-medium underline hover:no-underline transition-all"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export {
  Toast,
  NotificationProvider,
  useNotifications,
};
export type {
  NotificationData,
  ToastNotification,
  NotificationContextType,
  ToastProps,
  NotificationBellProps,
  NotificationCenterProps,
  InlineNotificationProps,
};