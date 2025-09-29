import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle, Send } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Form, FormField, FormInput, FormSubmit } from '../../../components/ui/Form';

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');

  const handleForgotPassword = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSentEmail(data.email);
      setEmailSent(true);
    } catch (error) {
      console.error('Password reset failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    try {
      // Simulate resending email
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Reset email sent again!');
    } catch (error) {
      console.error('Resend failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Check Your Email</h1>
            <p className="text-gray-600">We've sent password reset instructions</p>
          </div>

          {/* Success Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-4">
                <Mail className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Email Sent Successfully</h2>
              <p className="text-gray-600 mb-4">
                We've sent a password reset link to:
              </p>
              <p className="font-medium text-gray-900 bg-gray-50 rounded-lg px-4 py-2 mb-6">
                {sentEmail}
              </p>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-blue-900 mb-2">Next Steps:</h3>
              <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
                <li>Check your email inbox (and spam folder)</li>
                <li>Click the reset link in the email</li>
                <li>Create a new password</li>
                <li>Log in with your new password</li>
              </ol>
            </div>

            {/* Resend and Back Buttons */}
            <div className="space-y-3">
              <Button
                variant="outline"
                fullWidth
                onClick={handleResendEmail}
                loading={isLoading}
                className="h-12"
              >
                <Send className="h-4 w-4 mr-2" />
                {isLoading ? 'Sending...' : 'Resend Email'}
              </Button>
              
              <Link to="/auth/login">
                <Button variant="primary" fullWidth className="h-12">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Button>
              </Link>
            </div>

            {/* Help Text */}
            <div className="text-center mt-6 pt-6 border-t">
              <p className="text-sm text-gray-500">
                Didn't receive the email? Check your spam folder or{' '}
                <button
                  onClick={handleResendEmail}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                  disabled={isLoading}
                >
                  try again
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mb-4">
            <span className="text-2xl font-bold text-white">LMS</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password?</h1>
          <p className="text-gray-600">No worries, we'll send you reset instructions</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <Form onSubmit={handleForgotPassword}>
            <div className="space-y-6">
              {/* Email Field */}
              <FormField 
                label="Email Address" 
                description="Enter the email address associated with your account"
                required
              >
                <FormInput
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  leftIcon={<Mail className="h-5 w-5 text-gray-400" />}
                  validation={[
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Please enter a valid email address' }
                  ]}
                  className="h-12"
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
                  className="h-12"
                >
                  {isLoading ? 'Sending Reset Link...' : 'Send Reset Link'}
                </Button>
              </FormSubmit>
            </div>
          </Form>

          {/* Back to Login */}
          <div className="text-center mt-6 pt-6 border-t">
            <Link
              to="/auth/login"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 font-medium"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Link>
          </div>
        </div>

        {/* Additional Help */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Remember your password?{' '}
            <Link
              to="/auth/login"
              className="text-purple-600 hover:text-purple-700 font-medium"
            >
              Sign in here
            </Link>
          </p>
        </div>

        {/* Security Note */}
        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <h3 className="font-medium text-gray-900 mb-2">Security Note</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Reset links expire after 24 hours</li>
            <li>• You can only use each reset link once</li>
            <li>• If you don't receive an email, check your spam folder</li>
            <li>• Contact support if you continue having issues</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;