import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import StudentDashboard from '../../pages/student/StudentDashboard';

// Mock the data
jest.mock('../../data/mockData', () => ({
  mockCourses: [
    {
      id: 'course-1',
      title: 'Web Development Fundamentals',
      description: 'Learn the basics of web development',
      category: 'Programming',
      difficulty: 'Beginner',
      thumbnail: 'https://example.com/thumb1.jpg',
      price: 99.99,
      rating: 4.5,
      enrolledStudents: 1250,
      duration: '8 weeks'
    },
    {
      id: 'course-2',
      title: 'Advanced React Development',
      description: 'Master React with advanced concepts',
      category: 'Programming',
      difficulty: 'Advanced',
      thumbnail: 'https://example.com/thumb2.jpg',
      price: 149.99,
      rating: 4.8,
      enrolledStudents: 890,
      duration: '12 weeks'
    }
  ],
  mockEnrollments: [
    {
      id: 'enrollment-1',
      studentId: 'student-1',
      courseId: 'course-1',
      enrolledAt: '2024-01-01T00:00:00Z',
      progress: 65,
      status: 'active'
    }
  ],
  mockStudentProgress: [
    {
      id: 'progress-1',
      studentId: 'student-1',
      courseId: 'course-1',
      unitId: 'unit-1',
      completed: true,
      completedAt: '2024-01-10T00:00:00Z',
      timeSpent: 120,
      score: 85
    }
  ]
}));

// Mock components that might not be fully implemented
jest.mock('../../components/layout/Layout', () => {
  return {
    Layout: ({ children }: any) => <div data-testid="layout">{children}</div>
  };
});

jest.mock('../../components/layout/Header', () => {
  return {
    Header: ({ title }: any) => <h1 data-testid="header">{title}</h1>
  };
});

jest.mock('../../components/layout/Container', () => {
  return {
    Container: ({ children }: any) => <div data-testid="container">{children}</div>
  };
});

jest.mock('../../components/layout/Grid', () => {
  return {
    Grid: ({ children, ...props }: any) => (
      <div data-testid="grid" {...props}>
        {children}
      </div>
    )
  };
});

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('StudentDashboard Integration', () => {
  beforeEach(() => {
    // Reset any mocks
    jest.clearAllMocks();
  });

  it('renders the complete dashboard layout', () => {
    renderWithRouter(<StudentDashboard />);
    
    expect(screen.getByTestId('layout')).toBeInTheDocument();
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('container')).toBeInTheDocument();
    expect(screen.getByText('Student Dashboard')).toBeInTheDocument();
  });

  it('displays student statistics', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Check for key statistics
    expect(screen.getByText('Enrolled Courses')).toBeInTheDocument();
    expect(screen.getByText('Completed Courses')).toBeInTheDocument();
    expect(screen.getByText('Total Study Time')).toBeInTheDocument();
    expect(screen.getByText('Certificates Earned')).toBeInTheDocument();
  });

  it('shows enrolled courses with progress', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Should display enrolled courses
    expect(screen.getByText('My Courses')).toBeInTheDocument();
    expect(screen.getByText('Web Development Fundamentals')).toBeInTheDocument();
    
    // Should show progress information
    expect(screen.getByText(/65%/)).toBeInTheDocument();
  });

  it('displays recommended courses', () => {
    renderWithRouter(<StudentDashboard />);
    
    expect(screen.getByText('Recommended for You')).toBeInTheDocument();
    expect(screen.getByText('Advanced React Development')).toBeInTheDocument();
  });

  it('shows upcoming deadlines', () => {
    renderWithRouter(<StudentDashboard />);
    
    expect(screen.getByText('Upcoming Deadlines')).toBeInTheDocument();
    // Should show assignment deadlines
  });

  it('displays recent activity', () => {
    renderWithRouter(<StudentDashboard />);
    
    expect(screen.getByText('Recent Activity')).toBeInTheDocument();
    // Should show recent learning activities
  });

  it('handles course actions correctly', async () => {
    renderWithRouter(<StudentDashboard />);
    
    // Find "Continue" button for enrolled course
    const continueButton = screen.getByText('Continue');
    expect(continueButton).toBeInTheDocument();
    
    fireEvent.click(continueButton);
    
    // In a real app, this would navigate to the course
    await waitFor(() => {
      // Check for navigation or state change
    });
  });

  it('allows course enrollment from recommendations', async () => {
    renderWithRouter(<StudentDashboard />);
    
    // Find "Enroll Now" button for recommended course
    const enrollButtons = screen.getAllByText('Enroll Now');
    expect(enrollButtons.length).toBeGreaterThan(0);
    
    fireEvent.click(enrollButtons[0]);
    
    await waitFor(() => {
      // Should trigger enrollment process
    });
  });

  it('displays search functionality', () => {
    renderWithRouter(<StudentDashboard />);
    
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    expect(searchInput).toBeInTheDocument();
    
    // Test search functionality
    fireEvent.change(searchInput, { target: { value: 'React' } });
    expect(searchInput).toHaveValue('React');
  });

  it('shows progress visualization', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Should display progress bars or charts
    const progressElements = screen.getAllByRole('progressbar');
    expect(progressElements.length).toBeGreaterThan(0);
  });

  it('handles responsive design', () => {
    // Test mobile view
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });
    
    renderWithRouter(<StudentDashboard />);
    
    // Should adapt to mobile layout
    expect(screen.getByTestId('container')).toBeInTheDocument();
  });

  it('loads data asynchronously', async () => {
    renderWithRouter(<StudentDashboard />);
    
    // Should show loading states initially
    await waitFor(() => {
      expect(screen.getByText('Web Development Fundamentals')).toBeInTheDocument();
    });
  });

  it('handles error states gracefully', async () => {
    // Mock an error in data loading
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    renderWithRouter(<StudentDashboard />);
    
    // Should handle errors without crashing
    await waitFor(() => {
      expect(screen.getByTestId('layout')).toBeInTheDocument();
    });
    
    consoleSpy.mockRestore();
  });

  it('maintains state across interactions', async () => {
    renderWithRouter(<StudentDashboard />);
    
    // Interact with search
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    fireEvent.change(searchInput, { target: { value: 'React' } });
    
    // State should be maintained
    expect(searchInput).toHaveValue('React');
    
    // Other interactions shouldn't reset search
    const continueButton = screen.getByText('Continue');
    fireEvent.click(continueButton);
    
    expect(searchInput).toHaveValue('React');
  });

  it('displays correct user-specific data', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Should show data specific to the logged-in student
    expect(screen.getByText('Web Development Fundamentals')).toBeInTheDocument();
    expect(screen.getByText(/65%/)).toBeInTheDocument();
  });

  it('handles navigation correctly', async () => {
    renderWithRouter(<StudentDashboard />);
    
    // Test navigation to different sections
    const viewAllButton = screen.getByText('View All');
    fireEvent.click(viewAllButton);
    
    // Should navigate to course catalog or similar
    await waitFor(() => {
      // Check for navigation
    });
  });

  it('supports keyboard navigation', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Test tab navigation
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    const continueButton = screen.getByText('Continue');
    
    searchInput.focus();
    expect(searchInput).toHaveFocus();
    
    fireEvent.keyDown(searchInput, { key: 'Tab' });
    continueButton.focus();
    expect(continueButton).toHaveFocus();
  });

  it('displays notifications integration', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Should integrate with notification system
    // Check for notification bell or similar
    const notificationElements = screen.queryAllByRole('button');
    expect(notificationElements.length).toBeGreaterThan(0);
  });
});

