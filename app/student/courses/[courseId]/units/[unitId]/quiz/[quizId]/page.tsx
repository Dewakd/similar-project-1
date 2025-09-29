'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  ArrowRight, 
  HelpCircle, 
  AlertTriangle, 
  Target, 
  Award, 
  RotateCcw, 
  Flag, 
  Eye, 
  EyeOff, 
  Play, 
  Pause, 
  Square, 
  CheckSquare, 
  Circle, 
  Disc, 
  X, 
  Check, 
  AlertCircle, 
  Info, 
  BookOpen, 
  Brain, 
  TrendingUp, 
  BarChart3, 
  Star, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare, 
  Share2, 
  Download, 
  Home, 
  List, 
  Navigation, 
  Timer, 
  Zap, 
  Lightbulb, 
  Users, 
  Calendar
} from 'lucide-react';

// Mock quiz data based on QUIZZES table
const quizData = {
  id: 1,
  unitId: 4,
  title: 'Linear Regression Concepts',
  description: 'Test your understanding of linear regression theory and applications',
  totalQuestions: 10,
  timeLimit: 30, // minutes
  maxAttempts: 3,
  passingScore: 70,
  isRequired: true,
  instructions: 'Answer all questions to the best of your ability. You have 30 minutes to complete this quiz. Make sure to review your answers before submitting.',
  createdAt: '2024-01-10',
  updatedAt: '2024-01-15'
};

// Mock questions with different types
const questions = [
  {
    id: 1,
    quizId: 1,
    questionText: 'What is the primary goal of linear regression?',
    questionType: 'multiple_choice',
    points: 10,
    orderIndex: 1,
    options: [
      { id: 1, text: 'To classify data into categories', isCorrect: false },
      { id: 2, text: 'To find the best line that fits through data points', isCorrect: true },
      { id: 3, text: 'To cluster similar data points', isCorrect: false },
      { id: 4, text: 'To reduce data dimensionality', isCorrect: false }
    ],
    explanation: 'Linear regression aims to find the best-fitting line through data points to predict continuous values.'
  },
  {
    id: 2,
    quizId: 1,
    questionText: 'Which of the following are assumptions of linear regression? (Select all that apply)',
    questionType: 'multiple_select',
    points: 15,
    orderIndex: 2,
    options: [
      { id: 5, text: 'Linear relationship between variables', isCorrect: true },
      { id: 6, text: 'Independence of residuals', isCorrect: true },
      { id: 7, text: 'Normal distribution of residuals', isCorrect: true },
      { id: 8, text: 'Categorical target variable', isCorrect: false }
    ],
    explanation: 'Linear regression assumes linearity, independence, normality, and homoscedasticity of residuals.'
  },
  {
    id: 3,
    quizId: 1,
    questionText: 'The coefficient of determination (R²) measures the _______ of variance explained by the model.',
    questionType: 'fill_blank',
    points: 10,
    orderIndex: 3,
    correctAnswer: 'proportion',
    acceptableAnswers: ['proportion', 'percentage', 'amount', 'fraction'],
    explanation: 'R² represents the proportion of variance in the dependent variable explained by the independent variables.'
  },
  {
    id: 4,
    quizId: 1,
    questionText: 'True or False: Linear regression can only be used with one independent variable.',
    questionType: 'true_false',
    points: 5,
    orderIndex: 4,
    correctAnswer: false,
    explanation: 'Linear regression can handle multiple independent variables (multiple linear regression).'
  },
  {
    id: 5,
    quizId: 1,
    questionText: 'Explain the difference between simple and multiple linear regression.',
    questionType: 'short_answer',
    points: 20,
    orderIndex: 5,
    sampleAnswer: 'Simple linear regression uses one independent variable to predict the dependent variable, while multiple linear regression uses two or more independent variables.',
    explanation: 'The key difference is the number of independent variables used in the model.'
  }
];

