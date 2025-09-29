#!/usr/bin/env node

/**
 * Test Runner Script
 * Executes different types of tests with proper configuration
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';
import path from 'path';

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

// Test configuration
interface TestConfig {
  name: string;
  description: string;
  command: string;
  pattern?: string;
  coverage?: boolean;
  watch?: boolean;
}

const testConfigs: Record<string, TestConfig> = {
  unit: {
    name: 'Unit Tests',
    description: 'Run unit tests for individual components',
    command: 'jest --config jest.config.js --testPathPattern="src/tests/components"',
    pattern: 'src/tests/components/**/*.test.{ts,tsx}',
    coverage: true,
  },
  integration: {
    name: 'Integration Tests',
    description: 'Run integration tests for component interactions',
    command: 'jest --config jest.config.js --testPathPattern="src/tests/integration"',
    pattern: 'src/tests/integration/**/*.test.{ts,tsx}',
    coverage: true,
  },
  e2e: {
    name: 'End-to-End Tests',
    description: 'Run end-to-end tests for complete user journeys',
    command: 'jest --config jest.config.js --testPathPattern="src/tests/e2e"',
    pattern: 'src/tests/e2e/**/*.test.{ts,tsx}',
    coverage: false,
  },
  all: {
    name: 'All Tests',
    description: 'Run all tests with coverage report',
    command: 'jest --config jest.config.js --coverage',
    coverage: true,
  },
  watch: {
    name: 'Watch Mode',
    description: 'Run tests in watch mode for development',
    command: 'jest --config jest.config.js --watch',
    watch: true,
  },
  ci: {
    name: 'CI Tests',
    description: 'Run tests in CI mode with coverage and no watch',
    command: 'jest --config jest.config.js --coverage --ci --watchAll=false --passWithNoTests',
    coverage: true,
  },
};

// Utility functions
function log(message: string, color: keyof typeof colors = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logHeader(title: string) {
  const border = '='.repeat(60);
  log(border, 'cyan');
  log(`  ${title}`, 'bright');
  log(border, 'cyan');
}

function logSection(title: string) {
  log(`\n${'-'.repeat(40)}`, 'yellow');
  log(`  ${title}`, 'yellow');
  log(`${'-'.repeat(40)}`, 'yellow');
}

function checkPrerequisites(): boolean {
  const requiredFiles = [
    'jest.config.js',
    'src/tests/setup/testSetup.ts',
    'src/tests/setup/polyfills.ts',
    'package.json',
  ];

  const missingFiles = requiredFiles.filter(file => !existsSync(file));
  
  if (missingFiles.length > 0) {
    log('❌ Missing required files:', 'red');
    missingFiles.forEach(file => log(`   - ${file}`, 'red'));
    return false;
  }

  return true;
}

function runCommand(command: string, description: string): boolean {
  try {
    log(`\n🚀 ${description}`, 'blue');
    log(`Command: ${command}`, 'cyan');
    
    const startTime = Date.now();
    execSync(command, { 
      stdio: 'inherit',
      cwd: process.cwd(),
      env: {
        ...process.env,
        NODE_ENV: 'test',
        CI: process.env.CI || 'false',
      }
    });
    
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`\n✅ ${description} completed successfully in ${duration}s`, 'green');
    return true;
  } catch (error) {
    log(`\n❌ ${description} failed`, 'red');
    if (error instanceof Error) {
      log(`Error: ${error.message}`, 'red');
    }
    return false;
  }
}

function showUsage() {
  logHeader('LMS Test Runner');
  
  log('\nUsage: npm run test [type] [options]', 'bright');
  log('       yarn test [type] [options]', 'bright');
  log('       node src/tests/runTests.ts [type] [options]', 'bright');
  
  logSection('Available Test Types');
  Object.entries(testConfigs).forEach(([key, config]) => {
    log(`  ${key.padEnd(12)} - ${config.description}`, 'cyan');
  });
  
  logSection('Options');
  log('  --help, -h     Show this help message', 'cyan');
  log('  --verbose, -v  Show verbose output', 'cyan');
  log('  --silent, -s   Suppress output', 'cyan');
  log('  --bail, -b     Stop on first test failure', 'cyan');
  log('  --update, -u   Update snapshots', 'cyan');
  
  logSection('Examples');
  log('  npm run test unit              # Run unit tests', 'green');
  log('  npm run test integration       # Run integration tests', 'green');
  log('  npm run test e2e               # Run end-to-end tests', 'green');
  log('  npm run test all               # Run all tests with coverage', 'green');
  log('  npm run test watch             # Run tests in watch mode', 'green');
  log('  npm run test ci                # Run tests in CI mode', 'green');
  log('  npm run test unit --verbose    # Run unit tests with verbose output', 'green');
  log('  npm run test all --bail        # Run all tests, stop on first failure', 'green');
}

