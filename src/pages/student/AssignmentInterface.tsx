import React, { useState, useRef } from 'react';
import { ArrowLeft, Upload, FileText, Download, Clock, Calendar, CheckCircle, AlertCircle, Eye, MessageSquare, Star, Send } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Container } from '../../../components/ui/Layout';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';

interface Assignment {
  id: string;
  title: string;
  description: string;
  instructions: string;
  dueDate: string;
  maxPoints: number;
  submissionType: 'file' | 'text' | 'both';
  allowedFileTypes: string[];
  maxFileSize: number; // in MB
  attempts: number;
  maxAttempts: number;
  status: 'not_started' | 'in_progress' | 'submitted' | 'graded' | 'overdue';
  courseId: string;
  courseName: string;
  instructorName: string;
  rubric?: RubricCriteria[];
  resources?: AssignmentResource[];
}

interface RubricCriteria {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
  levels: RubricLevel[];
}

interface RubricLevel {
  id: string;
  name: string;
  description: string;
  points: number;
}

interface AssignmentResource {
  id: string;
  name: string;
  type: 'pdf' | 'link' | 'video' | 'document';
  url: string;
  size?: string;
}

interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  textContent?: string;
  files: SubmissionFile[];
  status: 'submitted' | 'graded' | 'returned';
  grade?: number;
  feedback?: string;
  rubricScores?: Record<string, number>;
}

interface SubmissionFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

const mockAssignment: Assignment = {
  id: '1',
  title: 'React Component Architecture Analysis',
  description: 'Analyze and document the component architecture of a React application, focusing on component composition, state management, and performance optimization strategies.',
  instructions: `## Assignment Instructions

### Objective
Analyze a React application's component architecture and provide recommendations for improvement.

### Requirements
1. **Component Analysis** (25 points)
   - Identify all components and their relationships
   - Document component hierarchy
   - Analyze prop drilling and state management

2. **Performance Review** (25 points)
   - Identify performance bottlenecks
   - Suggest optimization strategies
   - Document re-rendering patterns

3. **Best Practices** (25 points)
   - Evaluate adherence to React best practices
   - Suggest improvements for code organization
   - Review accessibility considerations

4. **Documentation** (25 points)
   - Create clear, comprehensive documentation
   - Include diagrams and code examples
   - Provide actionable recommendations

### Deliverables
- Written analysis report (PDF or Word document)
- Component diagram (any format)
- Code examples demonstrating improvements

### Submission Guidelines
- Maximum file size: 10MB per file
- Accepted formats: PDF, DOCX, PNG, JPG
- Include your name and student ID in all documents`,
  dueDate: '2024-02-20T23:59:00Z',
  maxPoints: 100,
  submissionType: 'both',
  allowedFileTypes: ['pdf', 'docx', 'png', 'jpg', 'jpeg'],
  maxFileSize: 10,
  attempts: 0,
  maxAttempts: 3,
  status: 'not_started',
  courseId: '1',
  courseName: 'Advanced React Development',
  instructorName: 'Dr. Sarah Johnson',
  rubric: [
    {
      id: '1',
      name: 'Component Analysis',
      description: 'Quality of component identification and relationship analysis',
      maxPoints: 25,
      levels: [
        { id: '1', name: 'Excellent', description: 'Comprehensive analysis with clear insights', points: 25 },
        { id: '2', name: 'Good', description: 'Solid analysis with minor gaps', points: 20 },
        { id: '3', name: 'Satisfactory', description: 'Basic analysis meeting requirements', points: 15 },
        { id: '4', name: 'Needs Improvement', description: 'Incomplete or unclear analysis', points: 10 }
      ]
    },
    {
      id: '2',
      name: 'Performance Review',
      description: 'Identification of performance issues and optimization strategies',
      maxPoints: 25,
      levels: [
        { id: '1', name: 'Excellent', description: 'Thorough performance analysis with actionable recommendations', points: 25 },
        { id: '2', name: 'Good', description: 'Good performance insights with some recommendations', points: 20 },
        { id: '3', name: 'Satisfactory', description: 'Basic performance review', points: 15 },
        { id: '4', name: 'Needs Improvement', description: 'Limited performance analysis', points: 10 }
      ]
    }
  ],
  resources: [
    {
      id: '1',
      name: 'React Performance Guide',
      type: 'pdf',
      url: '/resources/react-performance-guide.pdf',
      size: '2.3 MB'
    },
    {
      id: '2',
      name: 'Component Architecture Patterns',
      type: 'link',
      url: 'https://reactpatterns.com'
    },
    {
      id: '3',
      name: 'Sample Application Code',
      type: 'link',
      url: 'https://github.com/example/react-sample'
    }
  ]
};

