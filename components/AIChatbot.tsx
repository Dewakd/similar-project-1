'use client'

import { useState, useRef, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Minimize2, 
  Maximize2, 
  X, 
  BookOpen, 
  HelpCircle, 
  Clock, 
  Lightbulb, 
  FileText, 
  Video, 
  Brain, 
  Target, 
  Loader2
} from 'lucide-react'

interface Message {
  id: string
  content: string
  sender: 'user' | 'ai'
  timestamp: Date
  type?: 'text' | 'suggestion' | 'resource'
  metadata?: {
    courseId?: string
    unitId?: string
    resourceType?: string
    confidence?: number
  }
}

interface AIChatbotProps {
  courseId?: string
  unitId?: string
  studentId?: string
  context?: 'course' | 'unit' | 'assignment' | 'quiz' | 'general'
}

// Mock conversation data based on ERD structure
const mockConversations: Message[] = [
  {
    id: 'msg_001',
    content: 'Hello! I\'m your AI learning assistant. I can help you with course content, assignments, study tips, and answer questions about your learning progress. How can I assist you today?',
    sender: 'ai',
    timestamp: new Date('2024-01-23T10:00:00Z'),
    type: 'text'
  }
]

// Mock suggested questions based on context
const suggestedQuestions = {
  course: [
    'What topics will be covered in this course?',
    'How is this course structured?',
    'What are the prerequisites for this course?',
    'How long will it take to complete this course?'
  ],
  unit: [
    'Can you explain the key concepts in this unit?',
    'What should I focus on while studying this unit?',
    'Are there any practice exercises for this topic?',
    'How does this unit relate to previous ones?'
  ],
  assignment: [
    'What are the requirements for this assignment?',
    'Can you give me tips for completing this assignment?',
    'What format should my submission be in?',
    'How will this assignment be graded?'
  ],
  quiz: [
    'What topics will be covered in this quiz?',
    'How should I prepare for this quiz?',
    'What type of questions can I expect?',
    'How much time do I have for the quiz?'
  ],
  general: [
    'How can I improve my study habits?',
    'What resources are available to help me learn?',
    'How can I track my progress?',
    'Can you recommend a study schedule?'
  ]
}

// Mock AI responses based on common student queries
const mockAIResponses = {
  'course structure': 'This course is organized into 12 sequential learning units. Each unit builds upon the previous one, starting with basic concepts and progressing to more advanced topics. You\'ll encounter a mix of text content, videos, assignments, and quizzes throughout the course.',
  'study tips': 'Here are some effective study strategies: 1) Review the unit content thoroughly before attempting assignments, 2) Take notes while watching videos, 3) Practice coding examples yourself, 4) Don\'t hesitate to revisit previous units if you need clarification, 5) Use the flashcards feature for key concepts.',
  'assignment help': 'For assignments, make sure to: 1) Read the requirements carefully, 2) Plan your approach before coding, 3) Test your code thoroughly, 4) Comment your code for clarity, 5) Submit before the deadline. If you\'re stuck, try breaking the problem into smaller parts.',
  'progress tracking': 'You can track your progress in several ways: 1) Check your course dashboard for overall completion percentage, 2) Review individual unit scores, 3) Monitor assignment grades, 4) Use the analytics section to see time spent learning, 5) Set personal goals and milestones.',
  'quiz preparation': 'To prepare for quizzes: 1) Review all unit content and notes, 2) Practice with any available sample questions, 3) Focus on key concepts highlighted in the unit, 4) Time yourself during practice, 5) Ensure you understand the material rather than just memorizing.',
  'default': 'I understand you\'re looking for help with your studies. Could you be more specific about what you\'d like to know? I can assist with course content, assignments, study strategies, or any other learning-related questions.'
}

