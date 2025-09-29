import React from 'react';
import Link from 'next/link';
import { Clock, Mail, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';

interface PendingApprovalProps {
  userEmail?: string;
  submissionDate?: string;
}

const PendingApproval: React.FC<PendingApprovalProps> = ({ 
  userEmail = 'lecturer@example.com',
  submissionDate = new Date().toLocaleDateString()
}) => {
  const handleResendNotification = () => {
    // Simulate resending notification
    alert('Notification sent to administrators');
  };

  const handleContactSupport = () => {
    // Simulate opening support contact
    window.open('mailto:support@lms.edu?subject=Lecturer Account Approval Status');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
            <Clock className="h-8 w-8 text-amber-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Account Pending Approval</h1>
          <p className="text-gray-600">Your lecturer account is being reviewed by our administrators</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <Badge variant="warning" size="lg" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              Pending Review
            </Badge>
          </div>

          {/* Account Details */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Email Address:</span>
                <span className="font-medium text-gray-900">{userEmail}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Account Type:</span>
                <span className="font-medium text-gray-900">Lecturer</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Submission Date:</span>
                <span className="font-medium text-gray-900">{submissionDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Status:</span>
                <Badge variant="warning">Under Review</Badge>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What happens next?</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">1</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Administrator Review</p>
                  <p className="text-sm text-gray-600">Our team will verify your credentials and teaching qualifications.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">2</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Email Notification</p>
                  <p className="text-sm text-gray-600">You'll receive an email once your account is approved or if additional information is needed.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                  <span className="text-xs font-semibold text-blue-600">3</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Account Activation</p>
                  <p className="text-sm text-gray-600">Once approved, you can log in and start creating courses.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Expected Timeline */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <AlertCircle className="h-5 w-5 text-blue-600 mr-2" />
              <h4 className="font-medium text-blue-900">Expected Timeline</h4>
            </div>
            <p className="text-sm text-blue-700">
              Account reviews typically take 1-3 business days. You'll be notified via email once the review is complete.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Button
              variant="outline"
              onClick={handleResendNotification}
              className="flex items-center justify-center"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Resend Notification
            </Button>
            <Button
              variant="outline"
              onClick={handleContactSupport}
              className="flex items-center justify-center"
            >
              <Mail className="h-4 w-4 mr-2" />
              Contact Support
            </Button>
          </div>

          {/* FAQ Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-1">How long does the approval process take?</h4>
                <p className="text-sm text-gray-600">
                  Most applications are reviewed within 1-3 business days. Complex cases may take up to 5 business days.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">What documents do I need to provide?</h4>
                <p className="text-sm text-gray-600">
                  No additional documents are required at this time. If needed, our team will contact you directly.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Can I update my application?</h4>
                <p className="text-sm text-gray-600">
                  If you need to update any information, please contact our support team using the button above.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">What if my application is rejected?</h4>
                <p className="text-sm text-gray-600">
                  You'll receive detailed feedback and can reapply after addressing any concerns mentioned in the rejection email.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Login */}
          <div className="text-center mt-8 pt-6 border-t">
            <p className="text-gray-600 mb-4">
              Want to check if your account has been approved?
            </p>
            <Link to="/auth/login">
              <Button variant="primary">
                Try Logging In
              </Button>
            </Link>
          </div>
        </div>

        {/* Additional Help */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500">
            Need immediate assistance? Email us at{' '}
            <a href="mailto:support@lms.edu" className="text-blue-600 hover:text-blue-700">
              support@lms.edu
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PendingApproval;