const mockSubmission: Submission | null = null; // No previous submission

const AssignmentInterface: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'submit' | 'rubric' | 'resources'>('overview');
  const [textSubmission, setTextSubmission] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmissionConfirm, setShowSubmissionConfirm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const timeUntilDue = () => {
    const now = new Date();
    const due = new Date(mockAssignment.dueDate);
    const diff = due.getTime() - now.getTime();
    
    if (diff < 0) return 'Overdue';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} remaining`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} remaining`;
    return 'Due soon';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'not_started': return 'text-gray-600 bg-gray-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'submitted': return 'text-green-600 bg-green-100';
      case 'graded': return 'text-purple-600 bg-purple-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return <CheckCircle className="h-4 w-4" />;
      case 'overdue': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const validFiles = files.filter(file => {
      const extension = file.name.split('.').pop()?.toLowerCase();
      const isValidType = mockAssignment.allowedFileTypes.includes(extension || '');
      const isValidSize = file.size <= mockAssignment.maxFileSize * 1024 * 1024;
      return isValidType && isValidSize;
    });
    
    setUploadedFiles(prev => [...prev, ...validFiles]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSubmissionConfirm(true);
    
    // Reset form
    setTextSubmission('');
    setUploadedFiles([]);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Assignment Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{mockAssignment.title}</h2>
            <p className="text-gray-600 mb-4">{mockAssignment.description}</p>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Due: {new Date(mockAssignment.dueDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4" />
                <span>{mockAssignment.maxPoints} points</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageSquare className="h-4 w-4" />
                <span>{mockAssignment.attempts}/{mockAssignment.maxAttempts} attempts</span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <Badge className={getStatusColor(mockAssignment.status)} size="sm">
              {getStatusIcon(mockAssignment.status)}
              <span className="ml-1 capitalize">{mockAssignment.status.replace('_', ' ')}</span>
            </Badge>
            <div className="text-sm text-gray-600 mt-2">{timeUntilDue()}</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{mockAssignment.courseName}</span> • {mockAssignment.instructorName}
          </div>
          
          <Button onClick={() => setActiveTab('submit')}>
            Start Assignment
          </Button>
        </div>
      </div>
      
      {/* Instructions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Instructions</h3>
        <div className="prose prose-sm max-w-none">
          <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
            {mockAssignment.instructions}
          </pre>
        </div>
      </div>
    </div>
  );

  const renderSubmit = () => (
    <div className="space-y-6">
      {showSubmissionConfirm ? (
        <div className="bg-white rounded-lg shadow-sm border p-6 text-center">
          <div className="text-green-600 mb-4">
            <CheckCircle className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Assignment Submitted Successfully!</h3>
          <p className="text-gray-600 mb-4">
            Your submission has been received and will be reviewed by your instructor.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Button variant="outline" onClick={() => setShowSubmissionConfirm(false)}>
              Submit Another Attempt
            </Button>
            <Button onClick={() => setActiveTab('overview')}>
              Back to Overview
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Submission Form */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Submit Assignment</h3>
            
            {/* Text Submission */}
            {(mockAssignment.submissionType === 'text' || mockAssignment.submissionType === 'both') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Text Submission
                </label>
                <Textarea
                  value={textSubmission}
                  onChange={(e) => setTextSubmission(e.target.value)}
                  placeholder="Enter your submission text here..."
                  rows={8}
                  className="w-full"
                />
              </div>
            )}
            
            {/* File Upload */}
            {(mockAssignment.submissionType === 'file' || mockAssignment.submissionType === 'both') && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  File Upload
                </label>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">
                    Drag and drop files here, or{' '}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      browse
                    </button>
                  </p>
                  <p className="text-xs text-gray-500">
                    Accepted formats: {mockAssignment.allowedFileTypes.join(', ').toUpperCase()}
                  </p>
                  <p className="text-xs text-gray-500">
                    Maximum file size: {mockAssignment.maxFileSize}MB
                  </p>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={mockAssignment.allowedFileTypes.map(type => `.${type}`).join(',')}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
                
                {/* Uploaded Files */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">Uploaded Files</h4>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-gray-400" />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{file.name}</div>
                            <div className="text-xs text-gray-500">{formatFileSize(file.size)}</div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {/* Submit Button */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="text-sm text-gray-600">
                Attempt {mockAssignment.attempts + 1} of {mockAssignment.maxAttempts}
              </div>
              
              <div className="flex items-center space-x-3">
                <Button variant="outline" onClick={() => setActiveTab('overview')}>
                  Save Draft
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting || (!textSubmission.trim() && uploadedFiles.length === 0)}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Assignment
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderRubric = () => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Grading Rubric</h3>
      
      <div className="space-y-6">
        {mockAssignment.rubric?.map((criteria) => (
          <div key={criteria.id} className="border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">{criteria.name}</h4>
              <Badge variant="secondary">{criteria.maxPoints} points</Badge>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">{criteria.description}</p>
            
            <div className="grid gap-3">
              {criteria.levels.map((level) => (
                <div key={level.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-sm text-gray-900">{level.name}</div>
                    <div className="text-xs text-gray-600">{level.description}</div>
                  </div>
                  <div className="text-sm font-medium text-gray-900">{level.points} pts</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Assignment Resources</h3>
      
      <div className="space-y-3">
        {mockAssignment.resources?.map((resource) => (
          <div key={resource.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                {resource.type === 'pdf' && <FileText className="h-5 w-5 text-blue-600" />}
                {resource.type === 'link' && <Eye className="h-5 w-5 text-blue-600" />}
                {resource.type === 'video' && <Eye className="h-5 w-5 text-blue-600" />}
                {resource.type === 'document' && <FileText className="h-5 w-5 text-blue-600" />}
              </div>
              
              <div>
                <div className="font-medium text-gray-900">{resource.name}</div>
                {resource.size && (
                  <div className="text-sm text-gray-500">{resource.size}</div>
                )}
              </div>
            </div>
            
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              {resource.type === 'link' ? 'Open' : 'Download'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Layout variant="fullscreen">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Course
              </Button>
              
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{mockAssignment.title}</h1>
                <p className="text-sm text-gray-600">{mockAssignment.courseName}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{timeUntilDue()}</span>
              </div>
              
              <Badge className={getStatusColor(mockAssignment.status)} size="sm">
                {getStatusIcon(mockAssignment.status)}
                <span className="ml-1 capitalize">{mockAssignment.status.replace('_', ' ')}</span>
              </Badge>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="bg-white border-b px-6">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'submit', label: 'Submit' },
              { id: 'rubric', label: 'Rubric' },
              { id: 'resources', label: 'Resources' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          <Container maxWidth="4xl">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'submit' && renderSubmit()}
            {activeTab === 'rubric' && renderRubric()}
            {activeTab === 'resources' && renderResources()}
          </Container>
        </div>
      </div>
    </Layout>
  );
};

export default AssignmentInterface;