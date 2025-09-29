import React, { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import NotificationCenter from './NotificationCenter';

interface NotificationBellProps {
  userRole: 'student' | 'lecturer' | 'admin';
  className?: string;
}

const NotificationBell: React.FC<NotificationBellProps> = ({ userRole, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  // Mock function to get unread notifications count
  const getUnreadCount = () => {
    // In a real app, this would fetch from an API or state management
    const mockUnreadCounts = {
      student: 3,
      lecturer: 5,
      admin: 2
    };
    return mockUnreadCounts[userRole] || 0;
  };

  // Simulate real-time notifications
  useEffect(() => {
    const count = getUnreadCount();
    setUnreadCount(count);

    // Simulate new notifications coming in
    const interval = setInterval(() => {
      const shouldAddNotification = Math.random() < 0.1; // 10% chance every 30 seconds
      if (shouldAddNotification) {
        setUnreadCount(prev => prev + 1);
        setHasNewNotification(true);
        
        // Reset animation after 3 seconds
        setTimeout(() => setHasNewNotification(false), 3000);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [userRole]);

  const handleClick = () => {
    setIsOpen(true);
    setHasNewNotification(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    // Refresh unread count when closing
    setUnreadCount(getUnreadCount());
  };

  return (
    <>
      <div className={`relative ${className}`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClick}
          className={`relative p-2 transition-all duration-200 ${
            hasNewNotification ? 'animate-pulse' : ''
          } hover:bg-gray-100`}
          aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
        >
          <Bell 
            className={`w-5 h-5 transition-colors ${
              unreadCount > 0 ? 'text-blue-600' : 'text-gray-600'
            }`} 
          />
          
          {/* Unread count badge */}
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] text-xs flex items-center justify-center p-0 transition-all duration-200 ${
                hasNewNotification ? 'scale-110' : 'scale-100'
              }`}
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
          
          {/* New notification indicator */}
          {hasNewNotification && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          )}
        </Button>
      </div>

      {/* Notification Center Modal */}
      <NotificationCenter
        isOpen={isOpen}
        onClose={handleClose}
        userRole={userRole}
      />
    </>
  );
};

export default NotificationBell;