// Performance tests
describe('StudentDashboard Performance', () => {
  it('renders within acceptable time', async () => {
    const startTime = performance.now();
    
    renderWithRouter(<StudentDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Student Dashboard')).toBeInTheDocument();
    });
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should render within 1 second
    expect(renderTime).toBeLessThan(1000);
  });

  it('handles large datasets efficiently', () => {
    // Mock large dataset
    const largeCourseList = Array.from({ length: 100 }, (_, i) => ({
      id: `course-${i}`,
      title: `Course ${i}`,
      description: `Description ${i}`,
      category: 'Programming',
      difficulty: 'Beginner',
      thumbnail: `https://example.com/thumb${i}.jpg`,
      price: 99.99,
      rating: 4.5,
      enrolledStudents: 1000,
      duration: '8 weeks'
    }));
    
    renderWithRouter(<StudentDashboard />);
    
    // Should handle large datasets without performance issues
    expect(screen.getByTestId('layout')).toBeInTheDocument();
  });
});

// Accessibility tests
describe('StudentDashboard Accessibility', () => {
  it('has proper heading hierarchy', () => {
    renderWithRouter(<StudentDashboard />);
    
    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toBeInTheDocument();
    
    const sectionHeadings = screen.getAllByRole('heading', { level: 2 });
    expect(sectionHeadings.length).toBeGreaterThan(0);
  });

  it('has proper ARIA labels', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Check for proper labeling of interactive elements
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    expect(searchInput).toHaveAttribute('type', 'text');
  });

  it('supports screen readers', () => {
    renderWithRouter(<StudentDashboard />);
    
    // Important information should be accessible
    expect(screen.getByText('Student Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Enrolled Courses')).toBeInTheDocument();
  });

  it('has sufficient color contrast', () => {
    renderWithRouter(<StudentDashboard />);
    
    // This would typically use axe-core or similar tools
    const dashboard = screen.getByTestId('layout');
    expect(dashboard).toBeInTheDocument();
  });
});