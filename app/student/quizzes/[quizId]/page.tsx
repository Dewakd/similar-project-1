'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  ArrowRight, 
  Flag, 
  RotateCcw, 
  Play, 
  Pause, 
  BookOpen, 
  Target, 
  Award, 
  TrendingUp, 
  Calendar, 
  User, 
  FileText, 
  Brain
} from 'lucide-react'

// Mock quiz data based on ERD structure
const quizData = {
  id: 'quiz_001',
  unitId: 'unit_002',
  title: 'Data Types Quiz',
  description: 'Test your understanding of Python data types including integers, floats, strings, and booleans.',
  timeLimit: 15, // minutes
  totalQuestions: 5,
  passingScore: 70,
  status: 'published',
  unitTitle: 'Variables and Data Types',
  courseTitle: 'Introduction to Programming',
  questions: [
    {
      id: 'q1',
      type: 'multiple_choice',
      question: 'Which of the following is a valid integer in Python?',
      options: ['42', '"42"', '42.0', 'True'],
      correctAnswer: 0,
      points: 2,
      explanation: 'In Python, 42 is an integer. "42" is a string, 42.0 is a float, and True is a boolean.'
    },
    {
      id: 'q2',
      type: 'multiple_choice',
      question: 'What data type is the result of: type(3.14)?',
      options: ['int', 'float', 'str', 'bool'],
      correctAnswer: 1,
      points: 2,
      explanation: '3.14 is a floating-point number, so type(3.14) returns <class \'float\'>'
    },
    {
      id: 'q3',
      type: 'true_false',
      question: 'In Python, strings are mutable (can be changed after creation).',
      correctAnswer: false,
      points: 1,
      explanation: 'Strings in Python are immutable. Once created, they cannot be changed. Any operation that appears to modify a string actually creates a new string.'
    },
    {
      id: 'q4',
      type: 'multiple_choice',
      question: 'Which operator is used for string concatenation in Python?',
      options: ['+', '&', '||', '++'],
      correctAnswer: 0,
      points: 2,
      explanation: 'The + operator is used to concatenate (join) strings in Python. For example: "Hello" + " World" results in "Hello World".'
    },
    {
      id: 'q5',
      type: 'multiple_choice',
      question: 'What will be the output of: bool(0)?',
      options: ['True', 'False', '0', 'Error'],
      correctAnswer: 1,
      points: 3,
      explanation: 'In Python, bool(0) returns False because 0 is considered a "falsy" value. Other falsy values include empty strings, empty lists, and None.'
    }
  ]
}

// Mock student attempt data
const studentAttempts = [
  {
    id: 'attempt_001',
    quizId: 'quiz_001',
    studentId: 'student_001',
    startedAt: '2024-01-15T10:30:00Z',
    completedAt: '2024-01-15T10:42:00Z',
    score: 85,
    totalPoints: 10,
    earnedPoints: 8.5,
    passed: true,
    timeSpent: 12, // minutes
    answers: [
      { questionId: 'q1', selectedAnswer: 0, isCorrect: true, points: 2 },
      { questionId: 'q2', selectedAnswer: 1, isCorrect: true, points: 2 },
      { questionId: 'q3', selectedAnswer: true, isCorrect: false, points: 0 },
      { questionId: 'q4', selectedAnswer: 0, isCorrect: true, points: 2 },
      { questionId: 'q5', selectedAnswer: 1, isCorrect: true, points: 2.5 }
    ]
  }
]

