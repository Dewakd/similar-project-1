import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, Volume2, Settings, Maximize, BookOpen, CheckCircle, Clock, FileText, Download, MessageCircle, ThumbsUp, Flag, RotateCcw, Send, Bot } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Container } from '../../../components/ui/Layout';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';

// Mock data for learning interface
interface LearningUnit {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment' | 'project';
  duration: string;
  isCompleted: boolean;
  content: VideoContent | ReadingContent | QuizContent | AssignmentContent;
}

interface VideoContent {
  videoUrl: string;
  transcript: string;
  resources: Resource[];
  notes: Note[];
}

interface ReadingContent {
  content: string;
  resources: Resource[];
  estimatedReadTime: string;
}

interface QuizContent {
  questions: QuizQuestion[];
  timeLimit?: number;
  attempts: number;
  maxAttempts: number;
  passingScore: number;
}

interface AssignmentContent {
  instructions: string;
  requirements: string[];
  dueDate: string;
  maxScore: number;
  submissionType: 'text' | 'file' | 'both';
  submission?: {
    text?: string;
    files?: File[];
    submittedAt: string;
    score?: number;
    feedback?: string;
  };
}

interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  userAnswer?: string | number;
}

interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'link' | 'code' | 'image';
  url: string;
  size?: string;
}

interface Note {
  id: string;
  timestamp: number;
  content: string;
  createdAt: string;
}

interface Discussion {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  replies: Discussion[];
}

const mockUnit: LearningUnit = {
  id: '1',
  title: 'Introduction to React Components',
  description: 'Learn the fundamentals of React components and how to create your first component',
  type: 'video',
  duration: '45 min',
  isCompleted: false,
  content: {
    videoUrl: 'https://example.com/video.mp4',
    transcript: 'Welcome to this lesson on React components. In this video, we\'ll explore what components are and how they form the building blocks of React applications...',
    resources: [
      {
        id: '1',
        title: 'React Components Cheat Sheet',
        type: 'pdf',
        url: '#',
        size: '2.3 MB'
      },
      {
        id: '2',
        title: 'Official React Documentation',
        type: 'link',
        url: 'https://reactjs.org/docs/components-and-props.html'
      },
      {
        id: '3',
        title: 'Component Example Code',
        type: 'code',
        url: '#'
      }
    ],
    notes: [
      {
        id: '1',
        timestamp: 120,
        content: 'Components are the building blocks of React applications',
        createdAt: '2024-02-15T10:30:00Z'
      },
      {
        id: '2',
        timestamp: 300,
        content: 'Remember to use PascalCase for component names',
        createdAt: '2024-02-15T10:35:00Z'
      }
    ]
  } as VideoContent
};

const mockDiscussions: Discussion[] = [
  {
    id: '1',
    user: {
      name: 'Alex Chen',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20male%20asian&image_size=square'
    },
    content: 'Great explanation of components! I\'m wondering about the difference between functional and class components. Could you elaborate?',
    timestamp: '2 hours ago',
    likes: 5,
    isLiked: false,
    replies: [
      {
        id: '2',
        user: {
          name: 'Dr. Sarah Johnson',
          avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20female%20instructor%20avatar&image_size=square'
        },
        content: 'Great question! Functional components are simpler and use hooks for state management, while class components use this.state. We\'ll cover this in detail in the next lesson.',
        timestamp: '1 hour ago',
        likes: 8,
        isLiked: true,
        replies: []
      }
    ]
  },
  {
    id: '3',
    user: {
      name: 'Maria Rodriguez',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=student%20avatar%20female%20hispanic&image_size=square'
    },
    content: 'The examples are very helpful. Is there a way to download the code samples?',
    timestamp: '3 hours ago',
    likes: 3,
    isLiked: false,
    replies: []
  }
];

