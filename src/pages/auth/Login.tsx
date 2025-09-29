import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, Chrome } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Form, FormField, FormInput, FormSubmit, useFormContext } from '../../../components/ui/Form';
import { Loading } from '../../../components/ui/Loading';

interface LoginFormData {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock authentication logic
      const mockUser = {
        id: '1',
        email: data.email,
        name: 'John Doe',
        role: data.email.includes('admin') ? 'admin' : data.email.includes('lecturer') ? 'lecturer' : 'student',
        status: 'active'
      };
      
      // Store user data (in real app, this would be handled by auth context)
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      // Redirect based on role
      if (mockUser.role === 'admin') {
        window.location.href = '/admin/dashboard';
      } else if (mockUser.role === 'lecturer') {
        window.location.href = '/lecturer/dashboard';
      } else {
        window.location.href = '/student/dashboard';
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockGoogleUser = {
        id: '2',
        email: 'user@gmail.com',
        name: 'Google User',
        role: 'student',
        status: 'active'
      };
      
      localStorage.setItem('user', JSON.stringify(mockGoogleUser));
      window.location.href = '/student/dashboard';
    } catch (error) {
      console.error('Google login failed:', error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <span className="text-2xl font-bold text-white">LMS</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to your account to continue learning</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <Form onSubmit={handleLogin}>
            <div className="space-y-6">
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

              {/* Password Field */}
              <FormField label="Password" required>
                <FormInput
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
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
                    { type: 'minLength', value: 6, message: 'Password must be at least 6 characters' }
                  ]}
                />
              </FormField>

              {/* Forgot Password Link */}
              <div className="text-right">
                <Link
                  to="/auth/forgot-password"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot your password?
                </Link>
              </div>

              {/* Submit Button */}
              <FormSubmit asChild>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isLoading}
                  className="h-12"
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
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

          {/* Google Sign In */}
          <Button
            variant="outline"
            size="lg"
            fullWidth
            onClick={handleGoogleLogin}
            loading={isGoogleLoading}
            className="h-12 border-gray-300 hover:border-gray-400"
          >
            <Chrome className="h-5 w-5 mr-2" />
            {isGoogleLoading ? 'Connecting...' : 'Sign in with Google'}
          </Button>

          {/* Sign Up Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don&apos;t have an account?{' '}
              <Link
                to="/auth/register"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Accounts */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Demo Accounts:</h3>
          <div className="text-xs text-gray-600 space-y-1">
            <div>Admin: admin@lms.com / password123</div>
            <div>Lecturer: lecturer@lms.com / password123</div>
            <div>Student: student@lms.com / password123</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;