// Mock student's previous attempts
const previousAttempts = [
  {
    id: 1,
    attemptNumber: 1,
    score: 85,
    completedAt: '2024-01-18',
    timeSpent: 22,
    answers: [
      { questionId: 1, selectedOptions: [2], textAnswer: null, isCorrect: true },
      { questionId: 2, selectedOptions: [5, 6, 7], textAnswer: null, isCorrect: true },
      { questionId: 3, selectedOptions: [], textAnswer: 'proportion', isCorrect: true },
      { questionId: 4, selectedOptions: [], textAnswer: 'false', isCorrect: true },
      { questionId: 5, selectedOptions: [], textAnswer: 'Simple uses one variable, multiple uses many variables', isCorrect: false }
    ]
  }
];

export default function QuizPage() {
  const params = useParams();
  const [quizState, setQuizState] = useState('instructions'); // instructions, taking, review, results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(quizData.timeLimit * 60); // in seconds
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
  const [showResults, setShowResults] = useState(false);
  const [quizScore, setQuizScore] = useState(null);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isTimerActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            setIsTimerActive(false);
            handleSubmitQuiz();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else if (timeRemaining === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeRemaining]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startQuiz = () => {
    setQuizState('taking');
    setIsTimerActive(true);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleMultipleChoice = (questionId, optionId) => {
    handleAnswerChange(questionId, { selectedOptions: [optionId] });
  };

  const handleMultipleSelect = (questionId, optionId) => {
    const currentAnswer = answers[questionId] || { selectedOptions: [] };
    const selectedOptions = currentAnswer.selectedOptions || [];
    
    if (selectedOptions.includes(optionId)) {
      handleAnswerChange(questionId, {
        selectedOptions: selectedOptions.filter(id => id !== optionId)
      });
    } else {
      handleAnswerChange(questionId, {
        selectedOptions: [...selectedOptions, optionId]
      });
    }
  };

  const handleTextAnswer = (questionId, text) => {
    handleAnswerChange(questionId, { textAnswer: text });
  };

  const handleTrueFalse = (questionId, value) => {
    handleAnswerChange(questionId, { textAnswer: value.toString() });
  };

  const toggleFlag = (questionIndex) => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(questionIndex)) {
      newFlagged.delete(questionIndex);
    } else {
      newFlagged.add(questionIndex);
    }
    setFlaggedQuestions(newFlagged);
  };

  const goToQuestion = (index) => {
    setCurrentQuestion(index);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setIsTimerActive(false);
    
    // Calculate score
    let totalPoints = 0;
    let earnedPoints = 0;
    
    questions.forEach(question => {
      totalPoints += question.points;
      const answer = answers[question.id];
      
      if (answer) {
        switch (question.questionType) {
          case 'multiple_choice':
            const correctOption = question.options.find(opt => opt.isCorrect);
            if (answer.selectedOptions && answer.selectedOptions.includes(correctOption.id)) {
              earnedPoints += question.points;
            }
            break;
          case 'multiple_select':
            const correctOptions = question.options.filter(opt => opt.isCorrect).map(opt => opt.id);
            const selectedOptions = answer.selectedOptions || [];
            if (correctOptions.length === selectedOptions.length && 
                correctOptions.every(id => selectedOptions.includes(id))) {
              earnedPoints += question.points;
            }
            break;
          case 'fill_blank':
            if (answer.textAnswer && 
                question.acceptableAnswers.some(acceptable => 
                  answer.textAnswer.toLowerCase().trim() === acceptable.toLowerCase())) {
              earnedPoints += question.points;
            }
            break;
          case 'true_false':
            if (answer.textAnswer && 
                answer.textAnswer.toLowerCase() === question.correctAnswer.toString()) {
              earnedPoints += question.points;
            }
            break;
          case 'short_answer':
            // For demo purposes, give partial credit
            if (answer.textAnswer && answer.textAnswer.length > 10) {
              earnedPoints += Math.floor(question.points * 0.7);
            }
            break;
        }
      }
    });
    
    const score = Math.round((earnedPoints / totalPoints) * 100);
    setQuizScore(score);
    setQuizState('results');
  };

  const reviewAnswers = () => {
    setQuizState('review');
    setCurrentQuestion(0);
    setShowExplanations(true);
  };

  const retakeQuiz = () => {
    setQuizState('instructions');
    setCurrentQuestion(0);
    setAnswers({});
    setTimeRemaining(quizData.timeLimit * 60);
    setIsTimerActive(false);
    setFlaggedQuestions(new Set());
    setShowExplanations(false);
    setQuizScore(null);
  };

  const getQuestionStatus = (index) => {
    const question = questions[index];
    const answer = answers[question.id];
    
    if (!answer) return 'unanswered';
    
    if (answer.selectedOptions && answer.selectedOptions.length > 0) return 'answered';
    if (answer.textAnswer && answer.textAnswer.trim()) return 'answered';
    
    return 'unanswered';
  };

  const renderQuestion = (question, isReview = false) => {
    const answer = answers[question.id];
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-medium text-gray-500">Question {question.orderIndex}</span>
              <Badge variant="outline">{question.points} points</Badge>
              {flaggedQuestions.has(currentQuestion) && (
                <Badge className="bg-yellow-100 text-yellow-800">
                  <Flag className="mr-1 h-3 w-3" />
                  Flagged
                </Badge>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.questionText}</h3>
          </div>
          
          {!isReview && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => toggleFlag(currentQuestion)}
              className={flaggedQuestions.has(currentQuestion) ? 'text-yellow-600' : 'text-gray-400'}
            >
              <Flag className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Multiple Choice */}
        {question.questionType === 'multiple_choice' && (
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = answer?.selectedOptions?.includes(option.id);
              const isCorrect = option.isCorrect;
              const showCorrectness = isReview && showExplanations;
              
              return (
                <div 
                  key={option.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected 
                      ? showCorrectness 
                        ? isCorrect 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : 'border-blue-500 bg-blue-50'
                      : showCorrectness && isCorrect
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => !isReview && handleMultipleChoice(question.id, option.id)}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="text-gray-900">{option.text}</span>
                    {showCorrectness && isCorrect && (
                      <Check className="h-4 w-4 text-green-600 ml-auto" />
                    )}
                    {showCorrectness && isSelected && !isCorrect && (
                      <X className="h-4 w-4 text-red-600 ml-auto" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Multiple Select */}
        {question.questionType === 'multiple_select' && (
          <div className="space-y-3">
            <p className="text-sm text-gray-600 mb-3">Select all that apply:</p>
            {question.options.map((option) => {
              const isSelected = answer?.selectedOptions?.includes(option.id);
              const isCorrect = option.isCorrect;
              const showCorrectness = isReview && showExplanations;
              
              return (
                <div 
                  key={option.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected 
                      ? showCorrectness 
                        ? isCorrect 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : 'border-blue-500 bg-blue-50'
                      : showCorrectness && isCorrect
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => !isReview && handleMultipleSelect(question.id, option.id)}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 border-2 rounded flex items-center justify-center ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && <Check className="h-3 w-3 text-white" />}
                    </div>
                    <span className="text-gray-900">{option.text}</span>
                    {showCorrectness && isCorrect && (
                      <Check className="h-4 w-4 text-green-600 ml-auto" />
                    )}
                    {showCorrectness && isSelected && !isCorrect && (
                      <X className="h-4 w-4 text-red-600 ml-auto" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Fill in the Blank */}
        {question.questionType === 'fill_blank' && (
          <div className="space-y-3">
            <input
              type="text"
              value={answer?.textAnswer || ''}
              onChange={(e) => !isReview && handleTextAnswer(question.id, e.target.value)}
              placeholder="Type your answer here..."
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                isReview && showExplanations
                  ? question.acceptableAnswers.some(acceptable => 
                      answer?.textAnswer?.toLowerCase().trim() === acceptable.toLowerCase())
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-gray-300'
              }`}
              disabled={isReview}
            />
            {isReview && showExplanations && (
              <div className="text-sm text-gray-600">
                <span className="font-medium">Acceptable answers:</span> {question.acceptableAnswers.join(', ')}
              </div>
            )}
          </div>
        )}

        {/* True/False */}
        {question.questionType === 'true_false' && (
          <div className="space-y-3">
            {['true', 'false'].map((option) => {
              const isSelected = answer?.textAnswer === option;
              const isCorrect = option === question.correctAnswer.toString();
              const showCorrectness = isReview && showExplanations;
              
              return (
                <div 
                  key={option}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected 
                      ? showCorrectness 
                        ? isCorrect 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : 'border-blue-500 bg-blue-50'
                      : showCorrectness && isCorrect
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => !isReview && handleTrueFalse(question.id, option === 'true')}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="text-gray-900 capitalize">{option}</span>
                    {showCorrectness && isCorrect && (
                      <Check className="h-4 w-4 text-green-600 ml-auto" />
                    )}
                    {showCorrectness && isSelected && !isCorrect && (
                      <X className="h-4 w-4 text-red-600 ml-auto" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Short Answer */}
        {question.questionType === 'short_answer' && (
          <div className="space-y-3">
            <textarea
              value={answer?.textAnswer || ''}
              onChange={(e) => !isReview && handleTextAnswer(question.id, e.target.value)}
              placeholder="Type your answer here..."
              rows={4}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                isReview && showExplanations
                  ? answer?.textAnswer && answer.textAnswer.length > 10
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-gray-300'
              }`}
              disabled={isReview}
            />
            {isReview && showExplanations && (
              <div className="text-sm text-gray-600">
                <span className="font-medium">Sample answer:</span> {question.sampleAnswer}
              </div>
            )}
          </div>
        )}

        {/* Explanation */}
        {isReview && showExplanations && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start space-x-2">
              <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Explanation</h4>
                <p className="text-blue-800 text-sm">{question.explanation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Unit
              </Button>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900">{quizData.title}</h1>
                <p className="text-sm text-gray-600">{quizData.totalQuestions} questions • {quizData.timeLimit} minutes</p>
              </div>
            </div>
            
            {(quizState === 'taking' || quizState === 'review') && (
              <div className="flex items-center space-x-4">
                {quizState === 'taking' && (
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-lg ${
                    timeRemaining < 300 ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    <Clock className="h-4 w-4" />
                    <span className="font-mono font-medium">{formatTime(timeRemaining)}</span>
                  </div>
                )}
                
                {quizState === 'review' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowExplanations(!showExplanations)}
                  >
                    {showExplanations ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                    {showExplanations ? 'Hide' : 'Show'} Explanations
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Instructions */}
        {quizState === 'instructions' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HelpCircle className="mr-2 h-5 w-5" />
                  Quiz Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">{quizData.instructions}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Questions:</span>
                    <span className="ml-2 text-gray-600">{quizData.totalQuestions}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Time Limit:</span>
                    <span className="ml-2 text-gray-600">{quizData.timeLimit} minutes</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Attempts Remaining:</span>
                    <span className="ml-2 text-gray-600">{quizData.maxAttempts - previousAttempts.length}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Passing Score:</span>
                    <span className="ml-2 text-gray-600">{quizData.passingScore}%</span>
                  </div>
                </div>
                
                {quizData.isRequired && (
                  <div className="flex items-center space-x-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    <span className="text-yellow-800 text-sm font-medium">This quiz is required to complete the unit.</span>
                  </div>
                )}
                
                {previousAttempts.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Previous Attempts:</h4>
                    {previousAttempts.map((attempt) => (
                      <div key={attempt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <div>
                          <span className="font-medium">Attempt {attempt.attemptNumber}</span>
                          <span className="ml-4 text-gray-600">Completed: {attempt.completedAt}</span>
                        </div>
                        <div className="text-right">
                          <div className={`font-bold ${
                            attempt.score >= quizData.passingScore ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {attempt.score}%
                          </div>
                          <div className="text-sm text-gray-500">
                            {attempt.timeSpent} minutes
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex justify-center pt-4">
                  <Button 
                    size="lg"
                    onClick={startQuiz}
                    disabled={previousAttempts.length >= quizData.maxAttempts}
                  >
                    <Play className="mr-2 h-5 w-5" />
                    {previousAttempts.length === 0 ? 'Start Quiz' : 'Retake Quiz'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Taking Quiz */}
        {(quizState === 'taking' || quizState === 'review') && (
          <div className="grid grid-cols-4 gap-6">
            {/* Question Navigation */}
            <div className="col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-sm">Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {questions.map((_, index) => {
                      const status = getQuestionStatus(index);
                      const isCurrent = index === currentQuestion;
                      const isFlagged = flaggedQuestions.has(index);
                      
                      return (
                        <button
                          key={index}
                          onClick={() => goToQuestion(index)}
                          className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors relative ${
                            isCurrent
                              ? 'bg-blue-600 text-white'
                              : status === 'answered'
                                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {index + 1}
                          {isFlagged && (
                            <Flag className="absolute -top-1 -right-1 h-3 w-3 text-yellow-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  
                  <div className="mt-4 space-y-2 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-100 rounded"></div>
                      <span className="text-gray-600">Answered</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-gray-100 rounded"></div>
                      <span className="text-gray-600">Not answered</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Flag className="h-3 w-3 text-yellow-500" />
                      <span className="text-gray-600">Flagged</span>
                    </div>
                  </div>
                  
                  {quizState === 'taking' && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={handleSubmitQuiz}
                      >
                        Submit Quiz
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Question Content */}
            <div className="col-span-3">
              <Card>
                <CardContent className="p-8">
                  {renderQuestion(questions[currentQuestion], quizState === 'review')}
                  
                  {/* Navigation */}
                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                    <Button 
                      variant="outline"
                      onClick={previousQuestion}
                      disabled={currentQuestion === 0}
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    
                    <span className="text-sm text-gray-500">
                      Question {currentQuestion + 1} of {questions.length}
                    </span>
                    
                    <Button 
                      variant="outline"
                      onClick={nextQuestion}
                      disabled={currentQuestion === questions.length - 1}
                    >
                      Next
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Results */}
        {quizState === 'results' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="mr-2 h-5 w-5" />
                  Quiz Results
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Score Display */}
                <div className="text-center">
                  <div className={`text-6xl font-bold mb-2 ${
                    quizScore >= quizData.passingScore ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {quizScore}%
                  </div>
                  <div className={`text-lg font-medium mb-4 ${
                    quizScore >= quizData.passingScore ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {quizScore >= quizData.passingScore ? 'Passed!' : 'Did not pass'}
                  </div>
                  <p className="text-gray-600">
                    You need {quizData.passingScore}% to pass this quiz.
                  </p>
                </div>
                
                {/* Performance Breakdown */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{questions.length}</div>
                    <div className="text-sm text-gray-600">Total Questions</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {Object.keys(answers).length}
                    </div>
                    <div className="text-sm text-gray-600">Answered</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">
                      {Math.floor((quizData.timeLimit * 60 - timeRemaining) / 60)}
                    </div>
                    <div className="text-sm text-gray-600">Minutes Used</div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" onClick={reviewAnswers}>
                    <Eye className="mr-2 h-4 w-4" />
                    Review Answers
                  </Button>
                  
                  {previousAttempts.length + 1 < quizData.maxAttempts && quizScore < quizData.passingScore && (
                    <Button onClick={retakeQuiz}>
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Retake Quiz
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline"
                    onClick={() => window.history.back()}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Unit
                  </Button>
                </div>
                
                {/* Feedback */}
                {quizScore >= quizData.passingScore ? (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-green-900 mb-1">Congratulations!</h4>
                        <p className="text-green-800 text-sm">
                          You have successfully passed this quiz. You can now proceed to the next unit or review your answers to reinforce your learning.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-red-900 mb-1">Keep Learning!</h4>
                        <p className="text-red-800 text-sm">
                          Don't worry! Review the course materials and try again. You have {quizData.maxAttempts - previousAttempts.length - 1} attempts remaining.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}