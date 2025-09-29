'use client'

import { useState } from 'react'
import { 
  MessageCircle,
  Send,
  Bot,
  User,
  Sparkles,
  FileText,
  BookOpen,
  Users,
  BarChart3,
  Lightbulb,
  Clock,
  Download,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  Settings,
  Mic,
  Paperclip,
  Image,
  Video,
  Plus,
  X,
  ChevronDown,
  Search,
  Filter,
  Star,
  Bookmark,
  Share2,
  Edit3,
  Trash2,
  MoreVertical,
  Zap,
  Target,
  TrendingUp,
  Calendar,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react'

// Mock data for chat history
const chatHistory = [
  {
    id: 1,
    title: 'Quiz Generation for Data Structures',
    date: '2024-01-16',
    messages: 12,
    type: 'quiz',
    course: 'CS301',
    preview: 'Generated 10 multiple choice questions about binary trees...'
  },
  {
    id: 2,
    title: 'Lesson Plan: Machine Learning Intro',
    date: '2024-01-15',
    messages: 8,
    type: 'lesson',
    course: 'CS405',
    preview: 'Created comprehensive lesson plan with learning objectives...'
  },
  {
    id: 3,
    title: 'Student Performance Analysis',
    date: '2024-01-14',
    messages: 15,
    type: 'analysis',
    course: 'CS250',
    preview: 'Analyzed student performance patterns and provided recommendations...'
  },
  {
    id: 4,
    title: 'Assignment Rubric Creation',
    date: '2024-01-13',
    messages: 6,
    type: 'rubric',
    course: 'CS301',
    preview: 'Developed detailed grading rubric for programming assignment...'
  }
]

// Mock conversation data
const currentConversation = [
  {
    id: 1,
    type: 'user',
    content: 'Can you help me create a quiz for my Data Structures course on binary trees?',
    timestamp: '10:30 AM'
  },
  {
    id: 2,
    type: 'assistant',
    content: 'I\'d be happy to help you create a quiz on binary trees! Let me generate some questions covering key concepts like tree traversal, insertion, deletion, and properties of binary trees.',
    timestamp: '10:31 AM'
  },
  {
    id: 3,
    type: 'assistant',
    content: 'Here are 5 multiple choice questions for your binary trees quiz:\n\n**Question 1:** What is the maximum number of nodes at level k in a binary tree?\na) 2^k\nb) 2^(k-1)\nc) 2^(k+1)\nd) k^2\n\n**Question 2:** Which traversal method visits the root node first?\na) Inorder\nb) Preorder\nc) Postorder\nd) Level order\n\n**Question 3:** What is the height of a binary tree with only one node?\na) 0\nb) 1\nc) -1\nd) Undefined\n\n**Question 4:** In a complete binary tree with n nodes, what is the maximum height?\na) log₂(n)\nb) n\nc) n-1\nd) ⌊log₂(n)⌋\n\n**Question 5:** Which operation is NOT typically supported by a binary search tree?\na) Search\nb) Insert\nc) Delete\nd) Merge\n\nWould you like me to add more questions or modify any of these?',
    timestamp: '10:32 AM',
    actions: ['copy', 'download', 'edit']
  },
  {
    id: 4,
    type: 'user',
    content: 'These look great! Can you also create some short answer questions?',
    timestamp: '10:35 AM'
  },
  {
    id: 5,
    type: 'assistant',
    content: 'Absolutely! Here are some short answer questions to complement the multiple choice ones:\n\n**Short Answer Questions:**\n\n1. **Explain the difference between a complete binary tree and a full binary tree. Provide examples.**\n\n2. **Describe the steps to delete a node with two children from a binary search tree.**\n\n3. **What are the time complexities for search, insertion, and deletion operations in a balanced binary search tree? Explain why.**\n\n4. **Write pseudocode for an inorder traversal of a binary tree using recursion.**\n\n5. **Explain how you would determine if a binary tree is a valid binary search tree.**\n\nThese questions test deeper understanding and require students to explain concepts rather than just recognize them. Would you like me to create a grading rubric for these questions as well?',
    timestamp: '10:36 AM',
    actions: ['copy', 'download', 'edit']
  }
]

// AI Tools/Templates
const aiTools = [
  {
    id: 1,
    name: 'Quiz Generator',
    description: 'Create multiple choice, short answer, and coding questions',
    icon: FileText,
    color: 'bg-blue-100 text-blue-600',
    category: 'Assessment'
  },
  {
    id: 2,
    name: 'Lesson Planner',
    description: 'Generate comprehensive lesson plans with objectives',
    icon: BookOpen,
    color: 'bg-green-100 text-green-600',
    category: 'Planning'
  },
  {
    id: 3,
    name: 'Rubric Creator',
    description: 'Build detailed grading rubrics for assignments',
    icon: BarChart3,
    color: 'bg-purple-100 text-purple-600',
    category: 'Assessment'
  },
  {
    id: 4,
    name: 'Student Analytics',
    description: 'Analyze student performance and engagement',
    icon: TrendingUp,
    color: 'bg-orange-100 text-orange-600',
    category: 'Analytics'
  },
  {
    id: 5,
    name: 'Content Summarizer',
    description: 'Summarize long texts and research papers',
    icon: Lightbulb,
    color: 'bg-yellow-100 text-yellow-600',
    category: 'Content'
  },
  {
    id: 6,
    name: 'Discussion Prompts',
    description: 'Generate engaging discussion questions',
    icon: Users,
    color: 'bg-pink-100 text-pink-600',
    category: 'Engagement'
  }
]

// Quick actions
const quickActions = [
  { id: 1, text: 'Create a quiz for my next class', icon: FileText },
  { id: 2, text: 'Generate lesson plan outline', icon: BookOpen },
  { id: 3, text: 'Analyze student performance data', icon: BarChart3 },
  { id: 4, text: 'Create grading rubric', icon: Target },
  { id: 5, text: 'Suggest discussion topics', icon: Users },
  { id: 6, text: 'Help with course planning', icon: Calendar }
]

export default function LecturerChatbot() {
  const [message, setMessage] = useState('')
  const [selectedChat, setSelectedChat] = useState(chatHistory[0])
  const [showNewChat, setShowNewChat] = useState(false)
  const [selectedTool, setSelectedTool] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  const filteredTools = aiTools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === 'all' || tool.category.toLowerCase() === filterCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const categories = ['all', ...Array.from(new Set(aiTools.map(tool => tool.category)))]

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage('')
    }
  }

  const handleQuickAction = (action: string) => {
    setMessage(action)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return FileText
      case 'lesson': return BookOpen
      case 'analysis': return BarChart3
      case 'rubric': return Target
      default: return MessageCircle
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'quiz': return 'bg-blue-100 text-blue-600'
      case 'lesson': return 'bg-green-100 text-green-600'
      case 'analysis': return 'bg-purple-100 text-purple-600'
      case 'rubric': return 'bg-orange-100 text-orange-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Chat History */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Bot className="h-6 w-6 text-blue-600" />
              AI Teaching Assistant
            </h2>
            <button 
              onClick={() => setShowNewChat(true)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {chatHistory.map((chat) => {
              const TypeIcon = getTypeIcon(chat.type)
              
              return (
                <div
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
                    selectedChat.id === chat.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${getTypeColor(chat.type)}`}>
                      <TypeIcon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 text-sm line-clamp-1">{chat.title}</h3>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1">{chat.preview}</p>
                      <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                        <span>{chat.date}</span>
                        <span>•</span>
                        <span>{chat.messages} messages</span>
                        <span>•</span>
                        <span>{chat.course}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* AI Tools Section */}
        <div className="border-t border-gray-200 p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-600" />
            AI Tools
          </h3>
          
          <div className="space-y-2">
            {aiTools.slice(0, 3).map((tool) => {
              const Icon = tool.icon
              
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className="w-full flex items-center gap-3 p-2 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className={`h-6 w-6 rounded flex items-center justify-center ${tool.color}`}>
                    <Icon className="h-3 w-3" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{tool.name}</p>
                    <p className="text-xs text-gray-500 line-clamp-1">{tool.description}</p>
                  </div>
                </button>
              )
            })}
          </div>
          
          <button className="w-full mt-3 px-3 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
            View All Tools
          </button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${getTypeColor(selectedChat.type)}`}>
                {(() => {
                  const TypeIcon = getTypeIcon(selectedChat.type)
                  return <TypeIcon className="h-5 w-5" />
                })()}
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">{selectedChat.title}</h1>
                <p className="text-sm text-gray-500">{selectedChat.course} • {selectedChat.messages} messages</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bookmark className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {currentConversation.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.type === 'assistant' && (
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
              )}
              
              <div className={`max-w-3xl ${msg.type === 'user' ? 'order-1' : ''}`}>
                <div className={`p-4 rounded-lg ${
                  msg.type === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white border border-gray-200'
                }`}>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  
                  {msg.actions && (
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-100">
                      <button className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded transition-colors">
                        <Copy className="h-3 w-3" />
                        Copy
                      </button>
                      <button className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded transition-colors">
                        <Download className="h-3 w-3" />
                        Export
                      </button>
                      <button className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded transition-colors">
                        <Edit3 className="h-3 w-3" />
                        Edit
                      </button>
                      <div className="flex items-center gap-1 ml-auto">
                        <button className="p-1 text-gray-400 hover:text-green-600 transition-colors">
                          <ThumbsUp className="h-3 w-3" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                          <ThumbsDown className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className={`text-xs text-gray-500 mt-1 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>
              
              {msg.type === 'user' && (
                <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Quick Actions</h3>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => {
                const Icon = action.icon
                
                return (
                  <button
                    key={action.id}
                    onClick={() => handleQuickAction(action.text)}
                    className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    {action.text}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Message Input */}
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <div className="relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask me anything about teaching, course planning, student assessment..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
                
                <div className="absolute bottom-3 right-3 flex items-center gap-1">
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <Paperclip className="h-4 w-4" />
                  </button>
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <Mic className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                <span>Press Enter to send, Shift+Enter for new line</span>
                <span>{message.length}/2000</span>
              </div>
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!message.trim()}
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Tools Modal */}
      {selectedTool && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-medium text-gray-900 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-blue-600" />
                AI Teaching Tools
              </h3>
              <button 
                onClick={() => setSelectedTool(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTools.map((tool) => {
                const Icon = tool.icon
                
                return (
                  <div key={tool.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${tool.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{tool.name}</h4>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{tool.category}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-4">{tool.description}</p>
                    
                    <button className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors">
                      Use Tool
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* New Chat Modal */}
      {showNewChat && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-medium text-gray-900">Start New Conversation</h3>
              <button 
                onClick={() => setShowNewChat(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Conversation Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter conversation title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course (Optional)</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select course</option>
                  <option value="CS301">CS301 - Data Structures</option>
                  <option value="CS405">CS405 - Machine Learning</option>
                  <option value="CS250">CS250 - Web Development</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="general">General Discussion</option>
                  <option value="quiz">Quiz Creation</option>
                  <option value="lesson">Lesson Planning</option>
                  <option value="analysis">Student Analysis</option>
                  <option value="rubric">Rubric Creation</option>
                </select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowNewChat(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Start Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}