export default function QuizTakingPage() {
  const params = useParams()
  const router = useRouter()
  const quizId = params.quizId as string
  
  const [quiz] = useState(quizData)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{[key: string]: any}>({})
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set())
  const [timeRemaining, setTimeRemaining] = useState(quiz.timeLimit * 60) // in seconds
  const [quizState, setQuizState] = useState<'not_started' | 'in_progress' | 'completed' | 'review'>('not_started')
  const [showResults, setShowResults] = useState(false)
  const [previousAttempts] = useState(studentAttempts)
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const totalQuestions = quiz.questions.length
  const answeredQuestions = Object.keys(answers).length
  const hasAttempted = previousAttempts.length > 0
  const lastAttempt = hasAttempted ? previousAttempts[previousAttempts.length - 1] : null

  // Timer effect
  useEffect(() => {
    if (quizState === 'in_progress' && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitQuiz()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [quizState, timeRemaining])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartQuiz = () => {
    setQuizState('in_progress')
    setTimeRemaining(quiz.timeLimit * 60)
  }

  const handleAnswerChange = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  const handleFlagQuestion = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  const handleSubmitQuiz = () => {
    setQuizState('completed')
    calculateResults()
  }

  const calculateResults = () => {
    let totalPoints = 0
    let earnedPoints = 0
    
    const results = quiz.questions.map(question => {
      const userAnswer = answers[question.id]
      const isCorrect = userAnswer === question.correctAnswer
      const points = isCorrect ? question.points : 0
      
      totalPoints += question.points
      earnedPoints += points
      
      return {
        questionId: question.id,
        selectedAnswer: userAnswer,
        isCorrect,
        points
      }
    })
    
    const score = Math.round((earnedPoints / totalPoints) * 100)
    const passed = score >= quiz.passingScore
    
    // In a real app, this would be sent to the backend
    console.log('Quiz Results:', {
      score,
      totalPoints,
      earnedPoints,
      passed,
      answers: results
    })
    
    setShowResults(true)
  }

  const handleReviewAnswers = () => {
    setQuizState('review')
    setCurrentQuestionIndex(0)
  }

  const getQuestionStatus = (index: number) => {
    const question = quiz.questions[index]
    const isAnswered = answers.hasOwnProperty(question.id)
    const isFlagged = flaggedQuestions.has(question.id)
    const isCurrent = index === currentQuestionIndex
    
    if (isCurrent) return 'current'
    if (isAnswered && isFlagged) return 'answered-flagged'
    if (isAnswered) return 'answered'
    if (isFlagged) return 'flagged'
    return 'unanswered'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'bg-blue-600 text-white'
      case 'answered': return 'bg-green-600 text-white'
      case 'answered-flagged': return 'bg-yellow-600 text-white'
      case 'flagged': return 'bg-red-600 text-white'
      default: return 'bg-gray-200 text-gray-700'
    }
  }

  if (quizState === 'not_started') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button 
            variant="outline" 
            onClick={() => router.back()}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Course
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quiz Information */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{quiz.courseTitle}</span>
                    <span>•</span>
                    <span>{quiz.unitTitle}</span>
                  </div>
                  <CardTitle className="text-2xl">{quiz.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-6">{quiz.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{quiz.timeLimit} minutes</div>
                        <div className="text-sm text-gray-600">Time limit</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{quiz.totalQuestions} questions</div>
                        <div className="text-sm text-gray-600">Total questions</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{quiz.passingScore}%</div>
                        <div className="text-sm text-gray-600">Passing score</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain className="h-5 w-5 text-gray-500" />
                      <div>
                        <div className="font-medium">{quiz.questions.reduce((sum, q) => sum + q.points, 0)} points</div>
                        <div className="text-sm text-gray-600">Total points</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h3 className="font-medium text-blue-900 mb-2">Instructions:</h3>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• You have {quiz.timeLimit} minutes to complete this quiz</li>
                      <li>• You can navigate between questions and change your answers</li>
                      <li>• Flag questions you want to review later</li>
                      <li>• Make sure to submit before time runs out</li>
                      <li>• You need {quiz.passingScore}% to pass</li>
                    </ul>
                  </div>

                  <Button 
                    onClick={handleStartQuiz}
                    className="w-full"
                    size="lg"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Previous Attempts */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Previous Attempts</CardTitle>
                </CardHeader>
                <CardContent>
                  {hasAttempted ? (
                    <div className="space-y-4">
                      {previousAttempts.map((attempt, index) => (
                        <div key={attempt.id} className="border rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-sm font-medium">Attempt {index + 1}</span>
                            <Badge className={attempt.passed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                              {attempt.passed ? 'Passed' : 'Failed'}
                            </Badge>
                          </div>
                          <div className="text-2xl font-bold mb-1">{attempt.score}%</div>
                          <div className="text-sm text-gray-600">
                            {attempt.earnedPoints}/{attempt.totalPoints} points
                          </div>
                          <div className="text-xs text-gray-500 mt-2">
                            {new Date(attempt.completedAt).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                      
                      {lastAttempt && lastAttempt.passed && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <div className="flex items-center space-x-2 text-green-800">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-sm font-medium">Quiz Completed</span>
                          </div>
                          <p className="text-sm text-green-700 mt-1">
                            You've already passed this quiz. You can retake it to improve your score.
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <Brain className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-600 text-sm">No previous attempts</p>
                      <p className="text-gray-500 text-xs">This will be your first attempt</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    const totalPoints = quiz.questions.reduce((sum, q) => sum + q.points, 0)
    const earnedPoints = quiz.questions.reduce((sum, q) => {
      const userAnswer = answers[q.id]
      return sum + (userAnswer === q.correctAnswer ? q.points : 0)
    }, 0)
    const score = Math.round((earnedPoints / totalPoints) * 100)
    const passed = score >= quiz.passingScore

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="text-center py-12">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                passed ? 'bg-green-100' : 'bg-red-100'
              }`}>
                {passed ? (
                  <CheckCircle className="h-10 w-10 text-green-600" />
                ) : (
                  <AlertCircle className="h-10 w-10 text-red-600" />
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {passed ? 'Congratulations!' : 'Keep Trying!'}
              </h1>
              
              <p className="text-gray-600 mb-8">
                {passed 
                  ? 'You have successfully passed the quiz.' 
                  : `You need ${quiz.passingScore}% to pass. Review the material and try again.`
                }
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div>
                  <div className={`text-3xl font-bold ${
                    passed ? 'text-green-600' : 'text-red-600'
                  }`}>{score}%</div>
                  <div className="text-sm text-gray-600">Final Score</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{earnedPoints}/{totalPoints}</div>
                  <div className="text-sm text-gray-600">Points Earned</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{answeredQuestions}/{totalQuestions}</div>
                  <div className="text-sm text-gray-600">Questions Answered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{formatTime(quiz.timeLimit * 60 - timeRemaining)}</div>
                  <div className="text-sm text-gray-600">Time Spent</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleReviewAnswers}>
                  <FileText className="h-4 w-4 mr-2" />
                  Review Answers
                </Button>
                <Button variant="outline" onClick={() => router.back()}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Course
                </Button>
                {!passed && (
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setQuizState('not_started')
                      setAnswers({})
                      setFlaggedQuestions(new Set())
                      setTimeRemaining(quiz.timeLimit * 60)
                      setShowResults(false)
                      setCurrentQuestionIndex(0)
                    }}
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Retake Quiz
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
            <p className="text-gray-600">{quiz.unitTitle} • {quiz.courseTitle}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
              timeRemaining < 300 ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
            }`}>
              <Clock className="h-4 w-4" />
              <span className="font-medium">{formatTime(timeRemaining)}</span>
            </div>
            {quizState === 'in_progress' && (
              <Button 
                onClick={() => setShowConfirmSubmit(true)}
                className="bg-green-600 hover:bg-green-700"
              >
                Submit Quiz
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                  {quiz.questions.map((_, index) => {
                    const status = getQuestionStatus(index)
                    return (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestionIndex(index)}
                        className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                          getStatusColor(status)
                        }`}
                        disabled={quizState === 'review'}
                      >
                        {index + 1}
                      </button>
                    )
                  })}
                </div>
                
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded"></div>
                    <span>Current</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-600 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-600 rounded"></div>
                    <span>Flagged</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-200 rounded"></div>
                    <span>Unanswered</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t text-sm">
                  <div className="flex justify-between">
                    <span>Progress:</span>
                    <span className="font-medium">{answeredQuestions}/{totalQuestions}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${(answeredQuestions / totalQuestions) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">
                      Question {currentQuestionIndex + 1} of {totalQuestions}
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {currentQuestion.points} point{currentQuestion.points !== 1 ? 's' : ''}
                    </p>
                  </div>
                  {quizState === 'in_progress' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleFlagQuestion(currentQuestion.id)}
                      className={flaggedQuestions.has(currentQuestion.id) ? 'bg-red-50 text-red-700' : ''}
                    >
                      <Flag className="h-4 w-4 mr-1" />
                      {flaggedQuestions.has(currentQuestion.id) ? 'Unflag' : 'Flag'}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {currentQuestion.question}
                  </h3>
                  
                  {currentQuestion.type === 'multiple_choice' && (
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => {
                        const isSelected = answers[currentQuestion.id] === index
                        const isCorrect = quizState === 'review' && index === currentQuestion.correctAnswer
                        const isWrong = quizState === 'review' && isSelected && index !== currentQuestion.correctAnswer
                        
                        return (
                          <label
                            key={index}
                            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                              quizState === 'review'
                                ? isCorrect
                                  ? 'bg-green-50 border-green-300'
                                  : isWrong
                                  ? 'bg-red-50 border-red-300'
                                  : 'bg-gray-50 border-gray-200'
                                : isSelected
                                ? 'bg-blue-50 border-blue-300'
                                : 'bg-white border-gray-200 hover:bg-gray-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={currentQuestion.id}
                              value={index}
                              checked={isSelected}
                              onChange={() => quizState === 'in_progress' && handleAnswerChange(currentQuestion.id, index)}
                              disabled={quizState === 'review'}
                              className="mr-3"
                            />
                            <span className="flex-1">{option}</span>
                            {quizState === 'review' && isCorrect && (
                              <CheckCircle className="h-5 w-5 text-green-600 ml-2" />
                            )}
                            {quizState === 'review' && isWrong && (
                              <AlertCircle className="h-5 w-5 text-red-600 ml-2" />
                            )}
                          </label>
                        )
                      })}
                    </div>
                  )}
                  
                  {currentQuestion.type === 'true_false' && (
                    <div className="space-y-3">
                      {[true, false].map((option) => {
                        const isSelected = answers[currentQuestion.id] === option
                        const isCorrect = quizState === 'review' && option === currentQuestion.correctAnswer
                        const isWrong = quizState === 'review' && isSelected && option !== currentQuestion.correctAnswer
                        
                        return (
                          <label
                            key={option.toString()}
                            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                              quizState === 'review'
                                ? isCorrect
                                  ? 'bg-green-50 border-green-300'
                                  : isWrong
                                  ? 'bg-red-50 border-red-300'
                                  : 'bg-gray-50 border-gray-200'
                                : isSelected
                                ? 'bg-blue-50 border-blue-300'
                                : 'bg-white border-gray-200 hover:bg-gray-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={currentQuestion.id}
                              value={option.toString()}
                              checked={isSelected}
                              onChange={() => quizState === 'in_progress' && handleAnswerChange(currentQuestion.id, option)}
                              disabled={quizState === 'review'}
                              className="mr-3"
                            />
                            <span className="flex-1">{option ? 'True' : 'False'}</span>
                            {quizState === 'review' && isCorrect && (
                              <CheckCircle className="h-5 w-5 text-green-600 ml-2" />
                            )}
                            {quizState === 'review' && isWrong && (
                              <AlertCircle className="h-5 w-5 text-red-600 ml-2" />
                            )}
                          </label>
                        )
                      })}
                    </div>
                  )}
                  
                  {quizState === 'review' && currentQuestion.explanation && (
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Explanation:</h4>
                      <p className="text-blue-800 text-sm">{currentQuestion.explanation}</p>
                    </div>
                  )}
                </div>
                
                {/* Navigation */}
                <div className="flex justify-between items-center pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                    disabled={currentQuestionIndex === 0}
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  
                  <span className="text-sm text-gray-600">
                    {currentQuestionIndex + 1} of {totalQuestions}
                  </span>
                  
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestionIndex(Math.min(totalQuestions - 1, currentQuestionIndex + 1))}
                    disabled={currentQuestionIndex === totalQuestions - 1}
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Submit Confirmation Modal */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Submit Quiz?</h2>
                <p className="text-gray-700 mb-4">
                  Are you sure you want to submit your quiz? You have answered {answeredQuestions} out of {totalQuestions} questions.
                </p>
                {answeredQuestions < totalQuestions && (
                  <p className="text-red-600 text-sm mb-4">
                    Warning: You have {totalQuestions - answeredQuestions} unanswered questions.
                  </p>
                )}
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setShowConfirmSubmit(false)}>
                    Continue Quiz
                  </Button>
                  <Button onClick={handleSubmitQuiz}>
                    Submit Quiz
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}