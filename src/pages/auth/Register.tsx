import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, BookOpen, Chrome, CheckCircle } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Form, FormField, FormInput, FormSubmit } from '../../../components/ui/Form';
import { Badge } from '../../../components/ui/Badge';

interface RegisterFormData {
  name: string;
  email: string;
  nim?: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'lecturer';
}

const Register: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'student' | 'lecturer'>('student');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [pendingApproval, setPendingApproval] = useState(false);

  const handleRegister = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newUser = {
        id: Date.now().toString(),
        name: data.name,
        email: data.email,
        nim: data.nim,
        role: selectedRole,
        status: selectedRole === 'student' ? 'active' : 'pending_approval'
      };
      
      if (selectedRole === 'lecturer') {
        setPendingApproval(true);
      } else {
        // Student gets immediate access
        localStorage.setItem('user', JSON.stringify(newUser));
        setRegistrationSuccess(true);
        setTimeout(() => {
          window.location.href = '/student/dashboard';
        }, 2000);
      }
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setIsGoogleLoading(true);
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockGoogleUser = {
        id: Date.now().toString(),
        email: 'newuser@gmail.com',
        name: 'Google User',
        role: selectedRole,
        status: selectedRole === 'student' ? 'active' : 'pending_approval'
      };
      
      if (selectedRole === 'lecturer') {
        setPendingApproval(true);
      } else {
        localStorage.setItem('user', JSON.stringify(mockGoogleUser));
        setRegistrationSuccess(true);
        setTimeout(() => {
          window.location.href = '/student/dashboard';
        }, 2000);
      }
    } catch (error) {
      console.error('Google registration failed:', error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  if (pendingApproval) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <GraduationCap className="h-8 w-8 text-amber-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Registration Submitted</h1>
            <p className="text-gray-600 mb-6">
              Your lecturer account has been created and is pending approval from an administrator. 
              You&apos;ll receive an email notification once your account is approved.
            </p>
            <Badge variant="warning" className="mb-6">
              Pending Approval
            </Badge>
            <Link to="/auth/login">
              <Button variant="primary" fullWidth>
                Back to Login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (registrationSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to LMS!</h1>
            <p className="text-gray-600 mb-6">
              Your student account has been created successfully. You&apos;ll be redirected to your dashboard shortly.
            </p>
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">Redirecting...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <span className="text-2xl font-bold text-white">LMS</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600">Join our learning management system</p>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              I want to register as:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole('student')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRole === 'student'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <BookOpen className="h-6 w-6 mx-auto mb-2" />
                <div className="font-medium">Student</div>
                <div className="text-xs text-gray-500">Learn from courses</div>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('lecturer')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRole === 'lecturer'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <GraduationCap className="h-6 w-6 mx-auto mb-2" />
                <div className="font-medium">Lecturer</div>
                <div className="text-xs text-gray-500">Create &amp; teach courses</div>
              </button>
            </div>
            {selectedRole === 'lecturer' && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-700">
                  <strong>Note:</strong> Lecturer accounts require admin approval before activation.
                </p>
              </div>
            )}
          </div>

          <Form onSubmit={handleRegister}>
            <div className="space-y-4">
              {/* Name Field */}
              <FormField label="Full Name" required>
                <FormInput
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  leftIcon={<User className="h-5 w-5 text-gray-400" />}
                  validation={[
                    { type: 'required', message: 'Name is required' },
                    { type: 'minLength', value: 2, message: 'Name must be at least 2 characters' }
                  ]}
                />
              </FormField>

              {/* Email Field */}
              <FormField label="Email Address" required>
                <FormInput
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  leftIcon={<Mail className="h-5 w-5 text-gray-400" />}
                  validation={[
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Please enter a valid email' }
                  ]}
                />
              </FormField>

              {/* NIM Field (Optional for students, required for lecturers) */}
              {selectedRole === 'student' && (
                <FormField label="Student ID (NIM)" description="Optional - can be added later">
                  <FormInput
                    name="nim"
                    type="text"
                    placeholder="Enter your student ID"
                    leftIcon={<span className="text-gray-400 text-sm font-mono">ID</span>}
                  />
                </FormField>
              )}

              {selectedRole === 'lecturer' && (
                <FormField label="Employee ID" required>
                  <FormInput
                    name="nim"
                    type="text"
                    placeholder="Enter your employee ID"
                    leftIcon={<span className="text-gray-400 text-sm font-mono">ID</span>}
                    validation={[
                      { type: 'required', message: 'Employee ID is required for lecturers' }
                    ]}
                  />
                </FormField>
              )}

              {/* Password Field */}
              <FormField label="Password" required>
                <FormInput
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  leftIcon={<Lock className="h-5 w-5 text-gray-400" />}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  }
                  validation={[
                    { type: 'required', message: 'Password is required' },
                    { type: 'minLength', value: 8, message: 'Password must be at least 8 characters' }
                  ]}
                />
              </FormField>

              {/* Confirm Password Field */}
              <FormField label="Confirm Password" required>
                <FormInput
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  leftIcon={<Lock className="h-5 w-5 text-gray-400" />}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  }
                  validation={[
                    { type: 'required', message: 'Please confirm your password' },
                    {
                      type: 'custom',
                      validator: (value, formData) => {
                        return value === formData.password || 'Passwords do not match';
                      }
                    }
                  ]}
                />
              </FormField>

              {/* Submit Button */}
              <FormSubmit asChild>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isLoading}
                  className="h-12 mt-6"
                >
                  {isLoading ? 'Creating Account...' : `Create ${selectedRole === 'student' ? 'Student' : 'Lecturer'} Account`}
                </Button>
              </FormSubmit>
            </div>
          </Form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Google Sign Up */}
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleGoogleRegister}
            loading={isGoogleLoading}
            className="h-12 border-gray-300 hover:border-gray-400"
          >
            <Chrome className="h-5 w-5 mr-2" />
            {isGoogleLoading ? 'Connecting...' : `Sign up with Google as ${selectedRole}`}
          </Button>

          {/* Sign In Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/auth/login"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;