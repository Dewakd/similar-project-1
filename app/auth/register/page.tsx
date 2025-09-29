'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, BookOpen, Chrome, IdCard } from 'lucide-react';

type UserRole = 'student' | 'lecturer';

export default function RegisterPage() {
  const [step, setStep] = useState<'role' | 'details'>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    nim: '' // Student ID number
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    {
      id: 'student' as UserRole,
      title: 'Student',
      description: 'Join courses, learn at your own pace, and track your progress',
      icon: <GraduationCap className="w-8 h-8" />,
      features: ['Access to courses', 'Progress tracking', 'Interactive learning tools', 'AI-powered quizzes']
    },
    {
      id: 'lecturer' as UserRole,
      title: 'Lecturer',
      description: 'Create and manage courses, track student progress',
      icon: <BookOpen className="w-8 h-8" />,
      features: ['Create courses', 'Manage content', 'Track student progress', 'AI-assisted content creation']
    }
  ];

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setStep('details');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      // TODO: Implement actual registration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const userData = {
        id: crypto.randomUUID(),
        name: formData.name,
        email: formData.email,
        nim: selectedRole === 'student' ? formData.nim : null,
        role: selectedRole,
        status: selectedRole === 'student' ? 'active' : 'pending_approval',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      console.log('User registered:', userData);

      if (selectedRole === 'student') {
        // Students get instant access
        window.location.href = '/student';
      } else {
        // Lecturers need approval
        window.location.href = '/auth/pending-approval';
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setIsLoading(true);
    try {
      // TODO: Implement Google OAuth registration
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Google registration initiated for role:', selectedRole);
    } catch (err) {
      setError('Google registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Our Learning Platform</h1>
            <p className="text-gray-600">Choose your role to get started</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {roles.map((role) => (
              <Card
                key={role.id}
                className="p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-blue-300"
                onClick={() => handleRoleSelect(role.id)}
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
                    {role.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{role.title}</h3>
                  <p className="text-gray-600 mb-4">{role.description}</p>
                  
                  <div className="space-y-2">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="primary" className="w-full mt-6">
                    Continue as {role.title}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-500 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button
            onClick={() => setStep('role')}
            className="text-blue-600 hover:text-blue-500 text-sm mb-4 flex items-center mx-auto"
          >
            ← Back to role selection
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create {selectedRole === 'student' ? 'Student' : 'Lecturer'} Account
          </h1>
          <p className="text-gray-600">
            {selectedRole === 'student' 
              ? 'Get instant access to courses and learning materials'
              : 'Your account will be reviewed by an administrator'
            }
          </p>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              leftIcon={<User className="w-4 h-4" />}
              placeholder="Enter your full name"
              required
            />

            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              leftIcon={<Mail className="w-4 h-4" />}
              placeholder="Enter your email"
              required
            />

            {selectedRole === 'student' && (
              <Input
                label="Student ID (NIM)"
                type="text"
                value={formData.nim}
                onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                leftIcon={<IdCard className="w-4 h-4" />}
                placeholder="Enter your student ID"
                helperText="Optional - helps with course enrollment"
              />
            )}

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              placeholder="Create a password"
              required
            />

            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              placeholder="Confirm your password"
              required
            />

            {selectedRole === 'lecturer' && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-md text-sm">
                <strong>Note:</strong> Lecturer accounts require admin approval. You'll receive an email once your account is reviewed.
              </div>
            )}

            <div className="flex items-start">
              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mt-1" required />
              <span className="ml-2 text-sm text-gray-600">
                I agree to the{' '}
                <Link href="/terms" className="text-blue-600 hover:text-blue-500">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-500">
                  Privacy Policy
                </Link>
              </span>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isLoading}
              className="w-full"
            >
              {selectedRole === 'student' ? 'Create Account & Start Learning' : 'Submit for Review'}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleGoogleRegister}
              loading={isLoading}
              className="w-full mt-4"
            >
              <Chrome className="w-4 h-4 mr-2" />
              Sign up with Google
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}