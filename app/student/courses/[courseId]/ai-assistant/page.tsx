'use client';

import { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  ArrowLeft, 
  Send, 
  Bot, 
  User, 
  MessageSquare, 
  Lightbulb, 
  BookOpen, 
  HelpCircle, 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  Copy, 
  Download, 
  Share2, 
  RefreshCw, 
  Trash2, 
  Settings, 
  Zap, 
  Brain, 
  Target, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Sparkles, 
  FileText, 
  Calculator, 
  BarChart3, 
  Code, 
  Image, 
  Video, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Minimize2, 
  MoreHorizontal, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Tag, 
  Bookmark, 
  Heart, 
  Flag, 
  Edit, 
  Eye, 
  EyeOff, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  ExternalLink, 
  Paperclip, 
  X, 
  Check, 
  Loader2
} from 'lucide-react';

// Mock course data
const courseData = {
  id: 1,
  title: 'Introduction to Machine Learning',
  code: 'CS 4641',
  currentUnit: {
    id: 4,
    title: 'Linear Regression',
    topics: ['Simple Linear Regression', 'Multiple Linear Regression', 'Model Evaluation', 'Overfitting']
  }
};

// Mock conversation history
const initialMessages = [
  {
    id: 1,
    type: 'assistant',
    content: `Hello! I'm your AI learning assistant for ${courseData.title}. I'm here to help you understand concepts, solve problems, and answer questions about the course material.

Currently, you're studying **${courseData.currentUnit.title}**. I can help you with:
- Explaining key concepts and terminology
- Working through practice problems
- Clarifying assignment requirements
- Providing additional examples and resources
- Reviewing for quizzes and exams

What would you like to learn about today?`,
    timestamp: new Date(Date.now() - 300000).toISOString(),
    helpful: null,
    sources: []
  }
];

// Mock suggested questions
const suggestedQuestions = [
  {
    category: 'Concepts',
    questions: [
      'What is the difference between simple and multiple linear regression?',
      'How do I interpret R-squared values?',
      'What causes overfitting in linear regression?',
      'When should I use regularization techniques?'
    ]
  },
  {
    category: 'Practice',
    questions: [
      'Can you walk me through a linear regression example?',
      'How do I calculate the mean squared error?',
      'What are the assumptions of linear regression?',
      'How do I check for multicollinearity?'
    ]
  },
  {
    category: 'Assignments',
    questions: [
      'What should I include in my regression analysis report?',
      'How do I choose the best model for my dataset?',
      'What visualizations should I create for my analysis?',
      'How do I interpret residual plots?'
    ]
  }
];

// Mock conversation templates
const conversationTemplates = [
  {
    id: 1,
    title: 'Concept Explanation',
    description: 'Get detailed explanations of course concepts',
    prompt: 'Can you explain the concept of [TOPIC] in simple terms with examples?'
  },
  {
    id: 2,
    title: 'Problem Solving',
    description: 'Work through practice problems step by step',
    prompt: 'I need help solving this problem: [PROBLEM DESCRIPTION]'
  },
  {
    id: 3,
    title: 'Code Review',
    description: 'Get feedback on your code implementation',
    prompt: 'Can you review my code and suggest improvements? [CODE]'
  },
  {
    id: 4,
    title: 'Study Plan',
    description: 'Create a personalized study plan',
    prompt: 'Can you help me create a study plan for [TOPIC/EXAM]?'
  }
];

