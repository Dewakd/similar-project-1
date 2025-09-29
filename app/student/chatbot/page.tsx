'use client'

import React, { useState, useEffect } from 'react'
import { 
  MessageSquare,
  Send,
  CreditCard,
  BookOpen,
  MoreHorizontal,
  Plus,
  Bookmark,
  Share,
  Settings,
  Minimize2,
  Maximize2,
  X,
  ChevronDown,
  Search,
  Check,
  Brain,
  FileText,
  Lightbulb,
  Zap,
  Users,
  Calendar,
  Clock,
  Filter,
  SortAsc,
  Eye,
  Download,
  Share2,
  Star,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Volume2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Maximize,
  Minimize,
  HelpCircle,
  User,
  LogOut,
  Bell,
  Home,
  BarChart3,
  Target,
  Award,
  TrendingUp,
  Activity,
  PieChart,
  LineChart,
  BarChart,
  Layers,
  Grid,
  List,
  Map,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  Tag,
  Folder,
  Archive,
  Trash2,
  Edit,
  Copy,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  Info,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Wifi,
  WifiOff,
  Battery,
  BatteryLow,
  Signal,
  SignalLow,
  Volume,
  VolumeX,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  Video,
  VideoOff,
  Phone,
  PhoneOff,
  Mail,
  MessageCircle,
  Headphones,
  Speaker,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Server,
  Database,
  Cloud,
  CloudOff,
  Upload,
  DownloadCloud,
  Link,
  Unlink,
  Lock,
  Unlock,
  Shield,
  ShieldOff,
  Key,
  Fingerprint,
  DollarSign,
  Euro,
  PoundSterling,
  Bitcoin,
  Banknote,
  Wallet,
  ShoppingCart,
  ShoppingBag,
  Package,
  Truck,
  MapPin,
  Navigation,
  Compass,
  Globe,
  Wifi as WifiIcon,
  Bluetooth,
  Usb,
  HardDrive,
  Cpu,
  Zap as ZapIcon,
  Battery as BatteryIcon,
  Power,
   PowerOff
} from 'lucide-react'

interface ChatMessage {
  id: number
  type: 'user' | 'ai'
  content: string
  timestamp: Date
}

interface GeneratedContent {
  id: number
  type: 'flashcard' | 'quiz'
  title: string
  source: string
  timestamp: string
}

interface TemplateQuestion {
  id: number
  text: string
  category: string
}

interface Course {
  id: number
  title: string
  learningPoints: string[]
}

interface LearningPoint {
  id: number
  title: string
  courseId: number
}

