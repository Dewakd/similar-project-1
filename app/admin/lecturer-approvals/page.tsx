'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock,
  User,
  Mail,
  Phone,
  School,
  Briefcase,
  GraduationCap,
  BookOpen,
  FileText,
  Download,
  ExternalLink,
  Calendar,
  MapPin,
  Star,
  Award,
  AlertCircle,
  CheckCircle,
  XCircle,
  MessageSquare,
  Send,
  ArrowLeft,
  ArrowRight,
  MoreHorizontal,
  SortAsc,
  SortDesc,
  RefreshCw,
  Users,
  TrendingUp,
  Activity,
  Globe,
  Linkedin,
  ChevronDown,
  ChevronUp,
  Info,
  Loader2
} from 'lucide-react'

// Mock data based on ERD structure
interface LecturerApplication {
  id: string
  userId: string
  firstName: string
  lastName: string
  email: string
  phone: string
  university: string
  department: string
  position: string
  experience: number
  qualifications: string[]
  researchAreas: string[]
  bio: string
  cv?: {
    name: string
    url: string
    uploadedAt: string
  }
  certificates?: {
    name: string
    url: string
    uploadedAt: string
  }[]
  linkedinProfile?: string
  personalWebsite?: string
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
  reviewNotes?: string
  priority: 'high' | 'medium' | 'low'
  score?: number
}

interface ReviewAction {
  id: string
  applicationId: string
  action: 'approve' | 'reject' | 'request_info'
  notes: string
  reviewerId: string
  createdAt: string
}

interface AdminStats {
  totalApplications: number
  pendingApplications: number
  approvedApplications: number
  rejectedApplications: number
  averageReviewTime: number
  approvalRate: number
}

