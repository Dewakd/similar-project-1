import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, CheckCircle, XCircle, AlertCircle, RotateCcw, Flag, BookOpen } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Container } from '../../../components/ui/Layout';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';

interface QuizQuestion {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
  userAnswer?: string | number;
  isCorrect?: boolean;
}

interface Quiz {
  id: string;
  title: string;
  description: string;
  instructions: string;
  timeLimit: number; // in minutes
  totalPoints: number;
  passingScore: number;
  attempts: number;
  maxAttempts: number;
  questions: QuizQuestion[];
  isCompleted: boolean;
  score?: number;
  feedback?: string;
}

const mockQuiz: Quiz = {
  id: '1',
  title: 'React Components Fundamentals Quiz',
  description: 'Test your understanding of React components, props, and state management',
  instructions: 'Answer all questions to the best of your ability. You have 30 minutes to complete this quiz. You can attempt this quiz up to 3 times.',
  timeLimit: 30,
  totalPoints: 100,
  passingScore: 70,
  attempts: 0,
  maxAttempts: 3,
  isCompleted: false,
  questions: [
    {
      id: '1',
      question: 'What is a React component?',
      type: 'multiple-choice',
      options: [
        'A JavaScript function that returns HTML',
        'A reusable piece of UI that can accept props and return JSX',
        'A CSS class for styling elements',
        'A database table for storing data'
      ],
      correctAnswer: 1,
      explanation: 'A React component is a reusable piece of UI that can accept props (properties) and return JSX (JavaScript XML) to describe what should appear on the screen.',
      points: 20,
      difficulty: 'easy'
    },
    {
      id: '2',
      question: 'React components must always return a single parent element.',
      type: 'true-false',
      options: ['True', 'False'],
      correctAnswer: 1,
      explanation: 'False. React components can return multiple elements using React Fragments (<></>) or an array of elements, not just a single parent element.',
      points: 15,
      difficulty: 'medium'
    },
    {
      id: '3',
      question: 'What hook is used to manage state in functional components?',
      type: 'short-answer',
      correctAnswer: 'useState',
      explanation: 'The useState hook is used to add state to functional components. It returns an array with the current state value and a function to update it.',
      points: 25,
      difficulty: 'medium'
    },
    {
      id: '4',
      question: 'Explain the difference between props and state in React components. Provide examples of when you would use each.',
      type: 'essay',
      correctAnswer: 'Props are read-only data passed from parent to child components, while state is mutable data managed within a component.',
      explanation: 'Props are immutable data passed down from parent components, used for configuration and data sharing. State is mutable data managed within a component, used for interactive features and dynamic content.',
      points: 40,
      difficulty: 'hard'
    }
  ]
};

