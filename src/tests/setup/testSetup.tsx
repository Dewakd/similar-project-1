import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';
import { TextEncoder, TextDecoder } from 'util';
import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

// Configure testing library
configure({
  testIdAttribute: 'data-testid',
  asyncUtilTimeout: 5000,
});

// Polyfills for Node.js environment
Object.assign(global, { TextDecoder, TextEncoder });

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock window.ResizeObserver
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserver;

// Mock IntersectionObserver
class IntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = IntersectionObserver;

// Mock HTMLMediaElement methods
Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn().mockImplementation(() => Promise.resolve()),
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'load', {
  writable: true,
  value: jest.fn(),
});

// Mock HTMLCanvasElement methods
HTMLCanvasElement.prototype.getContext = jest.fn();

// Mock URL.createObjectURL
URL.createObjectURL = jest.fn(() => 'mocked-url');
URL.revokeObjectURL = jest.fn();

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
});

// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    status: 200,
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
    blob: () => Promise.resolve(new Blob()),
  })
) as jest.Mock;

// Mock console methods to reduce noise in tests
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is deprecated')
    ) {
      return;
    }
    originalError.call(console, ...args);
  };

  console.warn = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('componentWillReceiveProps') ||
        args[0].includes('componentWillUpdate'))
    ) {
      return;
    }
    originalWarn.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
});

// Global test utilities
export const mockUser = {
  student: {
    id: 'student-1',
    email: 'student@test.com',
    firstName: 'John',
    lastName: 'Doe',
    role: 'student',
    status: 'active',
  },
  lecturer: {
    id: 'lecturer-1',
    email: 'lecturer@test.com',
    firstName: 'Jane',
    lastName: 'Smith',
    role: 'lecturer',
    status: 'approved',
  },
  admin: {
    id: 'admin-1',
    email: 'admin@test.com',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    status: 'active',
  },
};

export const mockCourse = {
  id: 'course-1',
  title: 'Test Course',
  description: 'A test course for testing purposes',
  category: 'Programming',
  difficulty: 'Beginner',
  lecturerId: 'lecturer-1',
  price: 99.99,
  rating: 4.5,
  enrolledStudents: 100,
  duration: '8 weeks',
  status: 'published',
  createdAt: '2024-01-01T00:00:00Z',
};

export const mockLearningUnit = {
  id: 'unit-1',
  courseId: 'course-1',
  title: 'Test Unit',
  type: 'video' as const,
  order: 1,
  duration: 30,
  isRequired: true,
  content: {
    videoUrl: 'https://example.com/video.mp4',
    transcript: 'Test transcript content',
  },
};

export const mockQuiz = {
  id: 'quiz-1',
  unitId: 'unit-1',
  title: 'Test Quiz',
  description: 'A test quiz',
  timeLimit: 30,
  attempts: 3,
  passingScore: 70,
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice' as const,
      question: 'What is 2 + 2?',
      options: ['3', '4', '5', '6'],
      correctAnswer: 1,
      points: 10,
    },
  ],
};

export const mockAssignment = {
  id: 'assignment-1',
  unitId: 'unit-1',
  title: 'Test Assignment',
  description: 'A test assignment',
  instructions: 'Complete the following tasks...',
  dueDate: '2024-12-31T23:59:59Z',
  maxPoints: 100,
  submissionTypes: ['text', 'file'],
  rubric: [
    {
      criteria: 'Quality',
      levels: [
        { name: 'Excellent', points: 25, description: 'Outstanding work' },
        { name: 'Good', points: 20, description: 'Good work' },
        { name: 'Fair', points: 15, description: 'Adequate work' },
        { name: 'Poor', points: 10, description: 'Needs improvement' },
      ],
    },
  ],
};

// Test helper functions
export const createMockEvent = (type: string, properties: any = {}) => {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.assign(event, properties);
  return event;
};

export const createMockFile = (name: string, size: number, type: string) => {
  const file = new File([''], name, { type });
  Object.defineProperty(file, 'size', {
    value: size,
    writable: false,
  });
  return file;
};

export const waitForLoadingToFinish = () => {
  return new Promise(resolve => setTimeout(resolve, 0));
};

// Mock timers helper
export const mockTimers = () => {
  jest.useFakeTimers();
  return {
    advanceTimersByTime: (ms: number) => jest.advanceTimersByTime(ms),
    runAllTimers: () => jest.runAllTimers(),
    restore: () => jest.useRealTimers(),
  };
};

// Mock API responses
export const mockApiResponse = {
  success: (data: any) => ({
    ok: true,
    status: 200,
    json: () => Promise.resolve({ success: true, data }),
  }),
  error: (message: string, status: number = 400) => ({
    ok: false,
    status,
    json: () => Promise.resolve({ success: false, error: message }),
  }),
};

// Custom render function with providers

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialEntries?: string[];
  user?: typeof mockUser.student | typeof mockUser.lecturer | typeof mockUser.admin;
}

export const renderWithProviders = (
  ui: React.ReactElement,
  options: CustomRenderOptions = {}
) => {
  const { initialEntries = ['/'], user, ...renderOptions } = options;

  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
      <BrowserRouter>
        {/* Add other providers here (AuthProvider, ThemeProvider, etc.) */}
        {children}
      </BrowserRouter>
    );
  };

  return {
    user,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
};

// Cleanup function
afterEach(() => {
  jest.clearAllMocks();
  localStorageMock.clear();
  sessionStorageMock.clear();
});

// Global error handler for unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Export everything for easy importing in tests
export * from '@testing-library/react';
export * from '@testing-library/jest-dom';
export { userEvent } from '@testing-library/user-event';

// Type definitions for better TypeScript support
declare global {
  namespace jest {
    interface Matchers<R> {
      toBeInTheDocument(): R;
      toHaveClass(className: string): R;
      toHaveAttribute(attr: string, value?: string): R;
      toHaveValue(value: string | number): R;
      toBeVisible(): R;
      toBeDisabled(): R;
      toHaveFocus(): R;
    }
  }
}

export default {};