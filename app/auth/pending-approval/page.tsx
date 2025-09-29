'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Clock, Mail, CheckCircle, AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';

export default function PendingApprovalPage() {
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  // Mock user data - in real app, this would come from auth context
  const userData = {
    name: 'Dr. John Smith',
    email: 'john.smith@university.edu',
    submittedAt: '2024-01-15T10:30:00Z',
    status: 'pending_approval' // pending_approval, approved, rejected
  };

  const handleCheckStatus = async () => {
    setIsCheckingStatus(true);
    try {
      // TODO: Implement actual status check API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setLastChecked(new Date());
      console.log('Checking approval status for:', userData.email);
    } catch (error) {
      console.error('Failed to check status:', error);
    } finally {
      setIsCheckingStatus(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusInfo = () => {
    switch (userData.status) {
      case 'pending_approval':
        return {
          icon: <Clock className="w-12 h-12 text-amber-500" />,
          title: 'Account Under Review',
          description: 'Your lecturer account application is being reviewed by our administrators.',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-200',
          textColor: 'text-amber-800'
        };
      case 'approved':
        return {
          icon: <CheckCircle className="w-12 h-12 text-green-500" />,
          title: 'Account Approved!',
          description: 'Congratulations! Your lecturer account has been approved.',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          textColor: 'text-green-800'
        };
      case 'rejected':
        return {
          icon: <AlertCircle className="w-12 h-12 text-red-500" />,
          title: 'Application Rejected',
          description: 'Unfortunately, your lecturer account application was not approved.',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          textColor: 'text-red-800'
        };
      default:
        return {
          icon: <Clock className="w-12 h-12 text-gray-500" />,
          title: 'Status Unknown',
          description: 'Unable to determine account status.',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          textColor: 'text-gray-800'
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <Link
            href="/auth/login"
            className="inline-flex items-center text-blue-600 hover:text-blue-500 text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Login
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Account Status</h1>
          <p className="text-gray-600">Welcome, {userData.name}</p>
        </div>

        <Card className="p-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              {statusInfo.icon}
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {statusInfo.title}
            </h2>
            
            <p className="text-gray-600 mb-6">
              {statusInfo.description}
            </p>

            <div className={`${statusInfo.bgColor} ${statusInfo.borderColor} border rounded-lg p-4 mb-6`}>
              <div className={`${statusInfo.textColor} space-y-2`}>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Application Submitted:</span>
                  <span>{formatDate(userData.submittedAt)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Email:</span>
                  <span>{userData.email}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Status:</span>
                  <span className="capitalize">{userData.status.replace('_', ' ')}</span>
                </div>
              </div>
            </div>

            {userData.status === 'pending_approval' && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-md text-sm">
                  <div className="flex items-start">
                    <Mail className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1">What happens next?</p>
                      <ul className="text-left space-y-1">
                        <li>• Our team will review your application within 24-48 hours</li>
                        <li>• You'll receive an email notification once reviewed</li>
                        <li>• If approved, you'll get access to the lecturer dashboard</li>
                        <li>• If additional information is needed, we'll contact you</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    onClick={handleCheckStatus}
                    loading={isCheckingStatus}
                    className="flex-1"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Check Status
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = 'mailto:admin@learningplatform.com?subject=Lecturer Application Inquiry'}
                    className="flex-1"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                </div>

                {lastChecked && (
                  <p className="text-sm text-gray-500">
                    Last checked: {lastChecked.toLocaleTimeString()}
                  </p>
                )}
              </div>
            )}

            {userData.status === 'approved' && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md text-sm">
                  <p className="font-medium mb-1">You're all set!</p>
                  <p>You can now access your lecturer dashboard and start creating courses.</p>
                </div>
                
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => window.location.href = '/lecturer'}
                  className="w-full"
                >
                  Go to Lecturer Dashboard
                </Button>
              </div>
            )}

            {userData.status === 'rejected' && (
              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md text-sm">
                  <p className="font-medium mb-1">Application Not Approved</p>
                  <p>If you believe this is an error or have additional qualifications to share, please contact our support team.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = 'mailto:admin@learningplatform.com?subject=Lecturer Application Appeal'}
                    className="flex-1"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Appeal Decision
                  </Button>
                  
                  <Button
                    variant="primary"
                    onClick={() => window.location.href = '/auth/register'}
                    className="flex-1"
                  >
                    Apply Again
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need help?{' '}
            <a
              href="mailto:support@learningplatform.com"
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Contact Support
            </a>
            {' '}or{' '}
            <Link href="/help" className="text-blue-600 hover:text-blue-500 font-medium">
              Visit Help Center
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}