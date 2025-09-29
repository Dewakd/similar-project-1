import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader, ThumbsUp, ThumbsDown, Copy, RefreshCw, Minimize2, Maximize2, X, MessageSquare, Lightbulb, BookOpen, HelpCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isTyping?: boolean;
  suggestions?: string[];
  sources?: MessageSource[];
  feedback?: 'positive' | 'negative' | null;
}

interface MessageSource {
  id: string;
  title: string;
  type: 'course' | 'document' | 'video' | 'assignment';
  url?: string;
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  prompt: string;
  category: 'study' | 'assignment' | 'concept' | 'general';
}

interface AIChatbotProps {
  isMinimized?: boolean;
  onToggleMinimize?: () => void;
  onClose?: () => void;
  courseContext?: {
    courseId: string;
    courseName: string;
    currentUnit?: string;
  };
}

const quickActions: QuickAction[] = [
  {
    id: '1',
    label: 'Explain this concept',
    icon: <Lightbulb className="h-4 w-4" />,
    prompt: 'Can you explain this concept in simple terms?',
    category: 'concept'
  },
  {
    id: '2',
    label: 'Help with assignment',
    icon: <BookOpen className="h-4 w-4" />,
    prompt: 'I need help understanding this assignment. Can you guide me?',
    category: 'assignment'
  },
  {
    id: '3',
    label: 'Study tips',
    icon: <MessageSquare className="h-4 w-4" />,
    prompt: 'What are some effective study strategies for this topic?',
    category: 'study'
  },
  {
    id: '4',
    label: 'Ask a question',
    icon: <HelpCircle className="h-4 w-4" />,
    prompt: 'I have a question about...',
    category: 'general'
  }
];

const mockResponses = [
  "I'd be happy to help you with that! Let me break this down for you step by step.",
  "That's a great question! Here's what you need to know about this concept.",
  "I can definitely help you understand this better. Let me explain it in a different way.",
  "Based on your course materials, here's how I would approach this problem.",
  "Let me provide you with some practical examples to illustrate this concept."
];