export default function LecturerApprovalsPage() {
  const [applications, setApplications] = useState<LecturerApplication[]>([
    {
      id: 'app-1',
      userId: 'user-1',
      firstName: 'Dr. Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@stanford.edu',
      phone: '+1 (555) 123-4567',
      university: 'Stanford University',
      department: 'Computer Science',
      position: 'Associate Professor',
      experience: 8,
      qualifications: ['PhD in Computer Science', 'MS in Software Engineering', 'BS in Mathematics'],
      researchAreas: ['Machine Learning', 'Natural Language Processing', 'Computer Vision'],
      bio: 'Experienced educator and researcher with 8+ years in academia. Passionate about making complex technical concepts accessible to students through innovative teaching methods.',
      cv: {
        name: 'Sarah_Johnson_CV.pdf',
        url: '/documents/cv/sarah_johnson.pdf',
        uploadedAt: '2024-03-10T09:30:00Z'
      },
      certificates: [
        {
          name: 'Teaching_Excellence_Award.pdf',
          url: '/documents/certificates/teaching_award.pdf',
          uploadedAt: '2024-03-10T09:35:00Z'
        }
      ],
      linkedinProfile: 'https://linkedin.com/in/sarahjohnson',
      personalWebsite: 'https://sarahjohnson.dev',
      status: 'pending',
      submittedAt: '2024-03-10T10:00:00Z',
      priority: 'high',
      score: 92
    },
    {
      id: 'app-2',
      userId: 'user-2',
      firstName: 'Prof. Michael',
      lastName: 'Chen',
      email: 'michael.chen@mit.edu',
      phone: '+1 (555) 234-5678',
      university: 'MIT',
      department: 'Electrical Engineering',
      position: 'Professor',
      experience: 12,
      qualifications: ['PhD in Electrical Engineering', 'MS in Computer Engineering'],
      researchAreas: ['Robotics', 'Control Systems', 'Artificial Intelligence'],
      bio: 'Leading researcher in robotics and control systems with extensive industry and academic experience.',
      cv: {
        name: 'Michael_Chen_CV.pdf',
        url: '/documents/cv/michael_chen.pdf',
        uploadedAt: '2024-03-09T14:20:00Z'
      },
      linkedinProfile: 'https://linkedin.com/in/michaelchen',
      status: 'pending',
      submittedAt: '2024-03-09T15:00:00Z',
      priority: 'high',
      score: 95
    },
    {
      id: 'app-3',
      userId: 'user-3',
      firstName: 'Dr. Emily',
      lastName: 'Rodriguez',
      email: 'emily.rodriguez@berkeley.edu',
      phone: '+1 (555) 345-6789',
      university: 'UC Berkeley',
      department: 'Mathematics',
      position: 'Assistant Professor',
      experience: 5,
      qualifications: ['PhD in Mathematics', 'MS in Applied Mathematics'],
      researchAreas: ['Statistics', 'Data Science', 'Mathematical Modeling'],
      bio: 'Young and enthusiastic mathematician with a passion for data science education.',
      cv: {
        name: 'Emily_Rodriguez_CV.pdf',
        url: '/documents/cv/emily_rodriguez.pdf',
        uploadedAt: '2024-03-08T11:15:00Z'
      },
      status: 'approved',
      submittedAt: '2024-03-08T12:00:00Z',
      reviewedAt: '2024-03-09T10:30:00Z',
      reviewedBy: 'admin-1',
      reviewNotes: 'Excellent qualifications and strong research background. Approved for platform access.',
      priority: 'medium',
      score: 88
    },
    {
      id: 'app-4',
      userId: 'user-4',
      firstName: 'Dr. James',
      lastName: 'Wilson',
      email: 'james.wilson@community.edu',
      phone: '+1 (555) 456-7890',
      university: 'Community College',
      department: 'Business',
      position: 'Instructor',
      experience: 3,
      qualifications: ['MBA', 'BS in Business Administration'],
      researchAreas: ['Entrepreneurship', 'Marketing'],
      bio: 'Business professional transitioning to education with real-world industry experience.',
      cv: {
        name: 'James_Wilson_CV.pdf',
        url: '/documents/cv/james_wilson.pdf',
        uploadedAt: '2024-03-07T16:45:00Z'
      },
      status: 'rejected',
      submittedAt: '2024-03-07T17:00:00Z',
      reviewedAt: '2024-03-08T14:20:00Z',
      reviewedBy: 'admin-1',
      reviewNotes: 'Insufficient academic qualifications for our platform requirements. Recommend gaining more teaching experience.',
      priority: 'low',
      score: 65
    }
  ])

  const [selectedApplication, setSelectedApplication] = useState<LecturerApplication | null>(null)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'request_info'>('approve')
  const [reviewNotes, setReviewNotes] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [sortBy, setSortBy] = useState<'submittedAt' | 'score' | 'experience' | 'name'>('submittedAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [isLoading, setIsLoading] = useState(false)
  const [expandedBio, setExpandedBio] = useState<string | null>(null)

  // Mock admin stats
  const adminStats: AdminStats = {
    totalApplications: 156,
    pendingApplications: 23,
    approvedApplications: 98,
    rejectedApplications: 35,
    averageReviewTime: 2.5,
    approvalRate: 73.6
  }

  const filteredApplications = applications
    .filter(app => {
      const matchesSearch = searchTerm === '' || 
        app.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.university.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.department.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || app.status === statusFilter
      const matchesPriority = priorityFilter === 'all' || app.priority === priorityFilter
      
      return matchesSearch && matchesStatus && matchesPriority
    })
    .sort((a, b) => {
      let aValue: any, bValue: any
      
      switch (sortBy) {
        case 'submittedAt':
          aValue = new Date(a.submittedAt).getTime()
          bValue = new Date(b.submittedAt).getTime()
          break
        case 'score':
          aValue = a.score || 0
          bValue = b.score || 0
          break
        case 'experience':
          aValue = a.experience
          bValue = b.experience
          break
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase()
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase()
          break
        default:
          return 0
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

  const handleReviewSubmit = async () => {
    if (!selectedApplication) return
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setApplications(prev => prev.map(app => 
        app.id === selectedApplication.id
          ? {
              ...app,
              status: reviewAction === 'request_info' ? 'pending' : reviewAction === 'approve' ? 'approved' : 'rejected',
              reviewedAt: new Date().toISOString(),
              reviewedBy: 'current-admin',
              reviewNotes
            }
          : app
      ))
      
      setIsLoading(false)
      setShowReviewModal(false)
      setSelectedApplication(null)
      setReviewNotes('')
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return Clock
      case 'approved': return CheckCircle
      case 'rejected': return XCircle
      default: return AlertCircle
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-yellow-600'
    if (score >= 70) return 'text-orange-600'
    return 'text-red-600'
  }

  const truncateBio = (bio: string, maxLength: number = 100) => {
    if (bio.length <= maxLength) return bio
    return bio.substring(0, maxLength) + '...'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Lecturer Applications</h1>
              <p className="text-gray-600 mt-1">Review and manage lecturer approval requests</p>
            </div>
            <Button onClick={() => window.location.reload()}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">{adminStats.totalApplications}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Review</p>
                  <p className="text-2xl font-bold text-yellow-600">{adminStats.pendingApplications}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Approval Rate</p>
                  <p className="text-2xl font-bold text-green-600">{adminStats.approvalRate}%</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Review Time</p>
                  <p className="text-2xl font-bold text-blue-600">{adminStats.averageReviewTime} days</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, email, university, or department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex gap-4">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Priority</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>

                <select
                  value={`${sortBy}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split('-')
                    setSortBy(field as any)
                    setSortOrder(order as any)
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="submittedAt-desc">Newest First</option>
                  <option value="submittedAt-asc">Oldest First</option>
                  <option value="score-desc">Highest Score</option>
                  <option value="score-asc">Lowest Score</option>
                  <option value="experience-desc">Most Experience</option>
                  <option value="experience-asc">Least Experience</option>
                  <option value="name-asc">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.map((application) => {
            const StatusIcon = getStatusIcon(application.status)
            
            return (
              <Card key={application.id} className="hover:shadow-md transition-shadow">
                <CardContent>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-gray-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {application.firstName} {application.lastName}
                            </h3>
                            <p className="text-gray-600">{application.position} at {application.university}</p>
                            <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                              <span className="flex items-center">
                                <Mail className="h-4 w-4 mr-1" />
                                {application.email}
                              </span>
                              <span className="flex items-center">
                                <School className="h-4 w-4 mr-1" />
                                {application.department}
                              </span>
                              <span className="flex items-center">
                                <Briefcase className="h-4 w-4 mr-1" />
                                {application.experience} years
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Badge className={getPriorityColor(application.priority)}>
                            {application.priority.toUpperCase()}
                          </Badge>
                          <Badge className={getStatusColor(application.status)}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {application.status.toUpperCase()}
                          </Badge>
                          {application.score && (
                            <div className={`text-sm font-semibold ${getScoreColor(application.score)}`}>
                              Score: {application.score}/100
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Bio</h4>
                          <p className="text-gray-600 text-sm">
                            {expandedBio === application.id ? application.bio : truncateBio(application.bio)}
                            {application.bio.length > 100 && (
                              <button
                                onClick={() => setExpandedBio(expandedBio === application.id ? null : application.id)}
                                className="ml-2 text-blue-600 hover:text-blue-800 font-medium"
                              >
                                {expandedBio === application.id ? 'Show less' : 'Show more'}
                              </button>
                            )}
                          </p>
                          
                          <div className="mt-4">
                            <h4 className="font-medium text-gray-900 mb-2">Qualifications</h4>
                            <div className="flex flex-wrap gap-1">
                              {application.qualifications.map((qual, index) => (
                                <Badge key={index} className="bg-blue-100 text-blue-800 text-xs">
                                  {qual}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="mt-4">
                            <h4 className="font-medium text-gray-900 mb-2">Research Areas</h4>
                            <div className="flex flex-wrap gap-1">
                              {application.researchAreas.map((area, index) => (
                                <Badge key={index} className="bg-green-100 text-green-800 text-xs">
                                  {area}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Application Details</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Submitted:</span>
                              <span className="text-gray-900">{formatDate(application.submittedAt)}</span>
                            </div>
                            {application.reviewedAt && (
                              <div className="flex justify-between">
                                <span className="text-gray-600">Reviewed:</span>
                                <span className="text-gray-900">{formatDate(application.reviewedAt)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span className="text-gray-600">Phone:</span>
                              <span className="text-gray-900">{application.phone}</span>
                            </div>
                          </div>
                          
                          {/* Documents */}
                          <div className="mt-4">
                            <h4 className="font-medium text-gray-900 mb-2">Documents</h4>
                            <div className="space-y-2">
                              {application.cv && (
                                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                  <div className="flex items-center space-x-2">
                                    <FileText className="h-4 w-4 text-gray-600" />
                                    <span className="text-sm text-gray-900">{application.cv.name}</span>
                                  </div>
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                </div>
                              )}
                              {application.certificates?.map((cert, index) => (
                                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                                  <div className="flex items-center space-x-2">
                                    <Award className="h-4 w-4 text-gray-600" />
                                    <span className="text-sm text-gray-900">{cert.name}</span>
                                  </div>
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* External Links */}
                          {(application.linkedinProfile || application.personalWebsite) && (
                            <div className="mt-4">
                              <h4 className="font-medium text-gray-900 mb-2">External Links</h4>
                              <div className="space-y-2">
                                {application.linkedinProfile && (
                                  <a
                                    href={application.linkedinProfile}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm"
                                  >
                                    <Linkedin className="h-4 w-4" />
                                    <span>LinkedIn Profile</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                                {application.personalWebsite && (
                                  <a
                                    href={application.personalWebsite}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm"
                                  >
                                    <Globe className="h-4 w-4" />
                                    <span>Personal Website</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Review Notes */}
                      {application.reviewNotes && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <h4 className="font-medium text-gray-900 mb-2">Review Notes</h4>
                          <p className="text-gray-600 text-sm">{application.reviewNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  {application.status === 'pending' && (
                    <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-200">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedApplication(application)
                          setReviewAction('request_info')
                          setShowReviewModal(true)
                        }}
                      >
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Request Info
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedApplication(application)
                          setReviewAction('reject')
                          setShowReviewModal(true)
                        }}
                        className="text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <X className="mr-2 h-4 w-4" />
                        Reject
                      </Button>
                      <Button
                        onClick={() => {
                          setSelectedApplication(application)
                          setReviewAction('approve')
                          setShowReviewModal(true)
                        }}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Check className="mr-2 h-4 w-4" />
                        Approve
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredApplications.length === 0 && (
          <Card>
            <CardContent>
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No applications found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Review Modal */}
        {showReviewModal && selectedApplication && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Review Application - {selectedApplication.firstName} {selectedApplication.lastName}
                  </h2>
                  <button
                    onClick={() => setShowReviewModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Action Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Review Decision</label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="reviewAction"
                          value="approve"
                          checked={reviewAction === 'approve'}
                          onChange={(e) => setReviewAction(e.target.value as any)}
                          className="mr-2"
                        />
                        <span className="text-green-600 font-medium">Approve Application</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="reviewAction"
                          value="reject"
                          checked={reviewAction === 'reject'}
                          onChange={(e) => setReviewAction(e.target.value as any)}
                          className="mr-2"
                        />
                        <span className="text-red-600 font-medium">Reject Application</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="reviewAction"
                          value="request_info"
                          checked={reviewAction === 'request_info'}
                          onChange={(e) => setReviewAction(e.target.value as any)}
                          className="mr-2"
                        />
                        <span className="text-yellow-600 font-medium">Request Additional Information</span>
                      </label>
                    </div>
                  </div>

                  {/* Review Notes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Review Notes {reviewAction !== 'approve' && <span className="text-red-500">*</span>}
                    </label>
                    <textarea
                      value={reviewNotes}
                      onChange={(e) => setReviewNotes(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder={
                        reviewAction === 'approve'
                          ? 'Optional: Add any notes about the approval...'
                          : reviewAction === 'reject'
                          ? 'Required: Explain the reason for rejection...'
                          : 'Required: Specify what additional information is needed...'
                      }
                      required={reviewAction !== 'approve'}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button
                      variant="outline"
                      onClick={() => setShowReviewModal(false)}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleReviewSubmit}
                      disabled={isLoading || (reviewAction !== 'approve' && !reviewNotes.trim())}
                      className={
                        reviewAction === 'approve'
                          ? 'bg-green-600 hover:bg-green-700'
                          : reviewAction === 'reject'
                          ? 'bg-red-600 hover:bg-red-700'
                          : 'bg-yellow-600 hover:bg-yellow-700'
                      }
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          {reviewAction === 'approve' && <Check className="mr-2 h-4 w-4" />}
                          {reviewAction === 'reject' && <X className="mr-2 h-4 w-4" />}
                          {reviewAction === 'request_info' && <MessageSquare className="mr-2 h-4 w-4" />}
                          {reviewAction === 'approve' ? 'Approve' : reviewAction === 'reject' ? 'Reject' : 'Request Info'}
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}