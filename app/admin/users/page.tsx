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
  Edit,
  Trash2,
  UserPlus,
  Users,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Shield,
  ShieldCheck,
  ShieldX,
  Clock,
  Activity,
  BookOpen,
  GraduationCap,
  Award,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  User,
  Settings,
  Lock,
  Unlock,
  MessageSquare,
  Send,
  X,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  BarChart3,
  PieChart,
  Calendar as CalendarIcon,
  Globe,
  Smartphone,
  Laptop,
  Monitor,
  Tablet,
  Info,
  Star,
  Heart,
  Bookmark,
  Share2,
  Flag,
  Ban,
  UserCheck,
  UserX,
  Loader2
} from 'lucide-react'

// Mock data based on ERD structure
interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'student' | 'lecturer' | 'admin'
  status: 'active' | 'inactive' | 'suspended' | 'pending'
  avatar?: string
  phone?: string
  dateOfBirth?: string
  country?: string
  city?: string
  university?: string
  department?: string
  bio?: string
  createdAt: string
  lastLoginAt?: string
  emailVerified: boolean
  phoneVerified: boolean
  twoFactorEnabled: boolean
  preferences: {
    language: string
    timezone: string
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
    }
    privacy: {
      profileVisibility: 'public' | 'private' | 'friends'
      showEmail: boolean
      showPhone: boolean
    }
  }
  stats?: {
    coursesEnrolled?: number
    coursesCompleted?: number
    coursesCreated?: number
    studentsEnrolled?: number
    totalStudyTime?: number
    achievementsEarned?: number
    loginStreak?: number
    lastActivity?: string
  }
  devices?: {
    id: string
    name: string
    type: 'mobile' | 'desktop' | 'tablet'
    os: string
    browser: string
    lastUsed: string
    location: string
    isActive: boolean
  }[]
  flags?: {
    id: string
    type: 'warning' | 'violation' | 'suspicious'
    reason: string
    reportedBy: string
    reportedAt: string
    status: 'open' | 'resolved' | 'dismissed'
  }[]
}

