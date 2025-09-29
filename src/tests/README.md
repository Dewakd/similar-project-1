# LMS Testing Suite

This directory contains a comprehensive testing suite for the Learning Management System (LMS) application. The test suite includes unit tests, integration tests, and end-to-end tests to ensure the reliability and quality of the application.

## 📁 Directory Structure

```
src/tests/
├── components/           # Unit tests for individual components
│   ├── Button.test.tsx
│   └── NotificationCenter.test.tsx
├── integration/          # Integration tests for component interactions
│   ├── StudentDashboard.test.tsx
│   └── LecturerDashboard.test.tsx
├── e2e/                 # End-to-end tests for complete user journeys
│   └── UserJourney.test.tsx
├── setup/               # Test configuration and setup files
│   ├── testSetup.ts     # Jest configuration and global mocks
│   └── polyfills.ts     # Browser API polyfills for Node.js
├── runTests.ts          # Test runner script with advanced options
└── README.md           # This documentation file
```

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- All project dependencies installed

### Installation

```bash
# Install dependencies
npm install

# Or with yarn
yarn install
```

## 🧪 Running Tests

### Quick Start

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode (for development)
npm run test:watch
```

### Test Types

#### Unit Tests
Test individual components in isolation:

```bash
npm run test:unit
```

Unit tests cover:
- Component rendering
- Props handling
- Event handling
- State management
- Accessibility features

#### Integration Tests
Test component interactions and data flow:

```bash
npm run test:integration
```

Integration tests cover:
- Dashboard functionality
- Component communication
- State synchronization
- API integration
- User workflows

#### End-to-End Tests
Test complete user journeys:

```bash
npm run test:e2e
```

E2E tests cover:
- User registration and login
- Course enrollment and completion
- Lecturer course creation
- Student-lecturer interactions
- Error handling scenarios

### Advanced Test Options

```bash
# Run tests in CI mode
npm run test:ci

# Update snapshots
npm run test:update

# Run specific test file
npm test -- --testNamePattern="Button"

# Run tests with verbose output
npm test -- --verbose

# Run tests and stop on first failure
npm test -- --bail
```

## 📊 Coverage Reports

After running tests with coverage, reports are generated in the `coverage/` directory:

- **HTML Report**: `coverage/lcov-report/index.html`
- **JSON Report**: `coverage/coverage-final.json`
- **LCOV Report**: `coverage/lcov.info`

### Coverage Thresholds

The project maintains high coverage standards:
- **Branches**: 80%
- **Functions**: 85%
- **Lines**: 85%
- **Statements**: 85%

## 🛠️ Test Configuration

### Jest Configuration

The main Jest configuration is in `jest.config.js` at the project root. Key features:

- **Environment**: jsdom for browser simulation
- **Setup Files**: Automatic test environment setup
- **Module Mapping**: Path aliases for clean imports
- **Transform**: TypeScript and JSX support
- **Coverage**: Comprehensive coverage collection

### Test Setup

The `src/tests/setup/testSetup.ts` file provides:

- Global test utilities
- Mock implementations
- Custom render functions
- Helper functions
- Environment polyfills

## 📝 Writing Tests

### Test Structure

Follow this structure for consistent tests:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { ComponentName } from '../path/to/component';

describe('ComponentName', () => {
  // Unit Tests
  describe('Rendering', () => {
    it('should render with default props', () => {
      // Test implementation
    });
  });

  describe('Interactions', () => {
    it('should handle click events', () => {
      // Test implementation
    });
  });

  // Integration Tests
  describe('Integration', () => {
    it('should work with other components', () => {
      // Test implementation
    });
  });

  // Accessibility Tests
  describe('Accessibility', () => {
    it('should be accessible to screen readers', () => {
      // Test implementation
    });
  });
});
```

### Best Practices

1. **Test Behavior, Not Implementation**
   - Focus on what the component does, not how it does it
   - Test user interactions and expected outcomes

2. **Use Descriptive Test Names**
   ```typescript
   // Good
   it('should display error message when form submission fails')
   
   // Bad
   it('should work')
   ```

3. **Arrange, Act, Assert Pattern**
   ```typescript
   it('should update counter when button is clicked', () => {
     // Arrange
     render(<Counter initialValue={0} />);
     
     // Act
     fireEvent.click(screen.getByRole('button', { name: /increment/i }));
     
     // Assert
     expect(screen.getByText('1')).toBeInTheDocument();
   });
   ```

4. **Mock External Dependencies**
   ```typescript
   jest.mock('../api/userService', () => ({
     getUserData: jest.fn().mockResolvedValue(mockUser),
   }));
   ```

5. **Test Accessibility**
   ```typescript
   it('should be accessible', () => {
     render(<Component />);
     expect(screen.getByRole('button')).toHaveAttribute('aria-label');
   });
   ```

## 🔧 Debugging Tests

### Common Issues

1. **Tests Timing Out**
   - Increase timeout in Jest configuration
   - Use `waitFor` for async operations
   - Check for infinite loops or unresolved promises

2. **Mock Issues**
   - Ensure mocks are properly reset between tests
   - Use `jest.clearAllMocks()` in `beforeEach`
   - Verify mock implementations match expected interfaces

3. **DOM Cleanup**
   - Tests should clean up after themselves
   - Use `cleanup()` from testing library
   - Avoid test pollution between test cases

### Debug Commands

```bash
# Run tests with debug output
npm test -- --verbose --no-cache

# Run single test file
npm test -- Button.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="should render"
```

## 📈 Performance Testing

The test suite includes performance benchmarks:

- **Render Performance**: Measures component render time
- **Memory Usage**: Tracks memory consumption
- **Large Dataset Handling**: Tests with substantial data

## 🔄 Continuous Integration

For CI/CD pipelines, use:

```bash
npm run test:ci
```

This command:
- Runs all tests without watch mode
- Generates coverage reports
- Exits with appropriate status codes
- Handles CI-specific configurations

## 🤝 Contributing

When adding new features:

1. **Write Tests First** (TDD approach)
2. **Maintain Coverage** above threshold
3. **Update Documentation** as needed
4. **Follow Naming Conventions**
5. **Add Integration Tests** for new workflows

### Test Checklist

- [ ] Unit tests for new components
- [ ] Integration tests for new features
- [ ] E2E tests for new user journeys
- [ ] Accessibility tests included
- [ ] Performance tests for complex components
- [ ] Error handling scenarios covered
- [ ] Mock data updated as needed

## 📚 Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Accessibility Testing](https://web.dev/accessibility-testing/)

## 🆘 Support

If you encounter issues with the test suite:

1. Check this documentation
2. Review existing test examples
3. Consult the Jest and Testing Library documentation
4. Ask for help from the development team

---

**Happy Testing! 🎉**