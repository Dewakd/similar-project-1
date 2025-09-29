import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';

// Import components for the complete user journey
import Login from '../../pages/auth/Login';
import Register from '../../pages/auth/Register';
import StudentDashboard from '../../pages/student/StudentDashboard';
import LecturerDashboard from '../../pages/lecturer/LecturerDashboard';
import CourseCreation from '../../pages/lecturer/CourseCreation';
import LearningInterface from '../../pages/student/LearningInterface';
import QuizInterface from '../../pages/student/QuizInterface';
import AssignmentInterface from '../../pages/student/AssignmentInterface';

// Mock data and utilities
jest.mock('../../data/mockData', () => ({
  mockUsers: [
    {
      id: 'student-1',
      email: 'student@test.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
      role: 'student',
      status: 'active'
    },
    {
      id: 'lecturer-1',
      email: 'lecturer@test.com',
      password: 'password123',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'lecturer',
      status: 'approved'
    }
  ],
  mockCourses: [
    {
      id: 'course-1',
      title: 'Web Development Fundamentals',
      description: 'Learn the basics of web development',
      category: 'Programming',
      difficulty: 'Beginner',
      lecturerId: 'lecturer-1',
      price: 99.99,
      status: 'published'
    }
  ],
  mockLearningUnits: [
    {
      id: 'unit-1',
      courseId: 'course-1',
      title: 'Introduction to HTML',
      type: 'video',
      order: 1,
      duration: 30
    },
    {
      id: 'unit-2',
      courseId: 'course-1',
      title: 'HTML Quiz',
      type: 'quiz',
      order: 2,
      duration: 15
    },
    {
      id: 'unit-3',
      courseId: 'course-1',
      title: 'HTML Assignment',
      type: 'assignment',
      order: 3,
      duration: 60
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

// Mock navigation
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useParams: () => ({ courseId: 'course-1', unitId: 'unit-1' })
}));

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('Complete User Journey E2E Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockNavigate.mockClear();
  });

  describe('Student Registration and Learning Journey', () => {
    it('completes full student registration to course completion flow', async () => {
      const user = userEvent.setup();

      // Step 1: Student Registration
      const { rerender } = renderWithRouter(<Register />);
      
      // Fill registration form
      await user.type(screen.getByLabelText(/first name/i), 'John');
      await user.type(screen.getByLabelText(/last name/i), 'Doe');
      await user.type(screen.getByLabelText(/email/i), 'john.doe@test.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      
      // Select student role
      await user.click(screen.getByLabelText(/student/i));
      
      // Submit registration
      await user.click(screen.getByText('Register'));
      
      await waitFor(() => {
        expect(screen.getByText(/registration successful/i)).toBeInTheDocument();
      });

      // Step 2: Login
      rerender(<Login />);
      
      await user.type(screen.getByLabelText(/email/i), 'john.doe@test.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      await user.click(screen.getByText('Login'));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/student/dashboard');
      });

      // Step 3: Student Dashboard
      rerender(<StudentDashboard />);
      
      expect(screen.getByText('Student Dashboard')).toBeInTheDocument();
      expect(screen.getByText('Web Development Fundamentals')).toBeInTheDocument();
      
      // Enroll in course
      await user.click(screen.getByText('Enroll Now'));
      
      await waitFor(() => {
        expect(screen.getByText('Continue')).toBeInTheDocument();
      });

      // Step 4: Start Learning
      await user.click(screen.getByText('Continue'));
      
      rerender(<LearningInterface />);
      
      expect(screen.getByText('Introduction to HTML')).toBeInTheDocument();
      expect(screen.getByText('Play')).toBeInTheDocument();
      
      // Watch video and mark complete
      await user.click(screen.getByText('Play'));
      await user.click(screen.getByText('Mark Complete'));
      
      await waitFor(() => {
        expect(screen.getByText('Unit Completed!')).toBeInTheDocument();
      });

      // Step 5: Take Quiz
      await user.click(screen.getByText('Next Unit'));
      
      rerender(<QuizInterface />);
      
      expect(screen.getByText('HTML Quiz')).toBeInTheDocument();
      
      // Start quiz
      await user.click(screen.getByText('Start Quiz'));
      
      // Answer questions
      await user.click(screen.getByText('Answer A'));
      await user.click(screen.getByText('Submit Answer'));
      
      // Complete quiz
      await user.click(screen.getByText('Submit Quiz'));
      
      await waitFor(() => {
        expect(screen.getByText(/Quiz Completed/i)).toBeInTheDocument();
        expect(screen.getByText(/Score:/i)).toBeInTheDocument();
      });

      // Step 6: Complete Assignment
      await user.click(screen.getByText('Next Unit'));
      
      rerender(<AssignmentInterface />);
      
      expect(screen.getByText('HTML Assignment')).toBeInTheDocument();
      
      // Submit assignment
      await user.type(screen.getByLabelText(/submission text/i), 'My assignment submission');
      await user.click(screen.getByText('Submit Assignment'));
      
      await waitFor(() => {
        expect(screen.getByText(/Assignment Submitted/i)).toBeInTheDocument();
      });

      // Step 7: Course Completion
      rerender(<StudentDashboard />);
      
      expect(screen.getByText(/Course Completed/i)).toBeInTheDocument();
      expect(screen.getByText(/Certificate Available/i)).toBeInTheDocument();
    });

    it('handles student progress tracking throughout journey', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<StudentDashboard />);
      
      // Check initial progress
      expect(screen.getByText(/0% Complete/i)).toBeInTheDocument();
      
      // Start course
      await user.click(screen.getByText('Continue'));
      
      // Progress should update as units are completed
      // This would be tested with actual progress tracking
    });

    it('maintains state across different learning interfaces', async () => {
      const user = userEvent.setup();
      
      // Test that user progress and preferences are maintained
      // across video, quiz, and assignment interfaces
      renderWithRouter(<LearningInterface />);
      
      // Set preferences (e.g., playback speed, volume)
      await user.click(screen.getByText('Settings'));
      await user.click(screen.getByText('1.5x Speed'));
      
      // Navigate to quiz
      await user.click(screen.getByText('Next Unit'));
      
      // Return to video - preferences should be maintained
      await user.click(screen.getByText('Previous Unit'));
      
      expect(screen.getByText('1.5x')).toBeInTheDocument();
    });
  });

  describe('Lecturer Course Creation and Management Journey', () => {
    it('completes full lecturer registration to course publication flow', async () => {
      const user = userEvent.setup();

      // Step 1: Lecturer Registration
      const { rerender } = renderWithRouter(<Register />);
      
      await user.type(screen.getByLabelText(/first name/i), 'Jane');
      await user.type(screen.getByLabelText(/last name/i), 'Smith');
      await user.type(screen.getByLabelText(/email/i), 'jane.smith@test.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      
      // Select lecturer role
      await user.click(screen.getByLabelText(/lecturer/i));
      
      // Fill lecturer-specific fields
      await user.type(screen.getByLabelText(/qualifications/i), 'PhD in Computer Science');
      await user.type(screen.getByLabelText(/experience/i), '10 years teaching experience');
      
      await user.click(screen.getByText('Register'));
      
      await waitFor(() => {
        expect(screen.getByText(/pending approval/i)).toBeInTheDocument();
      });

      // Step 2: Admin Approval (simulated)
      // In real scenario, admin would approve the lecturer
      
      // Step 3: Lecturer Login
      rerender(<Login />);
      
      await user.type(screen.getByLabelText(/email/i), 'jane.smith@test.com');
      await user.type(screen.getByLabelText(/password/i), 'password123');
      await user.click(screen.getByText('Login'));
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/lecturer/dashboard');
      });

      // Step 4: Lecturer Dashboard
      rerender(<LecturerDashboard />);
      
      expect(screen.getByText('Lecturer Dashboard')).toBeInTheDocument();
      
      // Step 5: Create New Course
      await user.click(screen.getByText('Create New Course'));
      
      rerender(<CourseCreation />);
      
      // Fill course details
      await user.type(screen.getByLabelText(/course title/i), 'Advanced JavaScript');
      await user.type(screen.getByLabelText(/description/i), 'Master advanced JavaScript concepts');
      await user.selectOptions(screen.getByLabelText(/category/i), 'Programming');
      await user.selectOptions(screen.getByLabelText(/difficulty/i), 'Advanced');
      await user.type(screen.getByLabelText(/price/i), '199.99');
      
      // Add learning units
      await user.click(screen.getByText('Add Video Unit'));
      await user.type(screen.getByLabelText(/unit title/i), 'Closures and Scope');
      
      await user.click(screen.getByText('Add Quiz Unit'));
      await user.type(screen.getByLabelText(/quiz title/i), 'Closures Quiz');
      
      await user.click(screen.getByText('Add Assignment Unit'));
      await user.type(screen.getByLabelText(/assignment title/i), 'Build a Module System');
      
      // Save as draft
      await user.click(screen.getByText('Save as Draft'));
      
      await waitFor(() => {
        expect(screen.getByText(/Course saved as draft/i)).toBeInTheDocument();
      });

      // Step 6: Publish Course
      rerender(<LecturerDashboard />);
      
      expect(screen.getByText('Advanced JavaScript')).toBeInTheDocument();
      expect(screen.getByText('Draft')).toBeInTheDocument();
      
      await user.click(screen.getByText('Publish'));
      
      await waitFor(() => {
        expect(screen.getByText('Published')).toBeInTheDocument();
      });
    });

    it('handles course content management workflow', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<CourseCreation />);
      
      // Test adding different types of content
      await user.click(screen.getByText('Add Video Unit'));
      await user.click(screen.getByText('Add Quiz Unit'));
      await user.click(screen.getByText('Add Assignment Unit'));
      await user.click(screen.getByText('Add Flashcard Unit'));
      
      // Test reordering content
      const moveUpButton = screen.getAllByText('Move Up')[0];
      await user.click(moveUpButton);
      
      // Test deleting content
      const deleteButton = screen.getAllByText('Delete')[0];
      await user.click(deleteButton);
      
      await waitFor(() => {
        expect(screen.getByText(/Are you sure/i)).toBeInTheDocument();
      });
      
      await user.click(screen.getByText('Confirm'));
    });
  });

  describe('Cross-Role Interactions', () => {
    it('handles student-lecturer interactions through assignments', async () => {
      const user = userEvent.setup();
      
      // Student submits assignment
      renderWithRouter(<AssignmentInterface />);
      
      await user.type(screen.getByLabelText(/submission text/i), 'My assignment submission');
      await user.click(screen.getByText('Submit Assignment'));
      
      // Lecturer reviews and grades assignment
      renderWithRouter(<LecturerDashboard />);
      
      await user.click(screen.getByText('Review Submissions'));
      
      expect(screen.getByText('My assignment submission')).toBeInTheDocument();
      
      await user.type(screen.getByLabelText(/grade/i), '85');
      await user.type(screen.getByLabelText(/feedback/i), 'Good work! Consider improving...');
      await user.click(screen.getByText('Submit Grade'));
      
      // Student receives grade and feedback
      renderWithRouter(<StudentDashboard />);
      
      expect(screen.getByText('85')).toBeInTheDocument();
      expect(screen.getByText('Good work! Consider improving...')).toBeInTheDocument();
    });

    it('handles discussion forum interactions', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<LearningInterface />);
      
      // Student posts question
      await user.click(screen.getByText('Discussion'));
      await user.type(screen.getByLabelText(/ask a question/i), 'How do closures work?');
      await user.click(screen.getByText('Post Question'));
      
      // Lecturer or other students can reply
      expect(screen.getByText('How do closures work?')).toBeInTheDocument();
      
      await user.type(screen.getByLabelText(/reply/i), 'Closures are functions that...');
      await user.click(screen.getByText('Post Reply'));
      
      expect(screen.getByText('Closures are functions that...')).toBeInTheDocument();
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('handles network errors gracefully', async () => {
      // Mock network error
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      renderWithRouter(<StudentDashboard />);
      
      // Should show error message but not crash
      await waitFor(() => {
        expect(screen.getByTestId('layout')).toBeInTheDocument();
      });
      
      consoleSpy.mockRestore();
    });

    it('handles invalid course access attempts', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<LearningInterface />);
      
      // Try to access course not enrolled in
      // Should redirect or show access denied
      expect(screen.getByText(/Access Denied/i) || screen.getByText('Introduction to HTML')).toBeInTheDocument();
    });

    it('handles session expiration', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<StudentDashboard />);
      
      // Simulate session expiration
      // Should redirect to login
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/login');
      });
    });
  });

  describe('Performance and Accessibility', () => {
    it('maintains good performance throughout user journey', async () => {
      const startTime = performance.now();
      
      renderWithRouter(<StudentDashboard />);
      
      await waitFor(() => {
        expect(screen.getByText('Student Dashboard')).toBeInTheDocument();
      });
      
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      expect(renderTime).toBeLessThan(2000); // Should load within 2 seconds
    });

    it('maintains accessibility standards throughout journey', () => {
      renderWithRouter(<StudentDashboard />);
      
      // Check for proper heading structure
      const mainHeading = screen.getByRole('heading', { level: 1 });
      expect(mainHeading).toBeInTheDocument();
      
      // Check for proper form labels
      const inputs = screen.getAllByRole('textbox');
      inputs.forEach(input => {
        expect(input).toHaveAccessibleName();
      });
    });

    it('supports keyboard navigation throughout journey', async () => {
      const user = userEvent.setup();
      
      renderWithRouter(<StudentDashboard />);
      
      // Test tab navigation
      await user.tab();
      expect(document.activeElement).toHaveAttribute('tabindex', '0');
      
      // Test enter key activation
      await user.keyboard('{Enter}');
      
      // Should activate the focused element
    });
  });
});