const AIChatbot: React.FC<AIChatbotProps> = ({
  isMinimized = false,
  onToggleMinimize,
  onClose,
  courseContext
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      content: `Hi! I'm your AI learning assistant. I'm here to help you with ${courseContext?.courseName || 'your studies'}. Feel free to ask me anything about the course content, assignments, or study strategies!`,
      timestamp: new Date(),
      suggestions: [
        'Explain the current topic',
        'Help with homework',
        'Study tips',
        'Practice questions'
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    // Simple response logic based on keywords
    const message = userMessage.toLowerCase();
    
    if (message.includes('assignment') || message.includes('homework')) {
      return "I can help you with your assignment! To provide the best guidance, could you tell me which specific part you're struggling with? I can help you understand the requirements, break down the problem, or suggest approaches to tackle it.";
    }
    
    if (message.includes('explain') || message.includes('concept')) {
      return "I'd be happy to explain this concept! Let me break it down into simpler terms and provide some examples to help you understand better. Which specific aspect would you like me to focus on?";
    }
    
    if (message.includes('study') || message.includes('tips')) {
      return "Here are some effective study strategies I recommend: 1) Use active recall by testing yourself regularly, 2) Create mind maps to visualize connections, 3) Practice spaced repetition, 4) Teach the concept to someone else. Which of these would you like me to elaborate on?";
    }
    
    if (message.includes('quiz') || message.includes('test') || message.includes('exam')) {
      return "I can help you prepare for your assessment! I can create practice questions, explain key concepts, or help you review specific topics. What would be most helpful for your preparation?";
    }
    
    // Default response
    return mockResponses[Math.floor(Math.random() * mockResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    
    try {
      const aiResponse = await simulateAIResponse(inputValue);
      
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse,
        timestamp: new Date(),
        suggestions: [
          'Tell me more',
          'Give an example',
          'How does this apply?',
          'What should I do next?'
        ],
        sources: [
          {
            id: '1',
            title: courseContext?.currentUnit || 'Current Unit',
            type: 'course'
          },
          {
            id: '2',
            title: 'Course Materials',
            type: 'document'
          }
        ]
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'I apologize, but I encountered an error. Please try asking your question again.',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (action: QuickAction) => {
    setInputValue(action.prompt);
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    inputRef.current?.focus();
  };

  const handleFeedback = (messageId: string, feedback: 'positive' | 'negative') => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, feedback } : msg
    ));
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        type: 'ai',
        content: `Chat cleared! I'm still here to help you with ${courseContext?.courseName || 'your studies'}. What would you like to know?`,
        timestamp: new Date()
      }
    ]);
  };

  const filteredQuickActions = selectedCategory === 'all' 
    ? quickActions 
    : quickActions.filter(action => action.category === selectedCategory);

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={onToggleMinimize}
          className="rounded-full h-12 w-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 h-[600px] bg-white rounded-lg shadow-xl border flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-blue-600 text-white rounded-t-lg">
        <div className="flex items-center space-x-2">
          <div className="p-1 bg-blue-500 rounded-full">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-medium">AI Learning Assistant</h3>
            {courseContext && (
              <p className="text-xs text-blue-100">{courseContext.courseName}</p>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleMinimize}
            className="text-white hover:bg-blue-500 p-1"
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-white hover:bg-blue-500 p-1"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="p-3 border-b bg-gray-50">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-xs font-medium text-gray-600">Quick Actions:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs border rounded px-2 py-1"
          >
            <option value="all">All</option>
            <option value="concept">Concepts</option>
            <option value="assignment">Assignments</option>
            <option value="study">Study Tips</option>
            <option value="general">General</option>
          </select>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {filteredQuickActions.map((action) => (
            <Button
              key={action.id}
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction(action)}
              className="text-xs h-7"
            >
              {action.icon}
              <span className="ml-1">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
              <div className={`flex items-start space-x-2 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`p-2 rounded-full ${message.type === 'user' ? 'bg-blue-600' : 'bg-gray-200'}`}>
                  {message.type === 'user' ? (
                    <User className="h-4 w-4 text-white" />
                  ) : (
                    <Bot className="h-4 w-4 text-gray-600" />
                  )}
                </div>
                
                <div className={`rounded-lg p-3 ${message.type === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                  <p className="text-sm">{message.content}</p>
                  
                  {message.type === 'ai' && (
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(message.id, 'positive')}
                          className={`p-1 ${message.feedback === 'positive' ? 'text-green-600' : 'text-gray-400'}`}
                        >
                          <ThumbsUp className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(message.id, 'negative')}
                          className={`p-1 ${message.feedback === 'negative' ? 'text-red-600' : 'text-gray-400'}`}
                        >
                          <ThumbsDown className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(message.content)}
                          className="p-1 text-gray-400"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <span className="text-xs text-gray-500">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Suggestions */}
              {message.suggestions && message.type === 'ai' && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {message.suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs h-6"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              )}
              
              {/* Sources */}
              {message.sources && message.type === 'ai' && (
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Sources:</p>
                  <div className="flex flex-wrap gap-1">
                    {message.sources.map((source) => (
                      <Badge key={source.id} variant="secondary" size="sm" className="text-xs">
                        {source.title}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="p-2 rounded-full bg-gray-200">
                <Bot className="h-4 w-4 text-gray-600" />
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <div className="flex items-center space-x-1">
                  <Loader className="h-4 w-4 animate-spin text-gray-600" />
                  <span className="text-sm text-gray-600">AI is thinking...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input */}
      <div className="p-4 border-t">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about your studies..."
              className="pr-20"
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearChat}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            size="sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        
        <p className="text-xs text-gray-500 mt-1">
          AI responses are generated and may not always be accurate. Please verify important information.
        </p>
      </div>
    </div>
  );
};

export default AIChatbot;