export default function AIChatbot({ 
  courseId, 
  unitId, 
  studentId, 
  context = 'general' 
}: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>(mockConversations)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('course') || lowerMessage.includes('structure') || lowerMessage.includes('organize')) {
      return mockAIResponses['course structure']
    } else if (lowerMessage.includes('study') || lowerMessage.includes('learn') || lowerMessage.includes('tip')) {
      return mockAIResponses['study tips']
    } else if (lowerMessage.includes('assignment') || lowerMessage.includes('homework') || lowerMessage.includes('submit')) {
      return mockAIResponses['assignment help']
    } else if (lowerMessage.includes('progress') || lowerMessage.includes('track') || lowerMessage.includes('score')) {
      return mockAIResponses['progress tracking']
    } else if (lowerMessage.includes('quiz') || lowerMessage.includes('test') || lowerMessage.includes('exam')) {
      return mockAIResponses['quiz preparation']
    } else {
      return mockAIResponses['default']
    }
  }

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || inputValue.trim()
    if (!content) return

    // Add user message
    const userMessage: Message = {
      id: `msg_${Date.now()}_user`,
      content,
      sender: 'user',
      timestamp: new Date(),
      type: 'text',
      metadata: { courseId, unitId }
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)
    setShowSuggestions(false)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: `msg_${Date.now()}_ai`,
        content: generateAIResponse(content),
        sender: 'ai',
        timestamp: new Date(),
        type: 'text',
        metadata: { 
          courseId, 
          unitId, 
          confidence: Math.random() * 0.3 + 0.7 // Mock confidence score
        }
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 2000) // Random delay between 1-3 seconds
  }

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const getContextIcon = () => {
    switch (context) {
      case 'course': return <BookOpen className="h-4 w-4" />
      case 'unit': return <FileText className="h-4 w-4" />
      case 'assignment': return <Target className="h-4 w-4" />
      case 'quiz': return <Brain className="h-4 w-4" />
      default: return <HelpCircle className="h-4 w-4" />
    }
  }

  const getContextLabel = () => {
    switch (context) {
      case 'course': return 'Course Assistant'
      case 'unit': return 'Unit Helper'
      case 'assignment': return 'Assignment Guide'
      case 'quiz': return 'Quiz Prep'
      default: return 'Learning Assistant'
    }
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all duration-200"
          size="lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
        {messages.length > 1 && (
          <Badge 
            className="absolute -top-2 -left-2 bg-red-500 text-white"
            variant="default"
          >
            {messages.length - 1}
          </Badge>
        )}
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`transition-all duration-300 shadow-xl ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}>
        {/* Header */}
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg">{getContextLabel()}</CardTitle>
              </div>
              <div className="flex items-center space-x-1">
                {getContextIcon()}
                <Badge variant="secondary" className="text-xs">
                  {context}
                </Badge>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="flex flex-col h-full p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-2 ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.sender === 'ai' && (
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                  )}
                  
                  <div className={`max-w-[80%] ${
                    message.sender === 'user' ? 'order-first' : ''
                  }`}>
                    <div className={`rounded-lg px-3 py-2 ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-gray-500">
                        {formatTime(message.timestamp)}
                      </span>
                      {message.metadata?.confidence && (
                        <Badge variant="outline" className="text-xs">
                          {Math.round(message.metadata.confidence * 100)}% confident
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {message.sender === 'user' && (
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-600" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Bot className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-lg px-3 py-2">
                    <div className="flex items-center space-x-1">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span className="text-sm text-gray-600">AI is typing...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {showSuggestions && messages.length === 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-600 mb-2">Suggested questions:</p>
                <div className="space-y-1">
                  {suggestedQuestions[context].slice(0, 3).map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left text-xs text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded px-2 py-1 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t p-4">
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your learning..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  disabled={isTyping}
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isTyping}
                  size="sm"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">
                  Press Enter to send
                </span>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <Lightbulb className="h-3 w-3" />
                  <span>AI-powered learning assistant</span>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}

// Context-aware chatbot hook for easy integration
export function useAIChatbot(context: AIChatbotProps['context'], metadata?: {
  courseId?: string
  unitId?: string
  assignmentId?: string
  quizId?: string
}) {
  const [isActive, setIsActive] = useState(false)
  
  const openChatbot = () => setIsActive(true)
  const closeChatbot = () => setIsActive(false)
  
  return {
    isActive,
    openChatbot,
    closeChatbot,
    ChatbotComponent: () => (
      <AIChatbot
        context={context}
        courseId={metadata?.courseId}
        unitId={metadata?.unitId}
        studentId="student_001" // This would come from auth context
      />
    )
  }
}