// Flashcard Component
const FlashcardComponent = ({ flashcard }: { flashcard: any }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  
  return (
    <div 
      className="relative h-72 cursor-pointer w-full"
      style={{ perspective: '1000px' }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div 
        className="absolute inset-0 w-full h-full transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Front of card */}
        <div 
          className="absolute inset-0 w-full h-full bg-blue-50 border-2 border-blue-200 rounded-lg p-8 flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-center max-w-full overflow-hidden">
            <div className="text-lg font-medium text-blue-900 mb-6 leading-relaxed break-words">{flashcard.question}</div>
            <div className="text-sm text-blue-600">Click to reveal answer</div>
          </div>
        </div>
        
        {/* Back of card */}
        <div 
          className="absolute inset-0 w-full h-full bg-green-50 border-2 border-green-200 rounded-lg p-8 flex items-center justify-center"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <div className="text-center max-w-full overflow-hidden">
            <div className="text-lg font-medium text-green-900 mb-6 leading-relaxed break-words">{flashcard.answer}</div>
            <div className="text-sm text-green-600">Click to see question</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Quiz Question Component
const QuizQuestionComponent = ({ question, questionIndex }: { question: any, questionIndex: number }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  
  const handleOptionSelect = (option: string) => {
    setSelectedOption(option)
    setShowAnswer(true)
  }
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <div className="flex items-start space-x-3 mb-3">
        <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-medium text-purple-600">{questionIndex + 1}</span>
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-gray-900 mb-3">{question.question}</div>
          
          <div className="space-y-2">
            {question.options.map((option: string, optionIndex: number) => {
              const isSelected = selectedOption === option
              const isCorrect = option === question.correctAnswer
              const showCorrectAnswer = showAnswer && isCorrect
              const showIncorrectAnswer = showAnswer && isSelected && !isCorrect
              
              return (
                <button
                  key={optionIndex}
                  onClick={() => handleOptionSelect(option)}
                  disabled={showAnswer}
                  className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                    showCorrectAnswer
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : showIncorrectAnswer
                      ? 'bg-red-50 border-red-200 text-red-800'
                      : isSelected
                      ? 'bg-purple-50 border-purple-200 text-purple-800'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      showCorrectAnswer
                        ? 'border-green-500 bg-green-500'
                        : showIncorrectAnswer
                        ? 'border-red-500 bg-red-500'
                        : isSelected
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-300'
                    }`}>
                      {(showCorrectAnswer || (isSelected && !showAnswer)) && (
                        <Check className="h-2.5 w-2.5 text-white" />
                      )}
                      {showIncorrectAnswer && (
                        <X className="h-2.5 w-2.5 text-white" />
                      )}
                    </div>
                    <span className="text-sm">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>
          
          {showAnswer && (
            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="text-xs font-medium text-blue-800 mb-1">Correct Answer:</div>
              <div className="text-sm text-blue-700">{question.correctAnswer}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ChatbotPage() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([])
  const [selectedLearningPoints, setSelectedLearningPoints] = useState<string[]>([])
  const [showSelectionModal, setShowSelectionModal] = useState(false)
  const [courseSearchTerm, setCourseSearchTerm] = useState('')
  const [learningPointSearchTerm, setLearningPointSearchTerm] = useState('')
  
  // Temporary state for modal selections
  const [tempSelectedCourses, setTempSelectedCourses] = useState<string[]>([])
  const [tempSelectedLearningPoints, setTempSelectedLearningPoints] = useState<string[]>([])
  
  // Template questions state
  const [templateQuestions, setTemplateQuestions] = useState<TemplateQuestion[]>([])
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  
  // Generation loading states
  const [isGeneratingFlashcards, setIsGeneratingFlashcards] = useState(false)
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false)
  
  // Generated content states
  const [generatedFlashcards, setGeneratedFlashcards] = useState<any[]>([])
  const [generatedQuiz, setGeneratedQuiz] = useState<any[]>([])
  
  // Modal states for flashcard and quiz popups
  const [showFlashcardModal, setShowFlashcardModal] = useState(false)
  const [showQuizModal, setShowQuizModal] = useState(false)
  
  // Current index states for pagination
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0)
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0)

  // Generate template questions when selections change
  useEffect(() => {
    generateTemplateQuestions(selectedCourses, selectedLearningPoints)
  }, [selectedCourses, selectedLearningPoints])
  
  const courses: Course[] = [
    {
      id: 1,
      title: 'Sistem Informasi Manajemen Ekowisata Konservasi Mangrove Sungai Pinang',
      learningPoints: ['Introduction to Mangrove Conservation', 'Information System Design', 'Web Application Development', 'Environmental Management']
    },
    {
      id: 2,
      title: 'Database Management Systems',
      learningPoints: ['Database Design', 'SQL Fundamentals', 'Data Modeling', 'Query Optimization']
    },
    {
      id: 3,
      title: 'Web Development Fundamentals',
      learningPoints: ['HTML & CSS', 'JavaScript Basics', 'React Framework', 'API Integration']
    }
  ]
  
  const [messages, setMessages] = useState<ChatMessage[]>([])
  
  // Initialize messages after component mounts to avoid hydration mismatch
  useEffect(() => {
    setMessages([
      {
        id: 1,
        type: 'ai',
        content: 'Sumber tersebut menyajikan artikel jurnal ilmiah yang berfokus pada perancangan Sistem Informasi Manajemen (SIM) Ekowisata melalui pendekatan konservasi mangrove di Nagari Sungai Pinang, Kabupaten Pesisir Selatan. Penelitian ini bertujuan untuk mengatasi berbagai kendala, seperti kurangnya akses informasi dan masalah dalam manajemen penjualan bibit serta pelaporan perkembangan mangrove, dengan menciptakan sebuah aplikasi berbasis web.',
        timestamp: new Date()
      }
    ])
  }, [])
  
  const [newMessage, setNewMessage] = useState('')
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>([
    {
      id: 1,
      type: 'quiz',
      title: 'Mangrove Kuis',
      source: '1 source • 19d ago',
      timestamp: '19d ago'
    },
    {
      id: 2,
      type: 'flashcard',
      title: 'Penelitian Flashcard',
      source: '1 source • 19d ago',
      timestamp: '19d ago'
    }
  ])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: ChatMessage = {
        id: messages.length + 1,
        type: 'user',
        content: newMessage,
        timestamp: new Date()
      }
      
      setMessages([...messages, userMessage])
      setNewMessage('')
      
      // Reset textarea height after sending
      setTimeout(() => {
        const textarea = document.querySelector('textarea') as HTMLTextAreaElement
        if (textarea) {
          textarea.style.height = '48px'
        }
      }, 0)
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: messages.length + 2,
          type: 'ai',
          content: 'Terima kasih atas pertanyaan Anda. Saya akan membantu menganalisis informasi terkait sistem informasi manajemen ekowisata konservasi mangrove.',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiResponse])
      }, 1000)
    }
  }

  // Generate quiz based on selected courses and learning points
  const generateQuiz = async () => {
    if (selectedCourses.length === 0) {
      alert('Please select at least one course first')
      return
    }
    
    setIsGeneratingQuiz(true)
    
    // Simulate generation delay
    setTimeout(() => {
      const selectedCourseNames = selectedCourses.map(courseId => 
        courses.find(c => c.id.toString() === courseId)?.title
      ).filter(Boolean).join(', ')
      
      const topicsText = selectedLearningPoints.length > 0 
        ? ` - ${selectedLearningPoints.join(', ')}`
        : ''
      
      const newQuiz: GeneratedContent = {
        id: generatedContent.length + 1,
        type: 'quiz',
        title: `Quiz: ${selectedCourses.length} Course${selectedCourses.length > 1 ? 's' : ''}${selectedLearningPoints.length > 0 ? ` (${selectedLearningPoints.length} Topics)` : ''}`,
        source: `${selectedCourseNames}${topicsText}`,
        timestamp: 'now'
      }
      
      // Generate sample quiz questions
      const sampleQuiz = [
        {
          question: "What is the main purpose of mangrove conservation?",
          options: ["Tourism development", "Environmental protection", "Economic growth", "Urban planning"],
          correctAnswer: "Environmental protection"
        },
        {
          question: "Which technology is commonly used in web development?",
          options: ["HTML", "CSS", "JavaScript", "All of the above"],
          correctAnswer: "All of the above"
        }
      ]
      
      setGeneratedContent(prev => [newQuiz, ...prev])
      setGeneratedQuiz(sampleQuiz)
      setIsGeneratingQuiz(false)
      
      // Open quiz modal after generation
      setShowQuizModal(true)
    }, 2000)
  }

  // Generate flashcards based on selected courses and learning points
  const generateFlashcards = async () => {
    if (selectedCourses.length === 0) {
      alert('Please select at least one course first')
      return
    }
    
    setIsGeneratingFlashcards(true)
    
    // Simulate generation delay
    setTimeout(() => {
      const selectedCourseNames = selectedCourses.map(courseId => 
        courses.find(c => c.id.toString() === courseId)?.title
      ).filter(Boolean).join(', ')
      
      const topicsText = selectedLearningPoints.length > 0 
        ? ` - ${selectedLearningPoints.join(', ')}`
        : ''
      
      const newFlashcard: GeneratedContent = {
        id: generatedContent.length + 1,
        type: 'flashcard',
        title: `Flashcards: ${selectedCourses.length} Course${selectedCourses.length > 1 ? 's' : ''}${selectedLearningPoints.length > 0 ? ` (${selectedLearningPoints.length} Topics)` : ''}`,
        source: `${selectedCourseNames}${topicsText}`,
        timestamp: 'now'
      }
      
      // Generate sample flashcards
      const sampleFlashcards = [
        {
          question: "What is mangrove ecosystem?",
          answer: "A coastal wetland ecosystem characterized by salt-tolerant trees and shrubs that provide important ecological services including coastal protection and biodiversity conservation."
        },
        {
          question: "What is a Management Information System (MIS)?",
          answer: "A computer-based system that provides managers with the tools to organize, evaluate and efficiently manage departments within an organization."
        }
      ]
      
      setGeneratedContent(prev => [newFlashcard, ...prev])
      setGeneratedFlashcards(sampleFlashcards)
      setIsGeneratingFlashcards(false)
      
      // Open flashcard modal after generation
      setShowFlashcardModal(true)
    }, 2000)
  }

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(courseSearchTerm.toLowerCase())
  )

  // Get learning points for temporary selected courses with course info
  const tempLearningPointsWithCourse = tempSelectedCourses.length > 0
    ? tempSelectedCourses.flatMap(courseId => {
        const course = courses.find(c => c.id.toString() === courseId)
        return course ? course.learningPoints.map(point => ({
          point,
          courseId,
          courseName: course.title
        })) : []
      })
    : []

  // Filter learning points based on search
  const filteredLearningPointsWithCourse = learningPointSearchTerm
    ? tempLearningPointsWithCourse.filter(item => 
        item.point.toLowerCase().includes(learningPointSearchTerm.toLowerCase())
      )
    : tempLearningPointsWithCourse

  // Get just the learning points for backward compatibility
  const tempLearningPoints = tempLearningPointsWithCourse.map(item => item.point)
  const filteredLearningPoints = filteredLearningPointsWithCourse.map(item => item.point)

  const handleCourseSelect = (courseId: string) => {
    setTempSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    )
  }

  const handleLearningPointSelect = (point: string) => {
    setTempSelectedLearningPoints(prev => 
      prev.includes(point) 
        ? prev.filter(p => p !== point)
        : [...prev, point]
    )
  }

  const handleSelectAllCourses = () => {
    setTempSelectedCourses(courses.map(course => course.id.toString()))
  }

  const handleClearAllCourses = () => {
    setTempSelectedCourses([])
    setTempSelectedLearningPoints([])
  }

  const handleSelectAllLearningPoints = () => {
    const learningPoints = tempSelectedCourses.flatMap(courseId => 
      courses.find(c => c.id.toString() === courseId)?.learningPoints || []
    )
    setTempSelectedLearningPoints(learningPoints)
  }

  const handleClearAllLearningPoints = () => {
    setTempSelectedLearningPoints([])
  }

  const handleApplySelection = () => {
    setSelectedCourses(tempSelectedCourses)
    setSelectedLearningPoints(tempSelectedLearningPoints)
    setShowSelectionModal(false)
    setCourseSearchTerm('')
    setLearningPointSearchTerm('')
    
    // Generate template questions after applying selection
    generateTemplateQuestions(tempSelectedCourses, tempSelectedLearningPoints)
  }

  const handleCancelSelection = () => {
    setTempSelectedCourses(selectedCourses)
    setTempSelectedLearningPoints(selectedLearningPoints)
    setShowSelectionModal(false)
    setCourseSearchTerm('')
    setLearningPointSearchTerm('')
  }

  const openSelectionModal = () => {
    setTempSelectedCourses(selectedCourses)
    setTempSelectedLearningPoints(selectedLearningPoints)
    setShowSelectionModal(true)
  }

  // Generate contextual template questions based on selected courses and learning points
  const generateTemplateQuestions = (courseIds: string[], learningPoints: string[]) => {
    if (courseIds.length === 0) {
      setTemplateQuestions([])
      return
    }

    const selectedCourseNames = courseIds.map(courseId => 
      courses.find(c => c.id.toString() === courseId)?.title
    ).filter(Boolean)

    const questions: TemplateQuestion[] = []
    let questionId = 1

    // General course questions
    selectedCourseNames.forEach(courseName => {
      questions.push(
        {
          id: questionId++,
          text: `Explain the main concepts of ${courseName}`,
          category: 'explanation'
        },
        {
          id: questionId++,
          text: `What are the key learning objectives in ${courseName}?`,
          category: 'objectives'
        },
        {
          id: questionId++,
          text: `Create a summary of ${courseName}`,
          category: 'summary'
        }
      )
    })

    // Specific learning point questions
    if (learningPoints.length > 0) {
      learningPoints.forEach(point => {
        questions.push(
          {
            id: questionId++,
            text: `Explain ${point} in detail`,
            category: 'explanation'
          },
          {
            id: questionId++,
            text: `What are the practical applications of ${point}?`,
            category: 'application'
          }
        )
      })
    }

    // Quiz and flashcard generation questions
    if (courseIds.length > 0) {
      questions.push(
        {
          id: questionId++,
          text: `Create a quiz about ${learningPoints.length > 0 ? learningPoints.slice(0, 2).join(' and ') : selectedCourseNames[0]}`,
          category: 'quiz'
        },
        {
          id: questionId++,
          text: `Generate flashcards for ${learningPoints.length > 0 ? learningPoints.slice(0, 2).join(' and ') : selectedCourseNames[0]}`,
          category: 'flashcard'
        }
      )
    }

    // Limit to 6 most relevant questions
    setTemplateQuestions(questions.slice(0, 6))
  }

  // Handle template question click
  const handleTemplateQuestionClick = (questionText: string) => {
    setNewMessage(questionText)
    setShowTemplateModal(false)
    
    // Auto-expand textarea after setting the message
    setTimeout(() => {
      const textarea = document.querySelector('textarea') as HTMLTextAreaElement
      if (textarea) {
        textarea.style.height = 'auto'
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px'
      }
    }, 0)
  }

  // Auto-expand textarea function
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewMessage(e.target.value)
    // Auto-expand textarea based on content
    const textarea = e.target as HTMLTextAreaElement
    textarea.style.height = 'auto'
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px'
  }

  return (
    <div className="bg-white text-gray-900 flex" style={{ height: '100vh' }}>
      {/* Chat Interface */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gray-50 p-4 border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🌱</span>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Chat</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-200 rounded-lg text-gray-600">
                <Settings className="h-5 w-5" />
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg text-gray-600">
                <Minimize2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>





        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-3xl p-4 rounded-lg shadow-sm ${
                message.type === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-50 text-gray-900 border border-gray-200'
              }`}>
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Save to Note Button */}
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center space-x-2 text-gray-500 hover:text-gray-900 transition-colors">
            <Bookmark className="h-4 w-4" />
            <span className="text-sm">Save to note</span>
          </button>
        </div>

        {/* Chat Input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex flex-col space-y-3">
            {/* Auto-expandable Textarea */}
            <div className="relative">
              <textarea
                 value={newMessage}
                 onChange={handleTextareaChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSendMessage()
                  }
                }}
                placeholder="Ask a question about your selected courses and topics..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none text-base leading-relaxed overflow-hidden transition-all duration-200"
                rows={1}
                style={{ 
                  minHeight: '48px',
                  maxHeight: '200px'
                }}
              />
            </div>
            
            {/* Buttons Row */}
            <div className="flex items-center justify-between">
              {/* Template Questions Button */}
              <button
                onClick={() => setShowTemplateModal(true)}
                disabled={templateQuestions.length === 0}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  templateQuestions.length > 0
                    ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                    : 'text-gray-400 cursor-not-allowed'
                }`}
                title="Template Questions"
              >
                <Lightbulb className="h-4 w-4" />
                <span className="text-sm">Suggestions</span>
              </button>
              
              {/* Send Button */}
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4" />
                <span className="text-sm">Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Studio Panel */}
      <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col shadow-sm h-full">
        {/* Studio Header */}
        <div className="p-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Studio</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-200 rounded-lg text-gray-600">
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto">
          {/* Knowledge Base Selection */}
          <div className="p-4 border-b border-gray-200">
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Knowledge Base</h3>
              <button
                onClick={openSelectionModal}
                className="w-full flex items-center justify-between bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4 text-gray-500" />
                  <span className="truncate">
                    {selectedCourses.length > 0 
                      ? `${selectedCourses.length} Course${selectedCourses.length > 1 ? 's' : ''}${selectedLearningPoints.length > 0 ? `, ${selectedLearningPoints.length} Topic${selectedLearningPoints.length > 1 ? 's' : ''}` : ''}`
                      : 'Select Knowledge Base'
                    }
                  </span>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
            </div>
            
            {/* Selected Items Display */}
            {(selectedCourses.length > 0 || selectedLearningPoints.length > 0) && (
              <div className="space-y-3">
                {/* Selected Courses */}
                {selectedCourses.length > 0 && (
                  <div>
                    <span className="text-xs font-medium text-gray-600 mb-2 block">Selected Courses:</span>
                    <div className="space-y-1">
                      {selectedCourses.map(courseId => {
                        const course = courses.find(c => c.id.toString() === courseId)
                        return course ? (
                          <div key={courseId} className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg p-2">
                            <span className="text-xs text-blue-800 font-medium truncate">{course.title}</span>
                            <button
                              onClick={() => handleCourseSelect(courseId)}
                              className="ml-2 hover:bg-blue-200 rounded-full p-1 flex-shrink-0"
                            >
                              <X className="h-3 w-3 text-blue-600" />
                            </button>
                          </div>
                        ) : null
                      })}
                    </div>
                  </div>
                )}
                
                {/* Selected Learning Points */}
                {selectedLearningPoints.length > 0 && (
                  <div>
                    <span className="text-xs font-medium text-gray-600 mb-2 block">Selected Topics:</span>
                    <div className="space-y-1">
                      {selectedLearningPoints.map(point => (
                        <div key={point} className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-2">
                          <span className="text-xs text-green-800 font-medium truncate">{point}</span>
                          <button
                            onClick={() => handleLearningPointSelect(point)}
                            className="ml-2 hover:bg-green-200 rounded-full p-1 flex-shrink-0"
                          >
                            <X className="h-3 w-3 text-green-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Studio Tools Grid */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Knowledge</h3>
            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={generateFlashcards}
                disabled={isGeneratingFlashcards || selectedCourses.length === 0}
                className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isGeneratingFlashcards ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span className="text-sm font-medium">Generating...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span className="text-sm font-medium">Generate Flashcards</span>
                  </>
                )}
              </button>
              
              <button
                onClick={generateQuiz}
                disabled={isGeneratingQuiz || selectedCourses.length === 0}
                className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isGeneratingQuiz ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span className="text-sm font-medium">Generating...</span>
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4" />
                    <span className="text-sm font-medium">Generate Quiz</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Generated Content Cards */}
          <div className="p-4">
            {generatedFlashcards.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Generated Flashcards</h4>
                <button
                  onClick={() => setShowFlashcardModal(true)}
                  className="w-full bg-blue-50 border-2 border-blue-200 rounded-lg p-4 hover:bg-blue-100 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-blue-900">Flashcards Ready</div>
                      <div className="text-xs text-blue-600">{generatedFlashcards.length} flashcard{generatedFlashcards.length !== 1 ? 's' : ''} generated</div>
                    </div>
                    <div className="text-blue-500">
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              </div>
            )}
            
            {generatedQuiz.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Generated Quiz</h4>
                <button
                  onClick={() => setShowQuizModal(true)}
                  className="w-full bg-green-50 border-2 border-green-200 rounded-lg p-4 hover:bg-green-100 transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <Brain className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-green-900">Quiz Ready</div>
                      <div className="text-xs text-green-600">{generatedQuiz.length} question{generatedQuiz.length !== 1 ? 's' : ''} generated</div>
                    </div>
                    <div className="text-green-500">
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              </div>
            )}
            
            {/* Add to Note Button */}
            <button className="w-full flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors border border-gray-300">
              <Plus className="h-4 w-4" />
              <span className="text-sm font-medium">Add to Note</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Combined Selection Modal */}
      {showSelectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Select Knowledge Base</h3>
                <button
                  onClick={handleCancelSelection}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">Choose courses and specific topics to provide context for your AI assistant</p>
            </div>

            {/* Modal Content */}
            <div className="flex h-96">
              {/* Left Side - Courses */}
              <div className="w-1/2 border-r border-gray-200 flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Courses</h4>
                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={courseSearchTerm}
                      onChange={(e) => setCourseSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSelectAllCourses}
                      className="flex-1 px-3 py-1.5 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors font-medium"
                    >
                      Select All
                    </button>
                    <button
                      onClick={handleClearAllCourses}
                      className="flex-1 px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors font-medium"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {filteredCourses.map(course => (
                    <div
                      key={course.id}
                      onClick={() => handleCourseSelect(course.id.toString())}
                      className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 cursor-pointer"
                    >
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          checked={tempSelectedCourses.includes(course.id.toString())}
                          onChange={() => handleCourseSelect(course.id.toString())}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm leading-tight">{course.title}</div>
                          <div className="text-xs text-gray-500 mt-1">{course.learningPoints.length} topics available</div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredCourses.length === 0 && (
                    <div className="p-6 text-center text-gray-500">
                      No courses found
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side - Learning Topics */}
              <div className="w-1/2 flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-gray-50">
                  <h4 className="text-lg font-medium text-gray-900 mb-3">Learning Topics</h4>
                  {tempSelectedCourses.length > 0 ? (
                    <>
                      <div className="relative mb-3">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search topics..."
                          value={learningPointSearchTerm}
                          onChange={(e) => setLearningPointSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSelectAllLearningPoints}
                          className="flex-1 px-3 py-1.5 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors font-medium"
                        >
                          Select All
                        </button>
                        <button
                          onClick={handleClearAllLearningPoints}
                          className="flex-1 px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors font-medium"
                        >
                          Clear All
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">Select courses first to see available topics</p>
                  )}
                </div>
                <div className="flex-1 overflow-y-auto">
                  {tempSelectedCourses.length > 0 ? (
                    <>
                      {filteredLearningPointsWithCourse.map((item, index) => (
                        <div
                          key={`${item.courseId}-${item.point}-${index}`}
                          onClick={() => handleLearningPointSelect(item.point)}
                          className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 cursor-pointer"
                        >
                          <div className="flex items-start space-x-3">
                            <input
                              type="checkbox"
                              checked={tempSelectedLearningPoints.includes(item.point)}
                              onChange={() => handleLearningPointSelect(item.point)}
                              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded mt-1"
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900 text-sm leading-tight">{item.point}</div>
                              <div className="text-xs text-gray-500 mt-1">from {item.courseName}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                      {filteredLearningPoints.length === 0 && learningPointSearchTerm && (
                        <div className="p-6 text-center text-gray-500">
                          No topics found matching your search
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-6 text-center text-gray-400">
                      <Brain className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                      <p className="text-sm">Select one or more courses to see available learning topics</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {tempSelectedCourses.length > 0 && (
                    <span>
                      {tempSelectedCourses.length} course{tempSelectedCourses.length !== 1 ? 's' : ''}
                      {tempSelectedLearningPoints.length > 0 && (
                        <>, {tempSelectedLearningPoints.length} topic{tempSelectedLearningPoints.length !== 1 ? 's' : ''}</>
                      )} selected
                    </span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleCancelSelection}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApplySelection}
                    className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                  >
                    Apply Selection
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Quiz Modal */}
      {showQuizModal && generatedQuiz.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Quiz Question</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Question {currentQuizIndex + 1} of {generatedQuiz.length}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowQuizModal(false)
                    setCurrentQuizIndex(0)
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <QuizQuestionComponent 
                  key={currentQuizIndex}
                  question={generatedQuiz[currentQuizIndex]} 
                  questionIndex={currentQuizIndex}
                />
              </div>
              
              {/* Navigation Controls */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setCurrentQuizIndex(Math.max(0, currentQuizIndex - 1))}
                  disabled={currentQuizIndex === 0}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                
                <div className="flex space-x-2">
                  {generatedQuiz.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuizIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentQuizIndex
                          ? 'bg-green-500'
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={() => setCurrentQuizIndex(Math.min(generatedQuiz.length - 1, currentQuizIndex + 1))}
                  disabled={currentQuizIndex === generatedQuiz.length - 1}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Flashcard Modal */}
      {showFlashcardModal && generatedFlashcards.length > 0 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl min-h-[95vh] overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Flashcard</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {currentFlashcardIndex + 1} of {generatedFlashcards.length}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowFlashcardModal(false)
                    setCurrentFlashcardIndex(0)
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 flex flex-col">
              <div className="flex justify-center flex-1 items-center mb-4">
                <div className="w-full max-w-lg">
                  <FlashcardComponent 
                    key={currentFlashcardIndex}
                    flashcard={generatedFlashcards[currentFlashcardIndex]} 
                  />
                </div>
              </div>
              
              {/* Navigation Controls */}
              <div className="flex items-center justify-between flex-shrink-0">
                <button
                  onClick={() => setCurrentFlashcardIndex(Math.max(0, currentFlashcardIndex - 1))}
                  disabled={currentFlashcardIndex === 0}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                
                <div className="flex space-x-2">
                  {generatedFlashcards.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentFlashcardIndex(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentFlashcardIndex
                          ? 'bg-blue-500'
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={() => setCurrentFlashcardIndex(Math.min(generatedFlashcards.length - 1, currentFlashcardIndex + 1))}
                  disabled={currentFlashcardIndex === generatedFlashcards.length - 1}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Questions Modal */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[70vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Lightbulb className="h-6 w-6 text-yellow-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Suggested Questions</h3>
                </div>
                <button
                  onClick={() => setShowTemplateModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">Click on any question to add it to your chat input</p>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-96">
              {templateQuestions.length > 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {templateQuestions.map((question) => (
                    <button
                      key={question.id}
                      onClick={() => handleTemplateQuestionClick(question.text)}
                      className="text-left p-4 bg-gray-50 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 group"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 group-hover:bg-blue-600 transition-colors flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 group-hover:text-blue-900 transition-colors leading-relaxed">
                            {question.text}
                          </p>
                          <span className="inline-block mt-2 px-2 py-1 text-xs bg-gray-200 text-gray-600 rounded-full group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                            {question.category}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Lightbulb className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500">No suggested questions available</p>
                  <p className="text-sm text-gray-400 mt-1">Select courses and topics to see contextual questions</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-600">
                  {templateQuestions.length > 0 && (
                    <span>{templateQuestions.length} question{templateQuestions.length !== 1 ? 's' : ''} available</span>
                  )}
                </div>
                <button
                  onClick={() => setShowTemplateModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}