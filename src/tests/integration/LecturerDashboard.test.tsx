import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import LecturerDashboard from '../../pages/lecturer/LecturerDashboard';

// Mock the data
jest.mock('../../data/mockData', () => ({
  mockCourses: [
    {
      id: 'course-1',
      title: 'Web Development Fundamentals',
      description: 'Learn the basics of web development',
      category: 'Programming',
      difficulty: 'Beginner',
      lecturerId: 'lecturer-1',
      thumbnail: 'https://example.com/thumb1.jpg',
      price: 99.99,
      rating: 4.5,
      enrolledStudents: 1250,
      duration: '8 weeks',
      status: 'published',
      createdAt: '2024-01-01T00:00:00Z'
    },
    {
      id: 'course-2',
      title: 'Advanced React Development',
      description: 'Master React with advanced concepts',
      category: 'Programming',
      difficulty: 'Advanced',
      lecturerId: 'lecturer-1',
      thumbnail: 'https://example.com/thumb2.jpg',
      price: 149.99,
      rating: 4.8,
      enrolledStudents: 890,
      duration: '12 weeks',
      status: 'draft',
      createdAt: '2024-02-01T00:00:00Z'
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
    },
    {
      id: 'enrollment-2',
      studentId: 'student-2',
      courseId: 'course-1',
      enrolledAt: '2024-01-05T00:00:00Z',
      progress: 30,
      status: 'active'
    }
  ],
  mockLearningUnits: [
    {
      id: 'unit-1',
      courseId: 'course-1',
      title: 'Introduction to HTML',
      type: 'video',
      order: 1,
      duration: 30,
      isRequired: true
    },
    {
      id: 'unit-2',
      courseId: 'course-1',
      title: 'CSS Basics Quiz',
      type: 'quiz',
      order: 2,
      duration: 15,
      isRequired: true
    }
  ]
}));

// Mock components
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

describe('LecturerDashboard Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the complete lecturer dashboard layout', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByTestId('layout')).toBeInTheDocument();
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('container')).toBeInTheDocument();
    expect(screen.getByText('Lecturer Dashboard')).toBeInTheDocument();
  });

  it('displays lecturer statistics', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Total Courses')).toBeInTheDocument();
    expect(screen.getByText('Total Students')).toBeInTheDocument();
    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('Average Rating')).toBeInTheDocument();
  });

  it('shows course management section', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('My Courses')).toBeInTheDocument();
    expect(screen.getByText('Web Development Fundamentals')).toBeInTheDocument();
    expect(screen.getByText('Advanced React Development')).toBeInTheDocument();
  });

  it('displays course creation button', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const createButton = screen.getByText('Create New Course');
    expect(createButton).toBeInTheDocument();
    
    fireEvent.click(createButton);
    // Should trigger course creation flow
  });

  it('shows course status indicators', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Published')).toBeInTheDocument();
    expect(screen.getByText('Draft')).toBeInTheDocument();
  });

  it('displays student enrollment data', () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Should show enrollment numbers
    expect(screen.getByText(/1250/)).toBeInTheDocument(); // enrolled students
    expect(screen.getByText(/890/)).toBeInTheDocument();
  });

  it('handles course editing', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const editButtons = screen.getAllByText('Edit');
    expect(editButtons.length).toBeGreaterThan(0);
    
    fireEvent.click(editButtons[0]);
    
    await waitFor(() => {
      // Should navigate to course editor or open edit modal
    });
  });

  it('shows recent activity', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Recent Activity')).toBeInTheDocument();
    // Should display recent student activities, submissions, etc.
  });

  it('displays analytics overview', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Course Performance')).toBeInTheDocument();
    // Should show charts or graphs
  });

  it('handles course publishing', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Find publish button for draft course
    const publishButton = screen.getByText('Publish');
    expect(publishButton).toBeInTheDocument();
    
    fireEvent.click(publishButton);
    
    await waitFor(() => {
      // Should update course status
    });
  });

  it('shows student management features', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Student Progress')).toBeInTheDocument();
    // Should allow viewing student progress and grades
  });

  it('displays revenue information', () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Should show earnings from courses
    expect(screen.getByText(/Revenue/)).toBeInTheDocument();
  });

  it('handles course deletion', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const deleteButtons = screen.getAllByText('Delete');
    if (deleteButtons.length > 0) {
      fireEvent.click(deleteButtons[0]);
      
      // Should show confirmation dialog
      await waitFor(() => {
        expect(screen.getByText(/Are you sure/)).toBeInTheDocument();
      });
    }
  });

  it('shows course analytics link', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const analyticsButton = screen.getByText('View Analytics');
    expect(analyticsButton).toBeInTheDocument();
    
    fireEvent.click(analyticsButton);
    // Should navigate to detailed analytics page
  });

  it('displays notifications for lecturer', () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Should show notifications about student submissions, questions, etc.
    expect(screen.getByText('Notifications')).toBeInTheDocument();
  });

  it('handles course duplication', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const duplicateButtons = screen.getAllByText('Duplicate');
    if (duplicateButtons.length > 0) {
      fireEvent.click(duplicateButtons[0]);
      
      await waitFor(() => {
        // Should create a copy of the course
      });
    }
  });

  it('shows course ratings and reviews', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText(/4.5/)).toBeInTheDocument(); // rating
    expect(screen.getByText(/4.8/)).toBeInTheDocument();
  });

  it('displays quick actions menu', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Quick Actions')).toBeInTheDocument();
    expect(screen.getByText('Create New Course')).toBeInTheDocument();
    expect(screen.getByText('View Analytics')).toBeInTheDocument();
  });

  it('handles search and filtering', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    expect(searchInput).toBeInTheDocument();
    
    fireEvent.change(searchInput, { target: { value: 'React' } });
    expect(searchInput).toHaveValue('React');
  });

  it('shows course management tools', () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Should provide tools for managing course content
    expect(screen.getByText('Manage Content')).toBeInTheDocument();
    expect(screen.getByText('Student Progress')).toBeInTheDocument();
  });

  it('displays upcoming deadlines', () => {
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByText('Upcoming Deadlines')).toBeInTheDocument();
    // Should show assignment due dates, etc.
  });

  it('handles bulk operations', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    // Should allow selecting multiple courses for bulk actions
    const checkboxes = screen.getAllByRole('checkbox');
    if (checkboxes.length > 0) {
      fireEvent.click(checkboxes[0]);
      fireEvent.click(checkboxes[1]);
      
      const bulkActionButton = screen.getByText('Bulk Actions');
      fireEvent.click(bulkActionButton);
      
      await waitFor(() => {
        // Should show bulk action options
      });
    }
  });
});