const LearningInterface: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(2700); // 45 minutes in seconds
  const [volume, setVolume] = useState(80);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showDiscussion, setShowDiscussion] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [newDiscussion, setNewDiscussion] = useState('');
  const [activeTab, setActiveTab] = useState<'resources' | 'notes' | 'discussion' | 'ai-chat'>('resources');
  const [aiChatMessages, setAiChatMessages] = useState([
    {
      id: '1',
      type: 'ai' as const,
      content: 'Hi! I\'m your AI learning assistant. I can help you understand the concepts in this lesson. What would you like to know?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [aiChatInput, setAiChatInput] = useState('');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    setCurrentTime(newTime);
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        timestamp: currentTime,
        content: newNote,
        createdAt: new Date().toISOString()
      };
      (mockUnit.content as VideoContent).notes.push(note);
      setNewNote('');
    }
  };

  const handleSendAiMessage = () => {
    if (aiChatInput.trim()) {
      const userMessage = {
        id: Date.now().toString(),
        type: 'user' as const,
        content: aiChatInput,
        timestamp: new Date().toISOString()
      };
      
      setAiChatMessages(prev => [...prev, userMessage]);
      setAiChatInput('');
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: (Date.now() + 1).toString(),
          type: 'ai' as const,
          content: 'That\'s a great question! Based on the current lesson content, React components are reusable pieces of UI that can accept props and return JSX. Would you like me to explain any specific aspect in more detail?',
          timestamp: new Date().toISOString()
        };
        setAiChatMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const handleCompleteUnit = () => {
    console.log('Completing unit:', mockUnit.id);
    // In real app, this would update completion status
  };

  const renderVideoPlayer = () => (
    <div className="bg-black rounded-lg overflow-hidden">
      {/* Video Area */}
      <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
        <div className="text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
            {isPlaying ? (
              <Pause className="h-8 w-8" />
            ) : (
              <Play className="h-8 w-8 ml-1" />
            )}
          </div>
          <p className="text-sm opacity-75">Video Player Placeholder</p>
        </div>
        
        {/* Video Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handlePlayPause}
              className="text-white hover:bg-white/20"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>
            
            <div className="flex-1">
              <div 
                className="h-1 bg-white/30 rounded-full cursor-pointer"
                onClick={handleProgressClick}
              >
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>
            </div>
            
            <span className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            
            <div className="flex items-center space-x-2">
              <Volume2 className="h-4 w-4 text-white" />
              <div className="w-16 h-1 bg-white/30 rounded-full">
                <div 
                  className="h-full bg-white rounded-full"
                  style={{ width: `${volume}%` }}
                />
              </div>
            </div>
            
            <select 
              value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
              className="bg-transparent text-white text-sm border border-white/30 rounded px-2 py-1"
            >
              <option value={0.5}>0.5x</option>
              <option value={0.75}>0.75x</option>
              <option value={1}>1x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/20"
            >
              <Settings className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/20"
            >
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSidebar = () => (
    <div className="bg-white rounded-lg shadow-sm border h-fit">
      {/* Tab Navigation */}
      <div className="border-b">
        <nav className="flex">
          {[
            { id: 'resources', label: 'Resources', icon: FileText },
            { id: 'notes', label: 'Notes', icon: BookOpen },
            { id: 'discussion', label: 'Discussion', icon: MessageCircle },
            { id: 'ai-chat', label: 'AI Chat', icon: Bot }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center space-x-1 py-3 px-2 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 max-h-96 overflow-y-auto">
        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">Course Resources</h3>
            {(mockUnit.content as VideoContent).resources.map((resource) => (
              <div key={resource.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {resource.type === 'pdf' && <FileText className="h-4 w-4 text-blue-600" />}
                    {resource.type === 'link' && <BookOpen className="h-4 w-4 text-blue-600" />}
                    {resource.type === 'code' && <FileText className="h-4 w-4 text-blue-600" />}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 text-sm">{resource.title}</div>
                    {resource.size && (
                      <div className="text-xs text-gray-500">{resource.size}</div>
                    )}
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
        
        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">My Notes</h3>
              <Badge variant="secondary" size="sm">
                {(mockUnit.content as VideoContent).notes.length}
              </Badge>
            </div>
            
            {/* Add Note */}
            <div className="space-y-2">
              <Textarea
                placeholder="Add a note at current timestamp..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows={2}
              />
              <Button 
                variant="primary" 
                size="sm" 
                onClick={handleAddNote}
                disabled={!newNote.trim()}
              >
                Add Note
              </Button>
            </div>
            
            {/* Notes List */}
            <div className="space-y-2">
              {(mockUnit.content as VideoContent).notes.map((note) => (
                <div key={note.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <button 
                      onClick={() => setCurrentTime(note.timestamp)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      {formatTime(note.timestamp)}
                    </button>
                    <span className="text-xs text-gray-500">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Discussion Tab */}
        {activeTab === 'discussion' && (
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">Discussion</h3>
            
            {/* Add Discussion */}
            <div className="space-y-2">
              <Textarea
                placeholder="Ask a question or share your thoughts..."
                value={newDiscussion}
                onChange={(e) => setNewDiscussion(e.target.value)}
                rows={2}
              />
              <Button 
                variant="primary" 
                size="sm" 
                disabled={!newDiscussion.trim()}
              >
                Post
              </Button>
            </div>
            
            {/* Discussion List */}
            <div className="space-y-3">
              {mockDiscussions.map((discussion) => (
                <div key={discussion.id} className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <img 
                      src={discussion.user.avatar} 
                      alt={discussion.user.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm font-medium text-gray-900">{discussion.user.name}</span>
                        <span className="text-xs text-gray-500">{discussion.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-700">{discussion.content}</p>
                      <div className="flex items-center space-x-3 mt-2">
                        <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-blue-600">
                          <ThumbsUp className="h-3 w-3" />
                          <span>{discussion.likes}</span>
                        </button>
                        <button className="text-xs text-gray-500 hover:text-blue-600">Reply</button>
                        <button className="text-xs text-gray-500 hover:text-red-600">
                          <Flag className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Replies */}
                  {discussion.replies.map((reply) => (
                    <div key={reply.id} className="ml-8 flex items-start space-x-2">
                      <img 
                        src={reply.user.avatar} 
                        alt={reply.user.name}
                        className="w-5 h-5 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-xs font-medium text-gray-900">{reply.user.name}</span>
                          <span className="text-xs text-gray-500">{reply.timestamp}</span>
                        </div>
                        <p className="text-xs text-gray-700">{reply.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* AI Chat Tab */}
        {activeTab === 'ai-chat' && (
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900 flex items-center space-x-2">
              <Bot className="h-4 w-4" />
              <span>AI Learning Assistant</span>
            </h3>
            
            {/* Chat Messages */}
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {aiChatMessages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-2 rounded-lg text-sm ${
                    message.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    {message.content}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Chat Input */}
            <div className="flex space-x-2">
              <Input
                placeholder="Ask the AI assistant..."
                value={aiChatInput}
                onChange={(e) => setAiChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendAiMessage()}
                className="flex-1"
              />
              <Button 
                variant="primary" 
                size="sm" 
                onClick={handleSendAiMessage}
                disabled={!aiChatInput.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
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
                <h1 className="text-lg font-semibold text-gray-900">{mockUnit.title}</h1>
                <p className="text-sm text-gray-600">{mockUnit.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">{mockUnit.duration}</span>
              </div>
              
              <Button 
                variant="primary" 
                onClick={handleCompleteUnit}
                disabled={mockUnit.isCompleted}
              >
                {mockUnit.isCompleted ? (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Completed
                  </>
                ) : (
                  'Mark Complete'
                )}
              </Button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{Math.round((currentTime / duration) * 100)}%</span>
            </div>
            <Progress value={(currentTime / duration) * 100} className="h-2" />
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Video Player */}
            <div className="lg:col-span-2">
              {renderVideoPlayer()}
              
              {/* Transcript Toggle */}
              <div className="mt-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowTranscript(!showTranscript)}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  {showTranscript ? 'Hide' : 'Show'} Transcript
                </Button>
                
                {showTranscript && (
                  <div className="mt-4 p-4 bg-white rounded-lg border">
                    <h3 className="font-medium text-gray-900 mb-2">Transcript</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {(mockUnit.content as VideoContent).transcript}
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {renderSidebar()}
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="bg-white border-t px-6 py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous Unit
            </Button>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Unit 1 of 24</span>
            </div>
            
            <Button variant="primary">
              Next Unit
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LearningInterface;