function parseArguments(): { testType: string; options: string[] } {
  const args = process.argv.slice(2);
  
  if (args.includes('--help') || args.includes('-h')) {
    showUsage();
    process.exit(0);
  }
  
  const testType = args.find(arg => !arg.startsWith('-')) || 'all';
  const options = args.filter(arg => arg.startsWith('-'));
  
  return { testType, options };
}

function buildCommand(config: TestConfig, options: string[]): string {
  let command = config.command;
  
  // Add options
  if (options.includes('--verbose') || options.includes('-v')) {
    command += ' --verbose';
  }
  
  if (options.includes('--silent') || options.includes('-s')) {
    command += ' --silent';
  }
  
  if (options.includes('--bail') || options.includes('-b')) {
    command += ' --bail';
  }
  
  if (options.includes('--update') || options.includes('-u')) {
    command += ' --updateSnapshot';
  }
  
  return command;
}

function generateTestReport() {
  logSection('Test Report Summary');
  
  const reportFiles = [
    'coverage/lcov-report/index.html',
    'coverage/coverage-final.json',
    'test-results.xml',
  ];
  
  reportFiles.forEach(file => {
    if (existsSync(file)) {
      log(`✅ ${file}`, 'green');
    } else {
      log(`❌ ${file} (not generated)`, 'yellow');
    }
  });
  
  if (existsSync('coverage/lcov-report/index.html')) {
    const fullPath = path.resolve('coverage/lcov-report/index.html');
    log(`\n📊 Coverage report: file://${fullPath}`, 'cyan');
  }
}

function main() {
  try {
    logHeader('LMS Test Runner - Starting Tests');
    
    // Check prerequisites
    if (!checkPrerequisites()) {
      log('\n❌ Prerequisites check failed. Please ensure all required files exist.', 'red');
      process.exit(1);
    }
    
    // Parse arguments
    const { testType, options } = parseArguments();
    
    // Validate test type
    if (!testConfigs[testType]) {
      log(`\n❌ Unknown test type: ${testType}`, 'red');
      log('Available types: ' + Object.keys(testConfigs).join(', '), 'yellow');
      showUsage();
      process.exit(1);
    }
    
    const config = testConfigs[testType];
    
    logSection(`Running ${config.name}`);
    log(`Description: ${config.description}`, 'cyan');
    
    if (config.pattern) {
      log(`Pattern: ${config.pattern}`, 'cyan');
    }
    
    // Build and run command
    const command = buildCommand(config, options);
    const success = runCommand(command, config.name);
    
    if (success) {
      if (config.coverage && !config.watch) {
        generateTestReport();
      }
      
      logHeader('Tests Completed Successfully! 🎉');
      process.exit(0);
    } else {
      logHeader('Tests Failed! ❌');
      process.exit(1);
    }
    
  } catch (error) {
    log('\n❌ Unexpected error occurred:', 'red');
    if (error instanceof Error) {
      log(error.message, 'red');
      if (error.stack) {
        log('\nStack trace:', 'yellow');
        log(error.stack, 'yellow');
      }
    }
    process.exit(1);
  }
}

// Handle process signals
process.on('SIGINT', () => {
  log('\n\n⚠️  Test execution interrupted by user', 'yellow');
  process.exit(130);
});

process.on('SIGTERM', () => {
  log('\n\n⚠️  Test execution terminated', 'yellow');
  process.exit(143);
});

// Run main function
if (require.main === module) {
  main();
}

export { testConfigs, runCommand, checkPrerequisites };