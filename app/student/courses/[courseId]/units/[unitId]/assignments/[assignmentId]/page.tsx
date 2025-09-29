'use client';

import { useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  ArrowLeft, 
  Upload, 
  Download, 
  FileText, 
  Image, 
  Video, 
  File, 
  Clock, 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  Eye, 
  Edit, 
  Trash2, 
  Plus, 
  Send, 
  Save, 
  RefreshCw, 
  MessageSquare, 
  User, 
  Star, 
  Award, 
  Target, 
  TrendingUp, 
  BarChart3, 
  Info, 
  HelpCircle, 
  ExternalLink, 
  Paperclip, 
  X, 
  Check, 
  AlertTriangle, 
  BookOpen, 
  Layers, 
  Users, 
  Timer, 
  Flag, 
  Heart, 
  Share2, 
  Settings, 
  Filter, 
  Search, 
  Grid, 
  List, 
  Calendar as CalendarIcon, 
  Home, 
  ChevronDown, 
  ChevronUp, 
  MoreHorizontal
} from 'lucide-react';

// Mock assignment data based on ASSIGNMENTS table
const assignmentData = {
  id: 1,
  unitId: 4,
  title: 'Linear Regression Analysis Project',
  description: 'Apply linear regression techniques to analyze a real-world dataset and present your findings in a comprehensive report.',
  instructions: `
## Project Overview
In this assignment, you will work with a housing price dataset to build and evaluate linear regression models.

## Requirements
1. **Data Analysis** (25 points)
   - Load and explore the provided dataset
   - Identify and handle missing values
   - Perform exploratory data analysis with visualizations

2. **Model Building** (35 points)
   - Build a simple linear regression model
   - Build a multiple linear regression model
   - Compare model performance using appropriate metrics

3. **Model Evaluation** (25 points)
   - Calculate R², RMSE, and MAE for both models
   - Analyze residuals and check model assumptions
   - Discuss overfitting and potential improvements

4. **Report** (15 points)
   - Write a clear, well-structured report (3-5 pages)
   - Include visualizations and interpretation
   - Provide conclusions and recommendations

## Deliverables
- Jupyter notebook with complete analysis
- PDF report with findings and conclusions
- Dataset (if you choose your own)

## Grading Rubric
- **Excellent (90-100%)**: Comprehensive analysis, clear insights, professional presentation
- **Good (80-89%)**: Solid analysis with minor gaps, good presentation
- **Satisfactory (70-79%)**: Basic requirements met, adequate presentation
- **Needs Improvement (<70%)**: Missing requirements or poor execution
  `,
  dueDate: '2024-02-15T23:59:00',
  maxPoints: 100,
  submissionType: 'file', // file, text, url
  allowedFileTypes: ['.pdf', '.docx', '.ipynb', '.py', '.zip'],
  maxFileSize: 50, // MB
  maxSubmissions: 3,
  lateSubmissionPenalty: 10, // percentage per day
  groupAssignment: false,
  rubric: [
    {
      criteria: 'Data Analysis',
      points: 25,
      description: 'Quality of data exploration and preprocessing'
    },
    {
      criteria: 'Model Building',
      points: 35,
      description: 'Implementation and comparison of regression models'
    },
    {
      criteria: 'Model Evaluation',
      points: 25,
      description: 'Thorough evaluation and analysis of results'
    },
    {
      criteria: 'Report Quality',
      points: 15,
      description: 'Clarity, structure, and presentation of findings'
    }
  ],
  resources: [
    {
      title: 'Housing Dataset',
      type: 'file',
      url: '/datasets/housing_data.csv',
      description: 'Main dataset for the assignment'
    },
    {
      title: 'Linear Regression Tutorial',
      type: 'link',
      url: 'https://example.com/tutorial',
      description: 'Step-by-step guide to linear regression'
    },
    {
      title: 'Report Template',
      type: 'file',
      url: '/templates/report_template.docx',
      description: 'Optional template for your report'
    }
  ],
  createdAt: '2024-01-15',
  updatedAt: '2024-01-20'
};

// Mock submission data based on SUBMISSIONS table
const submissionData = {
  id: 1,
  assignmentId: 1,
  studentId: 1,
  submissionText: '',
  submittedAt: '2024-02-10T14:30:00',
  status: 'submitted', // draft, submitted, graded, returned
  grade: null,
  feedback: null,
  submissionCount: 1,
  files: [
    {
      id: 1,
      name: 'housing_analysis.ipynb',
      size: 2.5, // MB
      type: 'application/x-ipynb+json',
      uploadedAt: '2024-02-10T14:25:00'
    },
    {
      id: 2,
      name: 'regression_report.pdf',
      size: 1.8, // MB
      type: 'application/pdf',
      uploadedAt: '2024-02-10T14:28:00'
    }
  ],
  gradedAt: null,
  gradedBy: null
};

