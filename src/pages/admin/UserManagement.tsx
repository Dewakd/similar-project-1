import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Check, X, Eye, Mail, Phone, Calendar, MapPin, GraduationCap, Briefcase, AlertTriangle, UserCheck, UserX, Clock } from 'lucide-react';
import { Layout, Header, Container, Grid } from '../../../components/ui/Layout';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Badge } from '../../../components/ui/Badge';
import { Dropdown } from '../../../components/ui/Dropdown';
import { Select } from '../../../components/ui/Select';
import { Modal } from '../../../components/ui/Modal';
import { Textarea } from '../../../components/ui/Textarea';
import { mockUsers, User } from '../../data/mockData';

interface PendingLecturer extends User {
  applicationDate: string;
  qualifications: string[];
  experience: string;
  motivation: string;
  documents: {
    cv: string;
    certificates: string[];
    portfolio?: string;
  };
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewDate?: string;
  reviewNotes?: string;
}

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedLecturer, setSelectedLecturer] = useState<PendingLecturer | null>(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showLecturerReview, setShowLecturerReview] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject'>('approve');
  const [reviewNotes, setReviewNotes] = useState('');

  // Mock pending lecturer applications
  const pendingLecturers: PendingLecturer[] = [
    {
      id: 'pending-1',
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@email.com',
      role: 'lecturer',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20doctor%20portrait%20academic%20setting&image_size=square',
      applicationDate: '2024-01-15',
      qualifications: ['PhD in Computer Science', 'MSc in Software Engineering', 'BSc in Mathematics'],
      experience: '8 years of teaching experience at university level, 5 years in industry as senior software engineer',
      motivation: 'Passionate about sharing knowledge and helping students develop practical programming skills',
      documents: {
        cv: 'sarah_wilson_cv.pdf',
        certificates: ['phd_certificate.pdf', 'teaching_certification.pdf'],
        portfolio: 'https://sarahwilson.dev'
      },
      status: 'pending',
    },
    {
      id: 'pending-2',
      name: 'Prof. Michael Chen',
      email: 'michael.chen@email.com',
      role: 'lecturer',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20asian%20man%20professor%20academic%20portrait&image_size=square',
      applicationDate: '2024-01-12',
      qualifications: ['PhD in Data Science', 'MSc in Statistics', 'BSc in Computer Science'],
      experience: '12 years of academic experience, published 50+ research papers, former industry consultant',
      motivation: 'Dedicated to advancing data science education and research collaboration',
      documents: {
        cv: 'michael_chen_cv.pdf',
        certificates: ['phd_certificate.pdf', 'research_awards.pdf'],
      },
      status: 'under_review',
      reviewedBy: 'admin-1',
      reviewDate: '2024-01-14'
    },
    {
      id: 'pending-3',
      name: 'Dr. Emily Rodriguez',
      email: 'emily.rodriguez@email.com',
      role: 'lecturer',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20latina%20woman%20doctor%20academic%20portrait&image_size=square',
      applicationDate: '2024-01-10',
      qualifications: ['PhD in Machine Learning', 'MSc in Artificial Intelligence'],
      experience: '6 years teaching experience, 4 years at Google AI, multiple ML publications',
      motivation: 'Excited to teach next generation of AI engineers and researchers',
      documents: {
        cv: 'emily_rodriguez_cv.pdf',
        certificates: ['phd_certificate.pdf', 'google_certification.pdf'],
        portfolio: 'https://emilyrodriguez.ai'
      },
      status: 'approved',
      reviewedBy: 'admin-1',
      reviewDate: '2024-01-13',
      reviewNotes: 'Excellent qualifications and industry experience. Approved for immediate onboarding.'
    }
  ];

  // Filter users
  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Filter pending lecturers
  const filteredLecturers = pendingLecturers.filter(lecturer => {
    const matchesSearch = lecturer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lecturer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lecturer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUserAction = (action: string, user: User) => {
    switch (action) {
      case 'view':
        setSelectedUser(user);
        setShowUserDetails(true);
        break;
      case 'suspend':
        console.log('Suspend user:', user.id);
        break;
      case 'activate':
        console.log('Activate user:', user.id);
        break;
      case 'delete':
        console.log('Delete user:', user.id);
        break;
    }
  };

  const handleLecturerAction = (action: string, lecturer: PendingLecturer) => {
    switch (action) {
      case 'review':
        setSelectedLecturer(lecturer);
        setShowLecturerReview(true);
        break;
      case 'approve':
        setSelectedLecturer(lecturer);
        setApprovalAction('approve');
        setShowApprovalModal(true);
        break;
      case 'reject':
        setSelectedLecturer(lecturer);
        setApprovalAction('reject');
        setShowApprovalModal(true);
        break;
    }
  };

  const handleApprovalSubmit = () => {
    if (selectedLecturer) {
      console.log(`${approvalAction} lecturer:`, selectedLecturer.id, 'Notes:', reviewNotes);
      setShowApprovalModal(false);
      setReviewNotes('');
      setSelectedLecturer(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'under_review':
        return <Badge variant="secondary">Under Review</Badge>;
      case 'approved':
        return <Badge variant="success">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge variant="destructive">Admin</Badge>;
      case 'lecturer':
        return <Badge variant="primary">Lecturer</Badge>;
      case 'student':
        return <Badge variant="secondary">Student</Badge>;
      default:
        return <Badge variant="secondary">{role}</Badge>;
    }
  };

  const userStats = {
    total: mockUsers.length,
    students: mockUsers.filter(u => u.role === 'student').length,
    lecturers: mockUsers.filter(u => u.role === 'lecturer').length,
    admins: mockUsers.filter(u => u.role === 'admin').length,
    pendingApprovals: pendingLecturers.filter(l => l.status === 'pending').length
  };

  return (
    <Layout>
      <Header title="User Management" />
      <Container>
        {/* Stats Overview */}
        <Grid cols={5} gap={6} className="mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.total}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <UserCheck className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Students</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.students}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <GraduationCap className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Lecturers</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.lecturers}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Admins</p>
                <p className="text-2xl font-bold text-gray-900">{userStats.admins}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <UserX className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                <p className="text-2xl font-bold text-orange-600">{userStats.pendingApprovals}</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </Card>
        </Grid>

        {/* Lecturer Approval Queue */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Lecturer Approval Queue</h3>
              <p className="text-sm text-gray-600">Review and approve lecturer applications</p>
            </div>
            <div className="flex items-center gap-4">
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
                placeholder="Filter by status"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="under_review">Under Review</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredLecturers.map((lecturer) => (
              <div key={lecturer.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <img
                    src={lecturer.avatar}
                    alt={lecturer.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-gray-900">{lecturer.name}</h4>
                    <p className="text-sm text-gray-600">{lecturer.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        Applied {new Date(lecturer.applicationDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {lecturer.qualifications[0]}
                    </div>
                    <div className="text-xs text-gray-600">
                      +{lecturer.qualifications.length - 1} more qualifications
                    </div>
                  </div>
                  
                  {getStatusBadge(lecturer.status)}
                  
                  <Dropdown
                    trigger={
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    }
                  >
                    <div className="py-1">
                      <button
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => handleLecturerAction('review', lecturer)}
                      >
                        <Eye className="w-4 h-4" />
                        Review Application
                      </button>
                      {lecturer.status === 'pending' && (
                        <>
                          <button
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-green-700 hover:bg-gray-100"
                            onClick={() => handleLecturerAction('approve', lecturer)}
                          >
                            <Check className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-700 hover:bg-gray-100"
                            onClick={() => handleLecturerAction('reject', lecturer)}
                          >
                            <X className="w-4 h-4" />
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </Dropdown>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* User Management */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">All Users</h3>
              <p className="text-sm text-gray-600">Manage existing users and their permissions</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select
                value={roleFilter}
                onValueChange={setRoleFilter}
                placeholder="Filter by role"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="lecturer">Lecturers</option>
                <option value="admin">Admins</option>
              </Select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">User</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Role</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">Joined</th>
                  <th className="text-right py-3 px-4 font-medium text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-600">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {getRoleBadge(user.role)}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="success">Active</Badge>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-600">
                        {new Date().toLocaleDateString()}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Dropdown
                        trigger={
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        }
                      >
                        <div className="py-1">
                          <button
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => handleUserAction('view', user)}
                          >
                            <Eye className="w-4 h-4" />
                            View Details
                          </button>
                          <button
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-orange-700 hover:bg-gray-100"
                            onClick={() => handleUserAction('suspend', user)}
                          >
                            <AlertTriangle className="w-4 h-4" />
                            Suspend
                          </button>
                          <button
                            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-700 hover:bg-gray-100"
                            onClick={() => handleUserAction('delete', user)}
                          >
                            <UserX className="w-4 h-4" />
                            Delete
                          </button>
                        </div>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* User Details Modal */}
        <Modal
          isOpen={showUserDetails}
          onClose={() => setShowUserDetails(false)}
          title="User Details"
        >
          {selectedUser && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={selectedUser.avatar}
                  alt={selectedUser.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedUser.name}</h4>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  {getRoleBadge(selectedUser.role)}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    {selectedUser.email}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase className="w-4 h-4" />
                    {selectedUser.role}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowUserDetails(false)}>
                  Close
                </Button>
                <Button variant="primary">
                  Edit User
                </Button>
              </div>
            </div>
          )}
        </Modal>

        {/* Lecturer Review Modal */}
        <Modal
          isOpen={showLecturerReview}
          onClose={() => setShowLecturerReview(false)}
          title="Lecturer Application Review"
          size="lg"
        >
          {selectedLecturer && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={selectedLecturer.avatar}
                  alt={selectedLecturer.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedLecturer.name}</h4>
                  <p className="text-gray-600">{selectedLecturer.email}</p>
                  {getStatusBadge(selectedLecturer.status)}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Qualifications</h5>
                  <ul className="space-y-1">
                    {selectedLecturer.qualifications.map((qual, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        {qual}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Documents</h5>
                  <div className="space-y-2">
                    <div className="text-sm text-blue-600 hover:underline cursor-pointer">
                      📄 {selectedLecturer.documents.cv}
                    </div>
                    {selectedLecturer.documents.certificates.map((cert, index) => (
                      <div key={index} className="text-sm text-blue-600 hover:underline cursor-pointer">
                        📜 {cert}
                      </div>
                    ))}
                    {selectedLecturer.documents.portfolio && (
                      <div className="text-sm text-blue-600 hover:underline cursor-pointer">
                        🌐 Portfolio
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Experience</h5>
                <p className="text-sm text-gray-600">{selectedLecturer.experience}</p>
              </div>
              
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Motivation</h5>
                <p className="text-sm text-gray-600">{selectedLecturer.motivation}</p>
              </div>
              
              {selectedLecturer.reviewNotes && (
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Review Notes</h5>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {selectedLecturer.reviewNotes}
                  </p>
                </div>
              )}
              
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowLecturerReview(false)}>
                  Close
                </Button>
                {selectedLecturer.status === 'pending' && (
                  <>
                    <Button 
                      variant="destructive"
                      onClick={() => {
                        setApprovalAction('reject');
                        setShowLecturerReview(false);
                        setShowApprovalModal(true);
                      }}
                    >
                      Reject
                    </Button>
                    <Button 
                      variant="primary"
                      onClick={() => {
                        setApprovalAction('approve');
                        setShowLecturerReview(false);
                        setShowApprovalModal(true);
                      }}
                    >
                      Approve
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </Modal>

        {/* Approval Modal */}
        <Modal
          isOpen={showApprovalModal}
          onClose={() => setShowApprovalModal(false)}
          title={`${approvalAction === 'approve' ? 'Approve' : 'Reject'} Lecturer Application`}
        >
          {selectedLecturer && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedLecturer.avatar}
                  alt={selectedLecturer.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{selectedLecturer.name}</h4>
                  <p className="text-sm text-gray-600">{selectedLecturer.email}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review Notes {approvalAction === 'reject' ? '(Required)' : '(Optional)'}
                </label>
                <Textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder={`Add notes about your ${approvalAction} decision...`}
                  rows={4}
                />
              </div>
              
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowApprovalModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant={approvalAction === 'approve' ? 'primary' : 'destructive'}
                  onClick={handleApprovalSubmit}
                  disabled={approvalAction === 'reject' && !reviewNotes.trim()}
                >
                  {approvalAction === 'approve' ? 'Approve Application' : 'Reject Application'}
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </Container>
    </Layout>
  );
};

export default UserManagement;