interface AdminStats {
  totalUsers: number
  activeUsers: number
  newUsersToday: number
  suspendedUsers: number
  studentCount: number
  lecturerCount: number
  adminCount: number
  verificationRate: number
  averageSessionTime: number
  topCountries: { country: string; count: number }[]
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<UserProfile[]>([
    {
      id: 'user-1',
      email: 'john.doe@student.edu',
      firstName: 'John',
      lastName: 'Doe',
      role: 'student',
      status: 'active',
      phone: '+1 (555) 123-4567',
      dateOfBirth: '1998-05-15',
      country: 'United States',
      city: 'New York',
      university: 'Columbia University',
      department: 'Computer Science',
      bio: 'Computer Science student passionate about machine learning and web development.',
      createdAt: '2024-01-15T10:30:00Z',
      lastLoginAt: '2024-03-10T14:20:00Z',
      emailVerified: true,
      phoneVerified: false,
      twoFactorEnabled: true,
      preferences: {
        language: 'en',
        timezone: 'America/New_York',
        notifications: {
          email: true,
          push: true,
          sms: false
        },
        privacy: {
          profileVisibility: 'public',
          showEmail: false,
          showPhone: false
        }
      },
      stats: {
        coursesEnrolled: 8,
        coursesCompleted: 3,
        totalStudyTime: 156,
        achievementsEarned: 12,
        loginStreak: 15,
        lastActivity: '2024-03-10T14:20:00Z'
      },
      devices: [
        {
          id: 'device-1',
          name: 'iPhone 15',
          type: 'mobile',
          os: 'iOS 17.3',
          browser: 'Safari',
          lastUsed: '2024-03-10T14:20:00Z',
          location: 'New York, NY',
          isActive: true
        },
        {
          id: 'device-2',
          name: 'MacBook Pro',
          type: 'desktop',
          os: 'macOS 14.3',
          browser: 'Chrome',
          lastUsed: '2024-03-09T20:15:00Z',
          location: 'New York, NY',
          isActive: false
        }
      ]
    },
    {
      id: 'user-2',
      email: 'sarah.johnson@stanford.edu',
      firstName: 'Dr. Sarah',
      lastName: 'Johnson',
      role: 'lecturer',
      status: 'active',
      phone: '+1 (555) 234-5678',
      country: 'United States',
      city: 'Palo Alto',
      university: 'Stanford University',
      department: 'Computer Science',
      bio: 'Associate Professor specializing in Machine Learning and AI.',
      createdAt: '2024-02-01T09:00:00Z',
      lastLoginAt: '2024-03-10T16:45:00Z',
      emailVerified: true,
      phoneVerified: true,
      twoFactorEnabled: true,
      preferences: {
        language: 'en',
        timezone: 'America/Los_Angeles',
        notifications: {
          email: true,
          push: true,
          sms: true
        },
        privacy: {
          profileVisibility: 'public',
          showEmail: true,
          showPhone: false
        }
      },
      stats: {
        coursesCreated: 5,
        studentsEnrolled: 234,
        loginStreak: 28,
        lastActivity: '2024-03-10T16:45:00Z'
      }
    },
    {
      id: 'user-3',
      email: 'mike.admin@platform.com',
      firstName: 'Mike',
      lastName: 'Wilson',
      role: 'admin',
      status: 'active',
      phone: '+1 (555) 345-6789',
      country: 'United States',
      city: 'San Francisco',
      createdAt: '2023-12-01T08:00:00Z',
      lastLoginAt: '2024-03-10T17:30:00Z',
      emailVerified: true,
      phoneVerified: true,
      twoFactorEnabled: true,
      preferences: {
        language: 'en',
        timezone: 'America/Los_Angeles',
        notifications: {
          email: true,
          push: true,
          sms: true
        },
        privacy: {
          profileVisibility: 'private',
          showEmail: false,
          showPhone: false
        }
      },
      stats: {
        loginStreak: 45,
        lastActivity: '2024-03-10T17:30:00Z'
      }
    },
    {
      id: 'user-4',
      email: 'emma.student@berkeley.edu',
      firstName: 'Emma',
      lastName: 'Davis',
      role: 'student',
      status: 'suspended',
      phone: '+1 (555) 456-7890',
      country: 'United States',
      city: 'Berkeley',
      university: 'UC Berkeley',
      department: 'Mathematics',
      createdAt: '2024-02-20T11:15:00Z',
      lastLoginAt: '2024-03-05T13:20:00Z',
      emailVerified: true,
      phoneVerified: false,
      twoFactorEnabled: false,
      preferences: {
        language: 'en',
        timezone: 'America/Los_Angeles',
        notifications: {
          email: true,
          push: false,
          sms: false
        },
        privacy: {
          profileVisibility: 'private',
          showEmail: false,
          showPhone: false
        }
      },
      stats: {
        coursesEnrolled: 4,
        coursesCompleted: 0,
        totalStudyTime: 23,
        achievementsEarned: 2,
        loginStreak: 0,
        lastActivity: '2024-03-05T13:20:00Z'
      },
      flags: [
        {
          id: 'flag-1',
          type: 'violation',
          reason: 'Academic dishonesty reported in assignment submission',
          reportedBy: 'lecturer-123',
          reportedAt: '2024-03-05T10:00:00Z',
          status: 'open'
        }
      ]
    }
  ])

  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [showActionModal, setShowActionModal] = useState(false)
  const [actionType, setActionType] = useState<'suspend' | 'activate' | 'delete' | 'message'>('suspend')
  const [actionReason, setActionReason] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<'all' | 'student' | 'lecturer' | 'admin'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'suspended' | 'pending'>('all')
  const [sortBy, setSortBy] = useState<'createdAt' | 'lastLoginAt' | 'name' | 'email'>('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'activity' | 'devices' | 'flags'>('overview')

  // Mock admin stats
  const adminStats: AdminStats = {
    totalUsers: 15847,
    activeUsers: 12456,
    newUsersToday: 89,
    suspendedUsers: 23,
    studentCount: 14234,
    lecturerCount: 1589,
    adminCount: 24,
    verificationRate: 87.3,
    averageSessionTime: 45.6,
    topCountries: [
      { country: 'United States', count: 6234 },
      { country: 'United Kingdom', count: 2145 },
      { country: 'Canada', count: 1876 },
      { country: 'Australia', count: 1234 },
      { country: 'Germany', count: 987 }
    ]
  }

  const filteredUsers = users
    .filter(user => {
      const matchesSearch = searchTerm === '' || 
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.university && user.university.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesRole = roleFilter === 'all' || user.role === roleFilter
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter
      
      return matchesSearch && matchesRole && matchesStatus
    })
    .sort((a, b) => {
      let aValue: any, bValue: any
      
      switch (sortBy) {
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime()
          bValue = new Date(b.createdAt).getTime()
          break
        case 'lastLoginAt':
          aValue = a.lastLoginAt ? new Date(a.lastLoginAt).getTime() : 0
          bValue = b.lastLoginAt ? new Date(b.lastLoginAt).getTime() : 0
          break
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase()
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase()
          break
        case 'email':
          aValue = a.email.toLowerCase()
          bValue = b.email.toLowerCase()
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

  const handleUserAction = async () => {
    if (!selectedUser) return
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setUsers(prev => prev.map(user => 
        user.id === selectedUser.id
          ? {
              ...user,
              status: actionType === 'suspend' ? 'suspended' : actionType === 'activate' ? 'active' : user.status
            }
          : user
      ))
      
      setIsLoading(false)
      setShowActionModal(false)
      setSelectedUser(null)
      setActionReason('')
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800'
      case 'inactive': return 'bg-gray-100 text-gray-800'
      case 'suspended': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return CheckCircle
      case 'inactive': return Clock
      case 'suspended': return XCircle
      case 'pending': return AlertTriangle
      default: return Clock
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800'
      case 'lecturer': return 'bg-blue-100 text-blue-800'
      case 'student': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return Shield
      case 'lecturer': return GraduationCap
      case 'student': return BookOpen
      default: return User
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

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'mobile': return Smartphone
      case 'tablet': return Tablet
      case 'desktop': return Monitor
      default: return Laptop
    }
  }

  const getFlagColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'violation': return 'bg-red-100 text-red-800'
      case 'suspicious': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
              <p className="text-gray-600 mt-1">Manage and monitor platform users</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Import
              </Button>
              <Button onClick={() => window.location.reload()}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900">{adminStats.totalUsers.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">+{adminStats.newUsersToday} today</p>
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
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-2xl font-bold text-green-600">{adminStats.activeUsers.toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">{((adminStats.activeUsers / adminStats.totalUsers) * 100).toFixed(1)}% of total</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Verification Rate</p>
                  <p className="text-2xl font-bold text-blue-600">{adminStats.verificationRate}%</p>
                  <p className="text-xs text-gray-500 mt-1">Email verified</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Suspended</p>
                  <p className="text-2xl font-bold text-red-600">{adminStats.suspendedUsers}</p>
                  <p className="text-xs text-gray-500 mt-1">Require attention</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Ban className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Role Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Students</p>
                  <p className="text-xl font-bold text-green-600">{adminStats.studentCount.toLocaleString()}</p>
                </div>
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Lecturers</p>
                  <p className="text-xl font-bold text-blue-600">{adminStats.lecturerCount.toLocaleString()}</p>
                </div>
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Admins</p>
                  <p className="text-xl font-bold text-purple-600">{adminStats.adminCount}</p>
                </div>
                <Shield className="h-8 w-8 text-purple-600" />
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
                    placeholder="Search by name, email, or university..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="flex gap-4">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Roles</option>
                  <option value="student">Students</option>
                  <option value="lecturer">Lecturers</option>
                  <option value="admin">Admins</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending">Pending</option>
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
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="lastLoginAt-desc">Recent Login</option>
                  <option value="lastLoginAt-asc">Oldest Login</option>
                  <option value="name-asc">Name A-Z</option>
                  <option value="name-desc">Name Z-A</option>
                  <option value="email-asc">Email A-Z</option>
                  <option value="email-desc">Email Z-A</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">User</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Role</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Verification</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Last Login</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Location</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => {
                    const StatusIcon = getStatusIcon(user.status)
                    const RoleIcon = getRoleIcon(user.role)
                    
                    return (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                              <User className="h-5 w-5 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {user.firstName} {user.lastName}
                              </p>
                              <p className="text-sm text-gray-600">{user.email}</p>
                              {user.university && (
                                <p className="text-xs text-gray-500">{user.university}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge className={getRoleColor(user.role)}>
                            <RoleIcon className="mr-1 h-3 w-3" />
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Badge className={getStatusColor(user.status)}>
                            <StatusIcon className="mr-1 h-3 w-3" />
                            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                          </Badge>
                          {user.flags && user.flags.length > 0 && (
                            <div className="mt-1">
                              <Badge className="bg-red-100 text-red-800 text-xs">
                                <Flag className="mr-1 h-2 w-2" />
                                {user.flags.length} flag{user.flags.length > 1 ? 's' : ''}
                              </Badge>
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                              {user.emailVerified ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <XCircle className="h-4 w-4 text-red-600" />
                              )}
                              <span className="ml-1 text-xs text-gray-600">Email</span>
                            </div>
                            <div className="flex items-center">
                              {user.phoneVerified ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <XCircle className="h-4 w-4 text-red-600" />
                              )}
                              <span className="ml-1 text-xs text-gray-600">Phone</span>
                            </div>
                            {user.twoFactorEnabled && (
                              <Shield className="h-4 w-4 text-blue-600" title="2FA Enabled" />
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            {user.lastLoginAt ? (
                              <>
                                <p className="text-gray-900">{formatDate(user.lastLoginAt)}</p>
                                {user.stats?.loginStreak && (
                                  <p className="text-xs text-gray-500">
                                    {user.stats.loginStreak} day streak
                                  </p>
                                )}
                              </>
                            ) : (
                              <p className="text-gray-500">Never</p>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-600">
                            {user.city && user.country ? (
                              <p>{user.city}, {user.country}</p>
                            ) : user.country ? (
                              <p>{user.country}</p>
                            ) : (
                              <p className="text-gray-400">Unknown</p>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedUser(user)
                                setShowUserModal(true)
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedUser(user)
                                setActionType('message')
                                setShowActionModal(true)
                              }}
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                            {user.status === 'active' ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setActionType('suspend')
                                  setShowActionModal(true)
                                }}
                                className="text-red-600 border-red-300 hover:bg-red-50"
                              >
                                <Ban className="h-4 w-4" />
                              </Button>
                            ) : user.status === 'suspended' ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setSelectedUser(user)
                                  setActionType('activate')
                                  setShowActionModal(true)
                                }}
                                className="text-green-600 border-green-300 hover:bg-green-50"
                              >
                                <UserCheck className="h-4 w-4" />
                              </Button>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <Card className="mt-6">
            <CardContent>
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* User Details Modal */}
        {showUserModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    User Details - {selectedUser.firstName} {selectedUser.lastName}
                  </h2>
                  <button
                    onClick={() => setShowUserModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Tab Navigation */}
                <div className="border-b border-gray-200 mb-6">
                  <nav className="flex space-x-8">
                    {[
                      { id: 'overview', label: 'Overview', icon: User },
                      { id: 'details', label: 'Details', icon: Info },
                      { id: 'activity', label: 'Activity', icon: Activity },
                      { id: 'devices', label: 'Devices', icon: Monitor },
                      { id: 'flags', label: 'Flags', icon: Flag }
                    ].map((tab) => {
                      const Icon = tab.icon
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                            activeTab === tab.id
                              ? 'border-blue-500 text-blue-600'
                              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <Icon className="mr-2 h-4 w-4" />
                          {tab.label}
                          {tab.id === 'flags' && selectedUser.flags && selectedUser.flags.length > 0 && (
                            <Badge className="ml-2 bg-red-100 text-red-800 text-xs">
                              {selectedUser.flags.length}
                            </Badge>
                          )}
                        </button>
                      )
                    })}
                  </nav>
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                  {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Name:</span>
                            <span className="text-gray-900">{selectedUser.firstName} {selectedUser.lastName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="text-gray-900">{selectedUser.email}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Role:</span>
                            <Badge className={getRoleColor(selectedUser.role)}>
                              {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Status:</span>
                            <Badge className={getStatusColor(selectedUser.status)}>
                              {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Joined:</span>
                            <span className="text-gray-900">{formatDate(selectedUser.createdAt)}</span>
                          </div>
                          {selectedUser.lastLoginAt && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Last Login:</span>
                              <span className="text-gray-900">{formatDate(selectedUser.lastLoginAt)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {selectedUser.stats && (
                        <div>
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Statistics</h3>
                          <div className="space-y-3">
                            {selectedUser.role === 'student' && (
                              <>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Courses Enrolled:</span>
                                  <span className="text-gray-900">{selectedUser.stats.coursesEnrolled || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Courses Completed:</span>
                                  <span className="text-gray-900">{selectedUser.stats.coursesCompleted || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Study Time:</span>
                                  <span className="text-gray-900">{selectedUser.stats.totalStudyTime || 0} hours</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Achievements:</span>
                                  <span className="text-gray-900">{selectedUser.stats.achievementsEarned || 0}</span>
                                </div>
                              </>
                            )}
                            {selectedUser.role === 'lecturer' && (
                              <>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Courses Created:</span>
                                  <span className="text-gray-900">{selectedUser.stats.coursesCreated || 0}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Students Enrolled:</span>
                                  <span className="text-gray-900">{selectedUser.stats.studentsEnrolled || 0}</span>
                                </div>
                              </>
                            )}
                            <div className="flex justify-between">
                              <span className="text-gray-600">Login Streak:</span>
                              <span className="text-gray-900">{selectedUser.stats.loginStreak || 0} days</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'details' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Phone:</span>
                            <span className="text-gray-900">{selectedUser.phone || 'Not provided'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date of Birth:</span>
                            <span className="text-gray-900">{selectedUser.dateOfBirth ? formatDate(selectedUser.dateOfBirth) : 'Not provided'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Country:</span>
                            <span className="text-gray-900">{selectedUser.country || 'Not provided'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">City:</span>
                            <span className="text-gray-900">{selectedUser.city || 'Not provided'}</span>
                          </div>
                        </div>
                        
                        {selectedUser.university && (
                          <div className="mt-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Academic Information</h3>
                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-gray-600">University:</span>
                                <span className="text-gray-900">{selectedUser.university}</span>
                              </div>
                              {selectedUser.department && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Department:</span>
                                  <span className="text-gray-900">{selectedUser.department}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Security & Verification</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Email Verified:</span>
                            <div className="flex items-center">
                              {selectedUser.emailVerified ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <XCircle className="h-5 w-5 text-red-600" />
                              )}
                              <span className={`ml-2 ${selectedUser.emailVerified ? 'text-green-600' : 'text-red-600'}`}>
                                {selectedUser.emailVerified ? 'Verified' : 'Not Verified'}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Phone Verified:</span>
                            <div className="flex items-center">
                              {selectedUser.phoneVerified ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <XCircle className="h-5 w-5 text-red-600" />
                              )}
                              <span className={`ml-2 ${selectedUser.phoneVerified ? 'text-green-600' : 'text-red-600'}`}>
                                {selectedUser.phoneVerified ? 'Verified' : 'Not Verified'}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Two-Factor Auth:</span>
                            <div className="flex items-center">
                              {selectedUser.twoFactorEnabled ? (
                                <Shield className="h-5 w-5 text-blue-600" />
                              ) : (
                                <ShieldX className="h-5 w-5 text-gray-400" />
                              )}
                              <span className={`ml-2 ${selectedUser.twoFactorEnabled ? 'text-blue-600' : 'text-gray-600'}`}>
                                {selectedUser.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <h3 className="text-lg font-medium text-gray-900 mb-4">Preferences</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Language:</span>
                              <span className="text-gray-900">{selectedUser.preferences.language.toUpperCase()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Timezone:</span>
                              <span className="text-gray-900">{selectedUser.preferences.timezone}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Profile Visibility:</span>
                              <span className="text-gray-900">{selectedUser.preferences.privacy.profileVisibility}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'devices' && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Registered Devices</h3>
                      {selectedUser.devices && selectedUser.devices.length > 0 ? (
                        <div className="space-y-4">
                          {selectedUser.devices.map((device) => {
                            const DeviceIcon = getDeviceIcon(device.type)
                            return (
                              <div key={device.id} className="border border-gray-200 rounded-lg p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-3">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                      device.isActive ? 'bg-green-100' : 'bg-gray-100'
                                    }`}>
                                      <DeviceIcon className={`h-5 w-5 ${
                                        device.isActive ? 'text-green-600' : 'text-gray-600'
                                      }`} />
                                    </div>
                                    <div>
                                      <p className="font-medium text-gray-900">{device.name}</p>
                                      <p className="text-sm text-gray-600">{device.os} • {device.browser}</p>
                                      <p className="text-xs text-gray-500">{device.location}</p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <Badge className={device.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                                      {device.isActive ? 'Active' : 'Inactive'}
                                    </Badge>
                                    <p className="text-xs text-gray-500 mt-1">
                                      Last used: {formatDate(device.lastUsed)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Monitor className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">No devices registered</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'flags' && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">User Flags & Reports</h3>
                      {selectedUser.flags && selectedUser.flags.length > 0 ? (
                        <div className="space-y-4">
                          {selectedUser.flags.map((flag) => (
                            <div key={flag.id} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <Badge className={getFlagColor(flag.type)}>
                                      {flag.type.toUpperCase()}
                                    </Badge>
                                    <Badge className={flag.status === 'open' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                                      {flag.status.toUpperCase()}
                                    </Badge>
                                  </div>
                                  <p className="text-gray-900 mb-2">{flag.reason}</p>
                                  <div className="text-sm text-gray-600">
                                    <p>Reported by: {flag.reportedBy}</p>
                                    <p>Reported at: {formatDate(flag.reportedAt)}</p>
                                  </div>
                                </div>
                                <div className="flex space-x-2">
                                  <Button size="sm" variant="outline">
                                    Resolve
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    Dismiss
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Flag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-600">No flags or reports</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Modal */}
        {showActionModal && selectedUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {actionType === 'suspend' ? 'Suspend User' :
                     actionType === 'activate' ? 'Activate User' :
                     actionType === 'delete' ? 'Delete User' : 'Send Message'}
                  </h2>
                  <button
                    onClick={() => setShowActionModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>User:</strong> {selectedUser.firstName} {selectedUser.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      <strong>Email:</strong> {selectedUser.email}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {actionType === 'message' ? 'Message' : 'Reason'} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={actionReason}
                      onChange={(e) => setActionReason(e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder={
                        actionType === 'suspend' ? 'Explain why this user is being suspended...' :
                        actionType === 'activate' ? 'Explain why this user is being reactivated...' :
                        actionType === 'delete' ? 'Explain why this user is being deleted...' :
                        'Type your message...'
                      }
                      required
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button
                      variant="outline"
                      onClick={() => setShowActionModal(false)}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleUserAction}
                      disabled={isLoading || !actionReason.trim()}
                      className={
                        actionType === 'suspend' || actionType === 'delete'
                          ? 'bg-red-600 hover:bg-red-700'
                          : actionType === 'activate'
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'bg-blue-600 hover:bg-blue-700'
                      }
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          {actionType === 'suspend' && <Ban className="mr-2 h-4 w-4" />}
                          {actionType === 'activate' && <UserCheck className="mr-2 h-4 w-4" />}
                          {actionType === 'delete' && <Trash2 className="mr-2 h-4 w-4" />}
                          {actionType === 'message' && <Send className="mr-2 h-4 w-4" />}
                          {actionType === 'suspend' ? 'Suspend' :
                           actionType === 'activate' ? 'Activate' :
                           actionType === 'delete' ? 'Delete' : 'Send'}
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