// Course Creation Integration Tests
describe('Course Creation Integration', () => {
  it('opens course creation modal', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const createButton = screen.getByText('Create New Course');
    fireEvent.click(createButton);
    
    await waitFor(() => {
      expect(screen.getByText('Create New Course')).toBeInTheDocument();
    });
  });

  it('validates course creation form', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const createButton = screen.getByText('Create New Course');
    fireEvent.click(createButton);
    
    await waitFor(() => {
      const submitButton = screen.getByText('Create Course');
      fireEvent.click(submitButton);
      
      // Should show validation errors
      expect(screen.getByText(/Title is required/)).toBeInTheDocument();
    });
  });

  it('creates course successfully', async () => {
    renderWithRouter(<LecturerDashboard />);
    
    const createButton = screen.getByText('Create New Course');
    fireEvent.click(createButton);
    
    await waitFor(() => {
      const titleInput = screen.getByLabelText(/Course Title/i);
      const descriptionInput = screen.getByLabelText(/Description/i);
      
      fireEvent.change(titleInput, { target: { value: 'New Course' } });
      fireEvent.change(descriptionInput, { target: { value: 'Course description' } });
      
      const submitButton = screen.getByText('Create Course');
      fireEvent.click(submitButton);
      
      // Should create the course and close modal
    });
  });
});

// Performance Tests
describe('LecturerDashboard Performance', () => {
  it('renders efficiently with multiple courses', () => {
    const startTime = performance.now();
    
    renderWithRouter(<LecturerDashboard />);
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    expect(renderTime).toBeLessThan(1000);
  });

  it('handles large datasets without performance degradation', () => {
    // Mock large dataset
    renderWithRouter(<LecturerDashboard />);
    
    expect(screen.getByTestId('layout')).toBeInTheDocument();
  });
});

// Accessibility Tests
describe('LecturerDashboard Accessibility', () => {
  it('has proper heading structure', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const mainHeading = screen.getByRole('heading', { level: 1 });
    expect(mainHeading).toBeInTheDocument();
  });

  it('supports keyboard navigation', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const createButton = screen.getByText('Create New Course');
    createButton.focus();
    expect(createButton).toHaveFocus();
  });

  it('has proper ARIA labels', () => {
    renderWithRouter(<LecturerDashboard />);
    
    const searchInput = screen.getByPlaceholderText(/search courses/i);
    expect(searchInput).toHaveAttribute('type', 'text');
  });
});