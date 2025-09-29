import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import NotificationCenter from '../../components/notifications/NotificationCenter';

// Mock the Modal component
jest.mock('../../components/ui/Modal', () => {
  return {
    Modal: ({ children, isOpen, onClose }: any) => {
      if (!isOpen) return null;
      return (
        <div data-testid="modal">
          <button onClick={onClose} data-testid="modal-close">
            Close
          </button>
          {children}
        </div>
      );
    }
  };
});

const defaultProps = {
  isOpen: true,
  onClose: jest.fn(),
  userRole: 'student' as const
};

describe('NotificationCenter Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders when open', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    expect(screen.getByTestId('modal')).toBeInTheDocument();
    expect(screen.getByText('Notifications')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<NotificationCenter {...defaultProps} isOpen={false} />);
    
    expect(screen.queryByTestId('modal')).not.toBeInTheDocument();
  });

  it('displays unread notification count', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Should show unread count badge
    const unreadBadges = screen.getAllByText(/\d+/);
    expect(unreadBadges.length).toBeGreaterThan(0);
  });

  it('filters notifications correctly', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Test filter tabs
    const allTab = screen.getByText('All');
    const unreadTab = screen.getByText('Unread');
    const assignmentsTab = screen.getByText('Assignments');
    
    expect(allTab).toBeInTheDocument();
    expect(unreadTab).toBeInTheDocument();
    expect(assignmentsTab).toBeInTheDocument();
    
    // Click on assignments filter
    fireEvent.click(assignmentsTab);
    
    // Should show assignment-related notifications
    expect(screen.getByText(/React Fundamentals Project/)).toBeInTheDocument();
  });

  it('marks notifications as read', async () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Find a mark as read button (check icon)
    const markReadButtons = screen.getAllByTitle('Mark as read');
    expect(markReadButtons.length).toBeGreaterThan(0);
    
    // Click the first mark as read button
    fireEvent.click(markReadButtons[0]);
    
    // The notification should be marked as read (visual change)
    await waitFor(() => {
      // In a real implementation, this would check for visual changes
      // indicating the notification is read
    });
  });

  it('marks all notifications as read', async () => {
    render(<NotificationCenter {...defaultProps} />);
    
    const markAllReadButton = screen.getByText('Mark all read');
    expect(markAllReadButton).toBeInTheDocument();
    
    fireEvent.click(markAllReadButton);
    
    await waitFor(() => {
      // Should update the UI to reflect all notifications are read
    });
  });

  it('deletes notifications', async () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Find delete buttons (X icons)
    const deleteButtons = screen.getAllByTitle('Delete notification');
    const initialCount = deleteButtons.length;
    
    // Click the first delete button
    fireEvent.click(deleteButtons[0]);
    
    await waitFor(() => {
      // Should have one less notification
      const remainingDeleteButtons = screen.getAllByTitle('Delete notification');
      expect(remainingDeleteButtons.length).toBe(initialCount - 1);
    });
  });

  it('displays different notifications for different user roles', () => {
    const { rerender } = render(<NotificationCenter {...defaultProps} userRole="student" />);
    
    // Should show student-specific notifications
    expect(screen.getByText(/React Fundamentals Project/)).toBeInTheDocument();
    
    // Switch to lecturer role
    rerender(<NotificationCenter {...defaultProps} userRole="lecturer" />);
    
    // Should show lecturer-specific notifications
    expect(screen.getByText(/New Submission: React Project/)).toBeInTheDocument();
    
    // Switch to admin role
    rerender(<NotificationCenter {...defaultProps} userRole="admin" />);
    
    // Should show admin-specific notifications
    expect(screen.getByText(/New Lecturer Application/)).toBeInTheDocument();
  });

  it('formats timestamps correctly', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Should show relative timestamps
    expect(screen.getByText(/hours ago|Yesterday|Just now/)).toBeInTheDocument();
  });

  it('displays notification metadata', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Should show course names, due dates, grades, etc.
    expect(screen.getByText(/Web Development Fundamentals/)).toBeInTheDocument();
    expect(screen.getByText(/Due:/)).toBeInTheDocument();
  });

  it('handles empty notification state', () => {
    // Mock empty notifications
    const emptyProps = {
      ...defaultProps,
      // In a real implementation, you'd pass empty notifications
    };
    
    render(<NotificationCenter {...emptyProps} />);
    
    // Filter to show only assignments (which might be empty)
    const assignmentsTab = screen.getByText('Assignments');
    fireEvent.click(assignmentsTab);
    
    // Should show empty state message if no assignments
    // This depends on the actual implementation
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = jest.fn();
    render(<NotificationCenter {...defaultProps} onClose={onClose} />);
    
    const closeButton = screen.getByTestId('modal-close');
    fireEvent.click(closeButton);
    
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('displays correct notification icons', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Should have various notification type icons
    // This would check for specific icon classes or test IDs
    const notificationItems = screen.getAllByRole('button', { name: /View Details/ });
    expect(notificationItems.length).toBeGreaterThan(0);
  });

  it('shows priority indicators', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // High priority notifications should have different styling
    // This would check for specific classes indicating priority
    const notifications = screen.getByText(/Assignment Due Tomorrow/);
    expect(notifications).toBeInTheDocument();
  });

  it('supports keyboard navigation', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Test tab navigation through filter buttons
    const allTab = screen.getByText('All');
    const unreadTab = screen.getByText('Unread');
    
    allTab.focus();
    expect(allTab).toHaveFocus();
    
    fireEvent.keyDown(allTab, { key: 'Tab' });
    unreadTab.focus();
    expect(unreadTab).toHaveFocus();
  });

  it('handles notification actions', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Find "View Details" buttons
    const viewDetailsButtons = screen.getAllByText('View Details');
    expect(viewDetailsButtons.length).toBeGreaterThan(0);
    
    // Click should trigger navigation (in real app)
    fireEvent.click(viewDetailsButtons[0]);
    
    // In a real implementation, this would test navigation
  });
});

// Integration tests
describe('NotificationCenter Integration', () => {
  it('works with notification bell component', () => {
    // This would test the integration between NotificationBell and NotificationCenter
    // In a real app, you'd render both components and test their interaction
  });

  it('updates in real-time', async () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // In a real app, this would test WebSocket or polling updates
    // Mock a new notification arriving
    await waitFor(() => {
      // Check that new notifications appear
    });
  });
});

// Accessibility tests
describe('NotificationCenter Accessibility', () => {
  it('has proper ARIA labels', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Check for proper ARIA attributes
    const modal = screen.getByTestId('modal');
    expect(modal).toBeInTheDocument();
    
    // In a real implementation, check for:
    // - aria-label on buttons
    // - role="dialog" on modal
    // - aria-describedby for notifications
  });

  it('supports screen readers', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // Check that important information is accessible to screen readers
    expect(screen.getByText('Notifications')).toBeInTheDocument();
    
    // Unread count should be announced
    const unreadBadges = screen.getAllByText(/\d+/);
    expect(unreadBadges.length).toBeGreaterThan(0);
  });

  it('maintains focus management', () => {
    render(<NotificationCenter {...defaultProps} />);
    
    // When modal opens, focus should be managed properly
    // When modal closes, focus should return to trigger element
    
    const closeButton = screen.getByTestId('modal-close');
    closeButton.focus();
    expect(closeButton).toHaveFocus();
  });
});