// Mock previous submissions
const previousSubmissions = [
  {
    id: 1,
    submittedAt: '2024-02-10T14:30:00',
    status: 'submitted',
    grade: null,
    feedback: null,
    fileCount: 2
  }
];

// Mock course and unit data
const courseData = {
  id: 1,
  title: 'Introduction to Machine Learning',
  code: 'CS 4641'
};

const unitData = {
  id: 4,
  title: 'Linear Regression',
  description: 'Understanding linear relationships in data'
};

export default function AssignmentPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [submissionText, setSubmissionText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState(submissionData.files || []);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRubric, setShowRubric] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const fileInputRef = useRef(null);

  const isOverdue = new Date() > new Date(assignmentData.dueDate);
  const daysUntilDue = Math.ceil((new Date(assignmentData.dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  const hasSubmission = submissionData && submissionData.status !== 'draft';
  const canSubmit = assignmentData.maxSubmissions > (submissionData?.submissionCount || 0);

  const handleFileUpload = (files) => {
    const newFiles = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size / (1024 * 1024), // Convert to MB
      type: file.type,
      uploadedAt: new Date().toISOString(),
      file: file // Store the actual file object
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate submission API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Submitting assignment:', {
      assignmentId: assignmentData.id,
      text: submissionText,
      files: uploadedFiles
    });
    
    setIsSubmitting(false);
    // In real app, would redirect or show success message
  };

  const saveDraft = async () => {
    console.log('Saving draft:', {
      assignmentId: assignmentData.id,
      text: submissionText,
      files: uploadedFiles
    });
  };

  const getFileIcon = (type) => {
    if (type.includes('pdf')) return <FileText className="h-5 w-5 text-red-600" />;
    if (type.includes('image')) return <Image className="h-5 w-5 text-green-600" />;
    if (type.includes('video')) return <Video className="h-5 w-5 text-purple-600" />;
    return <File className="h-5 w-5 text-gray-600" />;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'graded': return 'bg-green-100 text-green-800';
      case 'returned': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatFileSize = (sizeInMB) => {
    if (sizeInMB < 1) {
      return `${Math.round(sizeInMB * 1024)} KB`;
    }
    return `${sizeInMB.toFixed(1)} MB`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Unit
              </Button>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900">{assignmentData.title}</h1>
                <p className="text-sm text-gray-600">
                  {courseData.code} • {unitData.title} • Due {new Date(assignmentData.dueDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {isOverdue ? (
                <Badge className="bg-red-100 text-red-800">
                  <AlertTriangle className="mr-1 h-3 w-3" />
                  Overdue
                </Badge>
              ) : (
                <Badge className={daysUntilDue <= 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}>
                  <Clock className="mr-1 h-3 w-3" />
                  {daysUntilDue} days left
                </Badge>
              )}
              
              {hasSubmission && (
                <Badge className={getStatusColor(submissionData.status)}>
                  <CheckCircle className="mr-1 h-3 w-3" />
                  {submissionData.status}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
          {[
            { id: 'overview', label: 'Overview', icon: Info },
            { id: 'instructions', label: 'Instructions', icon: BookOpen },
            { id: 'submit', label: 'Submit', icon: Upload },
            { id: 'submissions', label: 'My Submissions', icon: FileText },
            { id: 'rubric', label: 'Rubric', icon: Target }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="mr-2 h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Assignment Info */}
            <Card>
              <CardHeader>
                <CardTitle>Assignment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Due Date</h4>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className={isOverdue ? 'text-red-600' : 'text-gray-700'}>
                        {new Date(assignmentData.dueDate).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Points</h4>
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="text-gray-700">{assignmentData.maxPoints} points</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Submission Type</h4>
                    <div className="flex items-center space-x-2">
                      <Upload className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700 capitalize">{assignmentData.submissionType}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Attempts Allowed</h4>
                    <div className="flex items-center space-x-2">
                      <RefreshCw className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">
                        {submissionData?.submissionCount || 0} of {assignmentData.maxSubmissions}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-700">{assignmentData.description}</p>
                </div>
                
                {assignmentData.allowedFileTypes && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Allowed File Types</h4>
                    <div className="flex flex-wrap gap-2">
                      {assignmentData.allowedFileTypes.map((type) => (
                        <Badge key={type} variant="outline">{type}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Resources */}
            {assignmentData.resources && assignmentData.resources.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Paperclip className="mr-2 h-5 w-5" />
                    Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {assignmentData.resources.map((resource, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {resource.type === 'file' ? (
                            <FileText className="h-5 w-5 text-blue-600" />
                          ) : (
                            <ExternalLink className="h-5 w-5 text-green-600" />
                          )}
                          <div>
                            <h4 className="font-medium text-gray-900">{resource.title}</h4>
                            <p className="text-sm text-gray-600">{resource.description}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="mr-2 h-4 w-4" />
                          {resource.type === 'file' ? 'Download' : 'Open'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Current Submission Status */}
            {hasSubmission && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                    Current Submission
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-700">
                        Submitted on {new Date(submissionData.submittedAt).toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        {submissionData.files.length} file(s) uploaded
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(submissionData.status)}>
                        {submissionData.status}
                      </Badge>
                      {submissionData.grade && (
                        <Badge className="bg-green-100 text-green-800">
                          {submissionData.grade}/{assignmentData.maxPoints}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Instructions Tab */}
        {activeTab === 'instructions' && (
          <Card>
            <CardHeader>
              <CardTitle>Assignment Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                  {assignmentData.instructions}
                </pre>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Submit Tab */}
        {activeTab === 'submit' && (
          <div className="space-y-6">
            {!canSubmit && (
              <Card className="border-yellow-200 bg-yellow-50">
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <p className="text-yellow-800">
                      You have reached the maximum number of submissions ({assignmentData.maxSubmissions}).
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {isOverdue && (
              <Card className="border-red-200 bg-red-50">
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <p className="text-red-800">
                      This assignment is overdue. Late submissions may receive a {assignmentData.lateSubmissionPenalty}% penalty per day.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* File Upload */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Files</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragOver
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Drop files here or click to upload
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Maximum file size: {assignmentData.maxFileSize}MB
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={!canSubmit}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Choose Files
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    accept={assignmentData.allowedFileTypes?.join(',')}
                    onChange={(e) => handleFileUpload(e.target.files)}
                  />
                </div>

                {/* Uploaded Files */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-medium text-gray-900 mb-3">Uploaded Files</h4>
                    <div className="space-y-2">
                      {uploadedFiles.map((file) => (
                        <div key={file.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div className="flex items-center space-x-3">
                            {getFileIcon(file.type)}
                            <div>
                              <h5 className="font-medium text-gray-900">{file.name}</h5>
                              <p className="text-sm text-gray-600">
                                {formatFileSize(file.size)} • Uploaded {new Date(file.uploadedAt).toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => removeFile(file.id)}
                              disabled={!canSubmit}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Text Submission */}
            {assignmentData.submissionType === 'text' && (
              <Card>
                <CardHeader>
                  <CardTitle>Text Submission</CardTitle>
                </CardHeader>
                <CardContent>
                  <textarea
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                    placeholder="Enter your submission text here..."
                    className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    disabled={!canSubmit}
                  />
                </CardContent>
              </Card>
            )}

            {/* Submission Actions */}
            <div className="flex justify-between items-center">
              <Button 
                variant="outline"
                onClick={saveDraft}
                disabled={!canSubmit}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Draft
              </Button>
              
              <Button 
                onClick={handleSubmit}
                disabled={!canSubmit || isSubmitting || (uploadedFiles.length === 0 && !submissionText.trim())}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSubmitting ? (
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                {isSubmitting ? 'Submitting...' : 'Submit Assignment'}
              </Button>
            </div>
          </div>
        )}

        {/* Submissions Tab */}
        {activeTab === 'submissions' && (
          <Card>
            <CardHeader>
              <CardTitle>Submission History</CardTitle>
            </CardHeader>
            <CardContent>
              {previousSubmissions.length > 0 ? (
                <div className="space-y-4">
                  {previousSubmissions.map((submission, index) => (
                    <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium text-gray-900">
                            Submission #{index + 1}
                          </span>
                          <Badge className={getStatusColor(submission.status)}>
                            {submission.status}
                          </Badge>
                          {submission.grade && (
                            <Badge className="bg-green-100 text-green-800">
                              {submission.grade}/{assignmentData.maxPoints}
                            </Badge>
                          )}
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(submission.submittedAt).toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="text-sm text-gray-600 mb-3">
                        {submission.fileCount} file(s) submitted
                      </div>
                      
                      {submission.feedback && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <h5 className="font-medium text-blue-900 mb-1">Instructor Feedback</h5>
                          <p className="text-blue-800 text-sm">{submission.feedback}</p>
                        </div>
                      )}
                      
                      <div className="flex justify-end mt-3">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No submissions yet</h3>
                  <p className="text-gray-600">Your submission history will appear here once you submit the assignment.</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Rubric Tab */}
        {activeTab === 'rubric' && (
          <Card>
            <CardHeader>
              <CardTitle>Grading Rubric</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignmentData.rubric.map((criteria, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{criteria.criteria}</h4>
                      <Badge variant="outline">{criteria.points} points</Badge>
                    </div>
                    <p className="text-gray-600 text-sm">{criteria.description}</p>
                  </div>
                ))}
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">Total Points</span>
                    <span className="font-bold text-lg text-blue-600">
                      {assignmentData.rubric.reduce((sum, criteria) => sum + criteria.points, 0)} points
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}