const QuizInterface: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [timeRemaining, setTimeRemaining] = useState(mockQuiz.timeLimit * 60); // in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());

  const currentQuestion = mockQuiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / mockQuiz.questions.length) * 100;
  const answeredQuestions = Object.keys(answers).length;

  // Timer effect
  useEffect(() => {
    if (quizStarted && !isSubmitted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, isSubmitted, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: string | number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < mockQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFlagQuestion = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const calculateScore = () => {
    let totalScore = 0;
    const gradedQuestions = mockQuiz.questions.map(question => {
      const userAnswer = answers[question.id];
      let isCorrect = false;
      
      if (question.type === 'multiple-choice' || question.type === 'true-false') {
        isCorrect = userAnswer === question.correctAnswer;
      } else if (question.type === 'short-answer') {
        isCorrect = userAnswer?.toString().toLowerCase().trim() === question.correctAnswer.toString().toLowerCase().trim();
      } else if (question.type === 'essay') {
        // For essays, we'll simulate a score (in real app, this would be manually graded)
        isCorrect = userAnswer && userAnswer.toString().length > 50;
      }
      
      if (isCorrect) {
        totalScore += question.points;
      }
      
      return { ...question, userAnswer, isCorrect };
    });
    
    return { totalScore, gradedQuestions };
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    setShowResults(true);
    // In real app, this would submit to backend
    console.log('Quiz submitted:', answers);
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setTimeRemaining(mockQuiz.timeLimit * 60);
    setIsSubmitted(false);
    setShowResults(false);
    setQuizStarted(false);
    setShowExplanation(null);
    setFlaggedQuestions(new Set());
  };

  const renderQuestionNavigation = () => (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <h3 className="font-medium text-gray-900 mb-3">Question Navigation</h3>
      <div className="grid grid-cols-5 gap-2">
        {mockQuiz.questions.map((question, index) => {
          const isAnswered = answers[question.id] !== undefined;
          const isFlagged = flaggedQuestions.has(question.id);
          const isCurrent = index === currentQuestionIndex;
          
          return (
            <button
              key={question.id}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`relative w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                isCurrent
                  ? 'bg-blue-600 text-white'
                  : isAnswered
                  ? 'bg-green-100 text-green-700 hover:bg-green-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {index + 1}
              {isFlagged && (
                <Flag className="absolute -top-1 -right-1 h-3 w-3 text-orange-500 fill-current" />
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Answered:</span>
          <span className="font-medium">{answeredQuestions}/{mockQuiz.questions.length}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Flagged:</span>
          <span className="font-medium">{flaggedQuestions.size}</span>
        </div>
      </div>
    </div>
  );

  const renderQuestion = () => {
    if (!currentQuestion) return null;
    
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="secondary" size="sm">
                Question {currentQuestionIndex + 1} of {mockQuiz.questions.length}
              </Badge>
              <Badge 
                variant={currentQuestion.difficulty === 'easy' ? 'success' : currentQuestion.difficulty === 'medium' ? 'warning' : 'danger'}
                size="sm"
              >
                {currentQuestion.difficulty}
              </Badge>
              <span className="text-sm text-gray-600">{currentQuestion.points} points</span>
            </div>
            <h2 className="text-lg font-medium text-gray-900 mb-4">{currentQuestion.question}</h2>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleFlagQuestion(currentQuestion.id)}
            className={flaggedQuestions.has(currentQuestion.id) ? 'text-orange-600' : 'text-gray-400'}
          >
            <Flag className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Answer Options */}
        <div className="space-y-3">
          {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
            <div className="space-y-2">
              {currentQuestion.options.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={index}
                    checked={answers[currentQuestion.id] === index}
                    onChange={(e) => handleAnswerChange(currentQuestion.id, parseInt(e.target.value))}
                    className="text-blue-600"
                  />
                  <span className="text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          )}
          
          {currentQuestion.type === 'true-false' && currentQuestion.options && (
            <div className="space-y-2">
              {currentQuestion.options.map((option, index) => (
                <label key={index} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={index}
                    checked={answers[currentQuestion.id] === index}
                    onChange={(e) => handleAnswerChange(currentQuestion.id, parseInt(e.target.value))}
                    className="text-blue-600"
                  />
                  <span className="text-gray-900">{option}</span>
                </label>
              ))}
            </div>
          )}
          
          {currentQuestion.type === 'short-answer' && (
            <Input
              placeholder="Enter your answer..."
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
            />
          )}
          
          {currentQuestion.type === 'essay' && (
            <Textarea
              placeholder="Write your detailed answer here..."
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
              rows={6}
            />
          )}
        </div>
        
        {/* Show explanation if in results mode */}
        {showResults && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start space-x-2">
              <BookOpen className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Explanation</h4>
                <p className="text-blue-800 text-sm">{currentQuestion.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderResults = () => {
    const { totalScore, gradedQuestions } = calculateScore();
    const percentage = Math.round((totalScore / mockQuiz.totalPoints) * 100);
    const passed = percentage >= mockQuiz.passingScore;
    
    return (
      <div className="space-y-6">
        {/* Score Summary */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
              passed ? 'bg-green-100' : 'bg-red-100'
            }`}>
              {passed ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <XCircle className="h-8 w-8 text-red-600" />
              )}
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {passed ? 'Congratulations!' : 'Keep Trying!'}
            </h2>
            
            <p className="text-gray-600 mb-4">
              {passed 
                ? 'You have successfully passed this quiz.' 
                : `You need ${mockQuiz.passingScore}% to pass. Don't give up!`
              }
            </p>
            
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {percentage}%
            </div>
            
            <div className="text-sm text-gray-600">
              {totalScore} out of {mockQuiz.totalPoints} points
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-gray-900">{answeredQuestions}</div>
              <div className="text-sm text-gray-600">Questions Answered</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">
                {gradedQuestions.filter(q => q.isCorrect).length}
              </div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-gray-900">
                {mockQuiz.maxAttempts - mockQuiz.attempts - 1}
              </div>
              <div className="text-sm text-gray-600">Attempts Remaining</div>
            </div>
          </div>
        </div>
        
        {/* Question Review */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Question Review</h3>
          <div className="space-y-4">
            {gradedQuestions.map((question, index) => (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900">Question {index + 1}</span>
                      {question.isCorrect ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <span className="text-sm text-gray-600">{question.points} points</span>
                    </div>
                    <p className="text-gray-900 mb-2">{question.question}</p>
                  </div>
                </div>
                
                <div className="text-sm space-y-1">
                  <div>
                    <span className="font-medium text-gray-700">Your answer: </span>
                    <span className={question.isCorrect ? 'text-green-600' : 'text-red-600'}>
                      {question.type === 'multiple-choice' || question.type === 'true-false'
                        ? question.options?.[question.userAnswer as number] || 'Not answered'
                        : question.userAnswer || 'Not answered'
                      }
                    </span>
                  </div>
                  
                  {!question.isCorrect && (
                    <div>
                      <span className="font-medium text-gray-700">Correct answer: </span>
                      <span className="text-green-600">
                        {question.type === 'multiple-choice' || question.type === 'true-false'
                          ? question.options?.[question.correctAnswer as number]
                          : question.correctAnswer
                        }
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button variant="outline" onClick={() => setShowResults(false)}>
            Review Questions
          </Button>
          
          {!passed && mockQuiz.attempts < mockQuiz.maxAttempts - 1 && (
            <Button variant="primary" onClick={handleRetakeQuiz}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Quiz
            </Button>
          )}
          
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Course
          </Button>
        </div>
      </div>
    );
  };

  const renderStartScreen = () => (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="h-8 w-8 text-blue-600" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{mockQuiz.title}</h1>
        <p className="text-gray-600 mb-6">{mockQuiz.description}</p>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-medium text-gray-900 mb-2">Instructions:</h3>
          <p className="text-sm text-gray-700 mb-4">{mockQuiz.instructions}</p>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Time Limit:</span>
              <span className="ml-2 text-gray-600">{mockQuiz.timeLimit} minutes</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Total Points:</span>
              <span className="ml-2 text-gray-600">{mockQuiz.totalPoints}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Passing Score:</span>
              <span className="ml-2 text-gray-600">{mockQuiz.passingScore}%</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Attempts:</span>
              <span className="ml-2 text-gray-600">{mockQuiz.attempts + 1}/{mockQuiz.maxAttempts}</span>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Course
          </Button>
          <Button variant="primary" onClick={handleStartQuiz}>
            Start Quiz
          </Button>
        </div>
      </div>
    </div>
  );

  if (!quizStarted) {
    return (
      <Layout variant="fullscreen">
        <Container className="py-8">
          {renderStartScreen()}
        </Container>
      </Layout>
    );
  }

  if (showResults) {
    return (
      <Layout variant="fullscreen">
        <Container className="py-8">
          {renderResults()}
        </Container>
      </Layout>
    );
  }

  return (
    <Layout variant="fullscreen">
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{mockQuiz.title}</h1>
              <div className="flex items-center space-x-4 mt-1">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className={`text-sm font-medium ${
                    timeRemaining < 300 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {formatTime(timeRemaining)}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  Question {currentQuestionIndex + 1} of {mockQuiz.questions.length}
                </div>
              </div>
            </div>
            
            <Button variant="primary" onClick={handleSubmitQuiz}>
              Submit Quiz
            </Button>
          </div>
          
          {/* Progress */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Question */}
            <div className="lg:col-span-3">
              {renderQuestion()}
              
              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <Button 
                  variant="outline" 
                  onClick={handlePreviousQuestion}
                  disabled={currentQuestionIndex === 0}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleFlagQuestion(currentQuestion.id)}
                    className={flaggedQuestions.has(currentQuestion.id) ? 'text-orange-600' : 'text-gray-500'}
                  >
                    <Flag className="h-4 w-4 mr-1" />
                    {flaggedQuestions.has(currentQuestion.id) ? 'Unflag' : 'Flag'}
                  </Button>
                </div>
                
                <Button 
                  variant={currentQuestionIndex === mockQuiz.questions.length - 1 ? 'primary' : 'outline'}
                  onClick={currentQuestionIndex === mockQuiz.questions.length - 1 ? handleSubmitQuiz : handleNextQuestion}
                >
                  {currentQuestionIndex === mockQuiz.questions.length - 1 ? 'Submit Quiz' : 'Next'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1">
              {renderQuestionNavigation()}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default QuizInterface;