export default function AIAssistantPage() {
  const params = useParams();
  const [messages, setMessages] = useState(initialMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showTemplates, setShowTemplates] = useState(false);
  const [conversationMode, setConversationMode] = useState('chat'); // chat, tutor, debug
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [chatSettings, setChatSettings] = useState({
    responseLength: 'medium', // short, medium, long
    explanationLevel: 'intermediate', // beginner, intermediate, advanced
    includeExamples: true,
    includeCode: true,
    voiceEnabled: false,
    autoSpeak: false
  });
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content = inputMessage) => {
    if (!content.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setShowSuggestions(false);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage = {
        id: Date.now() + 1,
        type: 'assistant',
        content: generateAIResponse(content),
        timestamp: new Date().toISOString(),
        helpful: null,
        sources: generateSources(content)
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);

      // Auto-speak if enabled
      if (chatSettings.voiceEnabled && chatSettings.autoSpeak) {
        speakMessage(assistantMessage.content);
      }
    }, 1500 + Math.random() * 1000);
  };

  const generateAIResponse = (question) => {
    // Mock AI responses based on question content
    if (question.toLowerCase().includes('linear regression')) {
      return `Linear regression is a fundamental statistical method used to model the relationship between a dependent variable and one or more independent variables. Here's a comprehensive explanation:

**Key Concepts:**
1. **Simple Linear Regression**: Models the relationship between two variables using a straight line (y = mx + b)
2. **Multiple Linear Regression**: Extends this to multiple independent variables

**The Math Behind It:**
The goal is to find the best-fitting line that minimizes the sum of squared residuals (differences between actual and predicted values).

**Example:**
Imagine predicting house prices based on size:
- Size (sq ft) = Independent variable (X)
- Price = Dependent variable (Y)
- The model finds the line: Price = $100 × Size + $50,000

**Key Metrics:**
- **R²**: Explains how much variance is captured (0-1, higher is better)
- **RMSE**: Root Mean Square Error (lower is better)
- **MAE**: Mean Absolute Error (lower is better)

**Common Issues:**
- **Overfitting**: Model too complex, poor generalization
- **Multicollinearity**: Independent variables are highly correlated
- **Heteroscedasticity**: Non-constant variance in residuals

Would you like me to dive deeper into any of these aspects?`;
    }

    if (question.toLowerCase().includes('r-squared') || question.toLowerCase().includes('r²')) {
      return `R-squared (R²) is one of the most important metrics for evaluating linear regression models. Let me break it down:

**What R² Measures:**
R² represents the proportion of variance in the dependent variable that's explained by the independent variables in your model.

**Range and Interpretation:**
- **Range**: 0 to 1 (sometimes expressed as 0% to 100%)
- **R² = 0.85**: 85% of the variance is explained by your model
- **R² = 0.50**: 50% of the variance is explained
- **R² = 0.10**: Only 10% of the variance is explained

**What Different Values Mean:**
- **0.70-1.00**: Strong relationship
- **0.30-0.70**: Moderate relationship  
- **0.00-0.30**: Weak relationship

**Important Caveats:**
1. **Higher isn't always better**: Very high R² (>0.95) might indicate overfitting
2. **Context matters**: In social sciences, R² = 0.30 might be good; in physics, you might expect >0.90
3. **Adjusted R²**: Better for multiple regression as it penalizes adding unnecessary variables

**Example:**
If you're predicting student grades based on study hours and R² = 0.64, then 64% of the variation in grades can be explained by study hours, while 36% is due to other factors.

Need help interpreting R² values for your specific assignment?`;
    }

    // Default response
    return `I understand you're asking about "${question}". This is a great question related to ${courseData.currentUnit.title}!

Let me provide you with a comprehensive answer:

**Key Points:**
- This concept is fundamental to understanding machine learning
- It builds on previous topics we've covered
- It's directly applicable to your current assignments

**Practical Application:**
In real-world scenarios, this knowledge helps you make better decisions when building and evaluating models.

**Next Steps:**
1. Review the course materials on this topic
2. Try implementing this concept in code
3. Practice with the provided datasets

Would you like me to elaborate on any specific aspect, provide code examples, or help you with related practice problems?`;
  };

  const generateSources = (question) => {
    // Mock sources based on question
    return [
      {
        title: 'Course Lecture: Linear Regression Fundamentals',
        type: 'lecture',
        url: '/courses/1/units/4/lectures/1'
      },
      {
        title: 'Textbook Chapter 3: Regression Analysis',
        type: 'reading',
        url: '/courses/1/resources/textbook-ch3'
      },
      {
        title: 'Practice Problems: Regression Exercises',
        type: 'exercise',
        url: '/courses/1/units/4/exercises'
      }
    ];
  };

  const markHelpful = (messageId, helpful) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId ? { ...msg, helpful } : msg
    ));
  };

  const copyMessage = (content) => {
    navigator.clipboard.writeText(content);
    // Show toast notification in real app
  };

  const speakMessage = (content) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
      };
      
      recognition.start();
    }
  };

  const clearConversation = () => {
    setMessages(initialMessages);
    setShowSuggestions(true);
  };

  const exportConversation = () => {
    const conversationText = messages.map(msg => 
      `${msg.type === 'user' ? 'You' : 'AI Assistant'}: ${msg.content}`
    ).join('\n\n');
    
    const blob = new Blob([conversationText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-conversation-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  const useTemplate = (template) => {
    setInputMessage(template.prompt);
    setShowTemplates(false);
    inputRef.current?.focus();
  };

  const getSourceIcon = (type) => {
    switch (type) {
      case 'lecture': return <Video className="h-4 w-4" />;
      case 'reading': return <BookOpen className="h-4 w-4" />;
      case 'exercise': return <Calculator className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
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
                Back to Course
              </Button>
              
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Bot className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">AI Learning Assistant</h1>
                  <p className="text-sm text-gray-600">
                    {courseData.code} • {courseData.currentUnit.title}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800">
                <Sparkles className="mr-1 h-3 w-3" />
                Online
              </Badge>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowTemplates(!showTemplates)}
              >
                <Lightbulb className="mr-2 h-4 w-4" />
                Templates
              </Button>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings className="h-4 w-4" />
              </Button>
              
              <Button 
                variant="outline" 
                size="sm"
                onClick={clearConversation}
              >
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Main Chat Area */}
          <div className="col-span-8">
            <Card className="h-[calc(100vh-200px)] flex flex-col">
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex space-x-3 max-w-4xl ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      {/* Avatar */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        message.type === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="h-4 w-4" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </div>
                      
                      {/* Message Content */}
                      <div className={`flex-1 ${
                        message.type === 'user' ? 'text-right' : 'text-left'
                      }`}>
                        <div className={`inline-block p-4 rounded-lg ${
                          message.type === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-200'
                        }`}>
                          <div className="prose prose-sm max-w-none">
                            <pre className="whitespace-pre-wrap font-sans">{message.content}</pre>
                          </div>
                        </div>
                        
                        {/* Message Actions */}
                        <div className={`flex items-center space-x-2 mt-2 text-xs text-gray-500 ${
                          message.type === 'user' ? 'justify-end' : 'justify-start'
                        }`}>
                          <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
                          
                          {message.type === 'assistant' && (
                            <>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => copyMessage(message.content)}
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                              
                              {chatSettings.voiceEnabled && (
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => speakMessage(message.content)}
                                >
                                  <Volume2 className="h-3 w-3" />
                                </Button>
                              )}
                              
                              <div className="flex items-center space-x-1">
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => markHelpful(message.id, true)}
                                  className={message.helpful === true ? 'text-green-600' : ''}
                                >
                                  <ThumbsUp className="h-3 w-3" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => markHelpful(message.id, false)}
                                  className={message.helpful === false ? 'text-red-600' : ''}
                                >
                                  <ThumbsDown className="h-3 w-3" />
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        
                        {/* Sources */}
                        {message.sources && message.sources.length > 0 && (
                          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <h4 className="text-sm font-medium text-blue-900 mb-2">Related Resources</h4>
                            <div className="space-y-1">
                              {message.sources.map((source, index) => (
                                <div key={index} className="flex items-center space-x-2 text-sm">
                                  {getSourceIcon(source.type)}
                                  <a 
                                    href={source.url}
                                    className="text-blue-700 hover:text-blue-900 hover:underline"
                                  >
                                    {source.title}
                                  </a>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Loading Indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex space-x-3 max-w-4xl">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                        <Bot className="h-4 w-4 text-gray-600" />
                      </div>
                      <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center space-x-2">
                          <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                          <span className="text-gray-600">AI is thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
              
              {/* Input Area */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex items-end space-x-3">
                  <div className="flex-1">
                    <textarea
                      ref={inputRef}
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          sendMessage();
                        }
                      }}
                      placeholder="Ask me anything about the course material..."
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      rows={3}
                      disabled={isLoading}
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-2">
                    {chatSettings.voiceEnabled && (
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={startListening}
                        disabled={isListening || isLoading}
                      >
                        {isListening ? (
                          <MicOff className="h-4 w-4 text-red-600" />
                        ) : (
                          <Mic className="h-4 w-4" />
                        )}
                      </Button>
                    )}
                    
                    <Button 
                      onClick={() => sendMessage()}
                      disabled={!inputMessage.trim() || isLoading}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="col-span-4 space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={exportConversation}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export Chat
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => sendMessage('Can you create a study plan for the upcoming exam?')}
                >
                  <Target className="mr-2 h-4 w-4" />
                  Study Plan
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => sendMessage('What are the key concepts I should focus on?')}
                >
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Key Concepts
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => sendMessage('Can you give me practice problems to work on?')}
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Practice Problems
                </Button>
              </CardContent>
            </Card>
            
            {/* Suggested Questions */}
            {showSuggestions && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center justify-between">
                    Suggested Questions
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowSuggestions(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {suggestedQuestions.map((category) => (
                    <div key={category.category}>
                      <h4 className="font-medium text-gray-900 mb-2 text-sm">{category.category}</h4>
                      <div className="space-y-1">
                        {category.questions.map((question, index) => (
                          <button
                            key={index}
                            onClick={() => sendMessage(question)}
                            className="w-full text-left p-2 text-sm text-gray-700 hover:bg-gray-50 rounded border border-gray-200 hover:border-gray-300 transition-colors"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            
            {/* Templates */}
            {showTemplates && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center justify-between">
                    Conversation Templates
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowTemplates(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {conversationTemplates.map((template) => (
                    <div 
                      key={template.id}
                      className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => useTemplate(template)}
                    >
                      <h4 className="font-medium text-gray-900 text-sm mb-1">{template.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">{template.description}</p>
                      <p className="text-xs text-blue-600 font-mono">{template.prompt}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
            
            {/* Settings */}
            {showSettings && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center justify-between">
                    Chat Settings
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => setShowSettings(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Response Length
                    </label>
                    <select 
                      value={chatSettings.responseLength}
                      onChange={(e) => setChatSettings(prev => ({ ...prev, responseLength: e.target.value }))}
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="short">Short</option>
                      <option value="medium">Medium</option>
                      <option value="long">Detailed</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Explanation Level
                    </label>
                    <select 
                      value={chatSettings.explanationLevel}
                      onChange={(e) => setChatSettings(prev => ({ ...prev, explanationLevel: e.target.value }))}
                      className="w-full p-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2">
                      <input 
                        type="checkbox"
                        checked={chatSettings.includeExamples}
                        onChange={(e) => setChatSettings(prev => ({ ...prev, includeExamples: e.target.checked }))}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Include Examples</span>
                    </label>
                    
                    <label className="flex items-center space-x-2">
                      <input 
                        type="checkbox"
                        checked={chatSettings.includeCode}
                        onChange={(e) => setChatSettings(prev => ({ ...prev, includeCode: e.target.checked }))}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Include Code</span>
                    </label>
                    
                    <label className="flex items-center space-x-2">
                      <input 
                        type="checkbox"
                        checked={chatSettings.voiceEnabled}
                        onChange={(e) => setChatSettings(prev => ({ ...prev, voiceEnabled: e.target.checked }))}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Voice Features</span>
                    </label>
                    
                    {chatSettings.voiceEnabled && (
                      <label className="flex items-center space-x-2 ml-6">
                        <input 
                          type="checkbox"
                          checked={chatSettings.autoSpeak}
                          onChange={(e) => setChatSettings(prev => ({ ...prev, autoSpeak: e.target.checked }))}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Auto-speak Responses</span>
                      </label>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Current Unit Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Current Unit Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {courseData.currentUnit.topics.map((topic, index) => (
                    <button
                      key={index}
                      onClick={() => sendMessage(`Can you explain ${topic}?`)}
                      className="w-full text-left p-2 text-sm text-gray-700 hover:bg-gray-50 rounded border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}