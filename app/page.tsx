'use client'

import Link from 'next/link'
import { Button, Card, CardContent } from '@/components/ui'
import { 
  Settings, 
  BookOpen, 
  GraduationCap, 
  Users, 
  FileText, 
  MessageSquare,
  Shield,
  Award,
  Clock
} from 'lucide-react'

export default function HomePage() {
  const userRoles = [
    {
      title: 'Admin',
      description: 'Manage the entire system, users, and course assignments',
      icon: Settings,
      href: '/admin',
      color: 'bg-blue-600 hover:bg-blue-700',
      features: [
        'User Management',
        'Enrollment Verification',
        'Course Management',
        'System Analytics'
      ]
    },
    {
      title: 'Lecturer',
      description: 'Create content and manage assigned students',
      icon: BookOpen,
      href: '/lecturer',
      color: 'bg-green-600 hover:bg-green-700',
      features: [
        'Content Management',
        'Student Oversight',
        'Course Materials',
        'Progress Tracking'
      ]
    },
    {
      title: 'Student',
      description: 'Access courses and learning materials',
      icon: GraduationCap,
      href: '/student',
      color: 'bg-purple-600 hover:bg-purple-700',
      features: [
        'Course Catalog',
        'Learning Materials',
        'AI Chatbot',
        'Progress Tracking'
      ]
    }
  ]

  const systemFeatures = [
    {
      icon: Users,
      title: 'User Management',
      description: 'Comprehensive user roles and permissions system'
    },
    {
      icon: FileText,
      title: 'Content Management',
      description: 'Upload and organize course materials and resources'
    },
    {
      icon: MessageSquare,
      title: 'AI-Powered Learning',
      description: 'Interactive chatbot for personalized learning assistance'
    },
    {
      icon: Shield,
      title: 'Secure Access',
      description: 'Role-based authentication and authorization'
    },
    {
      icon: Award,
      title: 'Progress Tracking',
      description: 'Monitor student progress and performance analytics'
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Live notifications and status updates'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">
                Learning Management System
              </h1>
            </div>
            <div className="flex space-x-4">
              <Button variant="outline" size="sm">
                Documentation
              </Button>
              <Button size="sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to the
            <span className="text-blue-600 block">Learning Management System</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            A comprehensive platform designed for administrators, lecturers, and students 
            to manage courses, content, and learning experiences seamlessly.
          </p>
          
          {/* User Role Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {userRoles.map((role) => {
              const IconComponent = role.icon
              return (
                <Card key={role.title} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="text-center p-8">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${role.color} mb-6`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {role.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {role.description}
                    </p>
                    <ul className="text-sm text-gray-500 mb-8 space-y-2">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center justify-center">
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={role.href}>
                      <Button className={`w-full ${role.color}`}>
                        Enter as {role.title}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to create, manage, and deliver exceptional learning experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {systemFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100">
                      <IconComponent className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Choose your role above to access the learning management system and begin your journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admin">
              <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-50 border-white">
                Admin Dashboard
              </Button>
            </Link>
            <Link href="/lecturer">
              <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-50 border-white">
                Lecturer Portal
              </Button>
            </Link>
            <Link href="/student">
              <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-50 border-white">
                Student Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center mb-4">
                <GraduationCap className="h-8 w-8 text-blue-400 mr-3" />
                <span className="text-xl font-bold">LMS Platform</span>
              </div>
              <p className="text-gray-400 mb-4">
                Empowering education through technology. A comprehensive learning management 
                system designed for modern educational institutions.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/admin" className="hover:text-white transition-colors">Admin Portal</Link></li>
                <li><Link href="/lecturer" className="hover:text-white transition-colors">Lecturer Portal</Link></li>
                <li><Link href="/student" className="hover:text-white transition-colors">Student Portal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Learning Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}