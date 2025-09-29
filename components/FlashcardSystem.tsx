'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Brain, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  RotateCcw, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Target, 
  BookOpen, 
  Shuffle, 
  Play, 
  Pause, 
  SkipForward, 
  Star, 
  Calendar, 
  BarChart3, 
  Filter, 
  Search, 
  Download, 
  Upload, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw, 
  Award, 
  Zap
} from 'lucide-react'

// Mock flashcard data based on ERD structure
const flashcardsData = [
  {
    id: 'flashcard_001',
    unitId: 'unit_002',
    front: 'What is a variable in Python?',
    back: 'A variable is a named storage location that holds data. In Python, variables are created when you assign a value to them using the = operator.',
    difficulty: 'easy',
    tags: ['variables', 'basics', 'python'],
    createdAt: '2024-01-10T10:30:00Z',
    lastReviewed: '2024-01-20T14:20:00Z',
    nextReview: '2024-01-22T14:20:00Z',
    reviewCount: 5,
    correctCount: 4,
    incorrectCount: 1,
    easeFactor: 2.5,
    interval: 2, // days
    unitTitle: 'Variables and Data Types',
    courseTitle: 'Introduction to Programming'
  },
  {
    id: 'flashcard_002',
    unitId: 'unit_002',
    front: 'What are the basic data types in Python?',
    back: 'The basic data types in Python are:\n• int (integers): whole numbers\n• float (floating-point): decimal numbers\n• str (strings): text\n• bool (boolean): True or False',
    difficulty: 'medium',
    tags: ['data-types', 'python', 'basics'],
    createdAt: '2024-01-10T11:00:00Z',
    lastReviewed: '2024-01-21T09:15:00Z',
    nextReview: '2024-01-23T09:15:00Z',
    reviewCount: 3,
    correctCount: 2,
    incorrectCount: 1,
    easeFactor: 2.3,
    interval: 1,
    unitTitle: 'Variables and Data Types',
    courseTitle: 'Introduction to Programming'
  },
  {
    id: 'flashcard_003',
    unitId: 'unit_004',
    front: 'How do you define a function in Python?',
    back: 'You define a function in Python using the "def" keyword:\n\ndef function_name(parameters):\n    # function body\n    return value  # optional',
    difficulty: 'medium',
    tags: ['functions', 'syntax', 'python'],
    createdAt: '2024-01-12T15:30:00Z',
    lastReviewed: '2024-01-19T16:45:00Z',
    nextReview: '2024-01-24T16:45:00Z',
    reviewCount: 2,
    correctCount: 1,
    incorrectCount: 1,
    easeFactor: 2.1,
    interval: 3,
    unitTitle: 'Functions and Methods',
    courseTitle: 'Introduction to Programming'
  },
  {
    id: 'flashcard_004',
    unitId: 'unit_006',
    front: 'What is a class in Python?',
    back: 'A class is a blueprint for creating objects. It defines attributes (data) and methods (functions) that the objects will have. Classes are defined using the "class" keyword.',
    difficulty: 'hard',
    tags: ['oop', 'classes', 'python'],
    createdAt: '2024-01-15T12:00:00Z',
    lastReviewed: null,
    nextReview: '2024-01-22T12:00:00Z',
    reviewCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    easeFactor: 2.5,
    interval: 1,
    unitTitle: 'Introduction to OOP',
    courseTitle: 'Introduction to Programming'
  }
]

const courseUnitsData = [
  { id: 'unit_001', title: 'Introduction to Python', courseTitle: 'Introduction to Programming' },
  { id: 'unit_002', title: 'Variables and Data Types', courseTitle: 'Introduction to Programming' },
  { id: 'unit_003', title: 'Control Structures', courseTitle: 'Introduction to Programming' },
  { id: 'unit_004', title: 'Functions and Methods', courseTitle: 'Introduction to Programming' },
  { id: 'unit_005', title: 'Data Structures - Lists', courseTitle: 'Introduction to Programming' },
  { id: 'unit_006', title: 'Introduction to OOP', courseTitle: 'Introduction to Programming' }
]

interface FlashcardSystemProps {
  mode?: 'creator' | 'study'
  unitId?: string
  onClose?: () => void
}

export default function FlashcardSystem({ mode = 'study', unitId, onClose }: FlashcardSystemProps) {
  const [flashcards, setFlashcards] = useState(flashcardsData)
  const [currentView, setCurrentView] = useState<'list' | 'study' | 'create' | 'edit'>('list')
  const [selectedFlashcard, setSelectedFlashcard] = useState<any>(null)
  const [studySession, setStudySession] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [tagFilter, setTagFilter] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const filteredFlashcards = flashcards.filter(card => {
    const matchesSearch = card.front.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.back.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesDifficulty = difficultyFilter === 'all' || card.difficulty === difficultyFilter
    const matchesTag = !tagFilter || card.tags.some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase()))
    const matchesUnit = !unitId || card.unitId === unitId
    return matchesSearch && matchesDifficulty && matchesTag && matchesUnit
  })

  const getDueCards = () => {
    const now = new Date()
    return filteredFlashcards.filter(card => 
      !card.nextReview || new Date(card.nextReview) <= now
    )
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'hard': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 80) return 'text-green-600'
    if (accuracy >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const calculateAccuracy = (card: any) => {
    if (card.reviewCount === 0) return 0
    return Math.round((card.correctCount / card.reviewCount) * 100)
  }

  const startStudySession = (cards: any[] = filteredFlashcards) => {
    if (cards.length === 0) return
    
    const shuffledCards = [...cards].sort(() => Math.random() - 0.5)
    setStudySession({
      cards: shuffledCards,
      currentIndex: 0,
      showAnswer: false,
      results: []
    })
    setCurrentView('study')
  }

  const handleCardResponse = (isCorrect: boolean) => {
    if (!studySession) return

    const currentCard = studySession.cards[studySession.currentIndex]
    const updatedCard = {
      ...currentCard,
      reviewCount: currentCard.reviewCount + 1,
      correctCount: currentCard.correctCount + (isCorrect ? 1 : 0),
      incorrectCount: currentCard.incorrectCount + (isCorrect ? 0 : 1),
      lastReviewed: new Date().toISOString()
    }

    // Simple spaced repetition algorithm
    let newInterval = currentCard.interval
    let newEaseFactor = currentCard.easeFactor

    if (isCorrect) {
      newInterval = Math.ceil(currentCard.interval * currentCard.easeFactor)
      newEaseFactor = Math.max(1.3, currentCard.easeFactor + 0.1)
    } else {
      newInterval = 1
      newEaseFactor = Math.max(1.3, currentCard.easeFactor - 0.2)
    }

    updatedCard.interval = newInterval
    updatedCard.easeFactor = newEaseFactor
    updatedCard.nextReview = new Date(Date.now() + newInterval * 24 * 60 * 60 * 1000).toISOString()

    // Update flashcards
    setFlashcards(prev => prev.map(card => 
      card.id === currentCard.id ? updatedCard : card
    ))

    // Update session
    const newResults = [...studySession.results, { cardId: currentCard.id, isCorrect }]
    
    if (studySession.currentIndex < studySession.cards.length - 1) {
      setStudySession({
        ...studySession,
        currentIndex: studySession.currentIndex + 1,
        showAnswer: false,
        results: newResults
      })
    } else {
      // Session complete
      setStudySession({
        ...studySession,
        results: newResults,
        completed: true
      })
    }
  }

  const handleCreateFlashcard = (cardData: any) => {
    const newCard = {
      id: `flashcard_${Date.now()}`,
      ...cardData,
      createdAt: new Date().toISOString(),
      lastReviewed: null,
      nextReview: new Date().toISOString(),
      reviewCount: 0,
      correctCount: 0,
      incorrectCount: 0,
      easeFactor: 2.5,
      interval: 1
    }
    setFlashcards([...flashcards, newCard])
    setShowCreateModal(false)
  }

  const handleEditFlashcard = (cardData: any) => {
    setFlashcards(flashcards.map(card => 
      card.id === selectedFlashcard.id 
        ? { ...card, ...cardData }
        : card
    ))
    setShowEditModal(false)
    setSelectedFlashcard(null)
  }

  const handleDeleteFlashcard = (cardId: string) => {
    setFlashcards(flashcards.filter(card => card.id !== cardId))
  }

  const stats = {
    total: filteredFlashcards.length,
    due: getDueCards().length,
    mastered: filteredFlashcards.filter(card => calculateAccuracy(card) >= 80 && card.reviewCount >= 3).length,
    learning: filteredFlashcards.filter(card => card.reviewCount > 0 && calculateAccuracy(card) < 80).length,
    new: filteredFlashcards.filter(card => card.reviewCount === 0).length
  }

  if (currentView === 'study' && studySession) {
    if (studySession.completed) {
      const correctAnswers = studySession.results.filter((r: any) => r.isCorrect).length
      const accuracy = Math.round((correctAnswers / studySession.results.length) * 100)

      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full">
            <CardContent className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <Award className="h-10 w-10 text-green-600" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Study Session Complete!</h1>
              <p className="text-gray-600 mb-8">Great job reviewing your flashcards.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div>
                  <div className={`text-3xl font-bold ${getAccuracyColor(accuracy)}`}>{accuracy}%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{correctAnswers}/{studySession.results.length}</div>
                  <div className="text-sm text-gray-600">Correct Answers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{studySession.cards.length}</div>
                  <div className="text-sm text-gray-600">Cards Reviewed</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => startStudySession(getDueCards())}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Study Again
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setCurrentView('list')
                    setStudySession(null)
                  }}
                >
                  Back to Flashcards
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }

    const currentCard = studySession.cards[studySession.currentIndex]
    const progress = ((studySession.currentIndex + 1) / studySession.cards.length) * 100

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* Progress Header */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Card {studySession.currentIndex + 1} of {studySession.cards.length}
              </span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setCurrentView('list')
                  setStudySession(null)
                }}
              >
                Exit Study
              </Button>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Flashcard */}
          <Card className="mb-6">
            <CardContent className="min-h-[400px] flex flex-col justify-center">
              <div className="text-center">
                <div className="mb-4">
                  <Badge className={getDifficultyColor(currentCard.difficulty)}>
                    {currentCard.difficulty}
                  </Badge>
                </div>
                
                <div className="mb-8">
                  {!studySession.showAnswer ? (
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">Question</h2>
                      <p className="text-lg text-gray-700 whitespace-pre-line">{currentCard.front}</p>
                    </div>
                  ) : (
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">Answer</h2>
                      <p className="text-lg text-gray-700 whitespace-pre-line">{currentCard.back}</p>
                    </div>
                  )}
                </div>
                
                {!studySession.showAnswer ? (
                  <Button 
                    onClick={() => setStudySession({ ...studySession, showAnswer: true })}
                    size="lg"
                  >
                    <Eye className="h-5 w-5 mr-2" />
                    Show Answer
                  </Button>
                ) : (
                  <div className="flex justify-center space-x-4">
                    <Button 
                      onClick={() => handleCardResponse(false)}
                      variant="outline"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      size="lg"
                    >
                      <XCircle className="h-5 w-5 mr-2" />
                      Incorrect
                    </Button>
                    <Button 
                      onClick={() => handleCardResponse(true)}
                      className="bg-green-600 hover:bg-green-700"
                      size="lg"
                    >
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Correct
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Card Info */}
          <Card>
            <CardContent>
              <div className="flex justify-between items-center text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <span>Unit: {currentCard.unitTitle}</span>
                  <span>•</span>
                  <span>Reviews: {currentCard.reviewCount}</span>
                  {currentCard.reviewCount > 0 && (
                    <>
                      <span>•</span>
                      <span>Accuracy: {calculateAccuracy(currentCard)}%</span>
                    </>
                  )}
                </div>
                <div className="flex space-x-2">
                  {currentCard.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Flashcards</h1>
            <p className="text-gray-600 mt-1">
              {unitId ? 'Study flashcards for this unit' : 'Study and manage your flashcards'}
            </p>
          </div>
          <div className="flex space-x-3">
            {mode === 'creator' && (
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Flashcard
              </Button>
            )}
            {onClose && (
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Cards</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-red-600">{stats.due}</div>
              <div className="text-sm text-gray-600">Due for Review</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.mastered}</div>
              <div className="text-sm text-gray-600">Mastered</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{stats.learning}</div>
              <div className="text-sm text-gray-600">Learning</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.new}</div>
              <div className="text-sm text-gray-600">New</div>
            </CardContent>
          </Card>
        </div>

        {/* Study Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Button 
            onClick={() => startStudySession(getDueCards())}
            disabled={stats.due === 0}
            className="h-16 text-lg"
          >
            <Clock className="h-6 w-6 mr-3" />
            Study Due Cards ({stats.due})
          </Button>
          <Button 
            variant="outline"
            onClick={() => startStudySession()}
            disabled={stats.total === 0}
            className="h-16 text-lg"
          >
            <Shuffle className="h-6 w-6 mr-3" />
            Study All Cards
          </Button>
          <Button 
            variant="outline"
            onClick={() => startStudySession(filteredFlashcards.filter(card => card.reviewCount === 0))}
            disabled={stats.new === 0}
            className="h-16 text-lg"
          >
            <Star className="h-6 w-6 mr-3" />
            Study New Cards ({stats.new})
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search flashcards..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Difficulties</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
                <input
                  type="text"
                  placeholder="Filter by tag"
                  value={tagFilter}
                  onChange={(e) => setTagFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flashcards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredFlashcards.map((card) => {
            const accuracy = calculateAccuracy(card)
            const isDue = !card.nextReview || new Date(card.nextReview) <= new Date()
            
            return (
              <Card key={card.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getDifficultyColor(card.difficulty)}>
                          {card.difficulty}
                        </Badge>
                        {isDue && (
                          <Badge className="bg-red-100 text-red-800">
                            Due
                          </Badge>
                        )}
                        {accuracy >= 80 && card.reviewCount >= 3 && (
                          <Badge className="bg-green-100 text-green-800">
                            Mastered
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-sm text-gray-600">{card.unitTitle}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <p className="text-gray-900 font-medium mb-2 line-clamp-2">{card.front}</p>
                    <p className="text-gray-600 text-sm line-clamp-3">{card.back}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {card.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <span className="text-gray-600">Reviews:</span>
                      <span className="ml-1 font-medium">{card.reviewCount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Accuracy:</span>
                      <span className={`ml-1 font-medium ${getAccuracyColor(accuracy)}`}>
                        {card.reviewCount > 0 ? `${accuracy}%` : 'N/A'}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-gray-600">Next Review:</span>
                      <span className="ml-1 font-medium">
                        {card.nextReview 
                          ? new Date(card.nextReview).toLocaleDateString()
                          : 'Not scheduled'
                        }
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => startStudySession([card])}
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Study
                    </Button>
                    {mode === 'creator' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            setSelectedFlashcard(card)
                            setShowEditModal(true)
                          }}
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteFlashcard(card.id)}
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredFlashcards.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Brain className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No flashcards found</h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || difficultyFilter !== 'all' || tagFilter
                  ? 'Try adjusting your search or filter criteria.'
                  : 'Create your first flashcard to get started.'
                }
              </p>
              {mode === 'creator' && !searchTerm && difficultyFilter === 'all' && !tagFilter && (
                <Button onClick={() => setShowCreateModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Flashcard
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Create Flashcard Modal */}
        {showCreateModal && (
          <FlashcardFormModal
            title="Create New Flashcard"
            onSubmit={handleCreateFlashcard}
            onClose={() => setShowCreateModal(false)}
            units={courseUnitsData}
            defaultUnitId={unitId}
          />
        )}

        {/* Edit Flashcard Modal */}
        {showEditModal && selectedFlashcard && (
          <FlashcardFormModal
            title="Edit Flashcard"
            flashcard={selectedFlashcard}
            onSubmit={handleEditFlashcard}
            onClose={() => {
              setShowEditModal(false)
              setSelectedFlashcard(null)
            }}
            units={courseUnitsData}
          />
        )}
      </div>
    </div>
  )
}

// Flashcard Form Modal Component
function FlashcardFormModal({ 
  title, 
  flashcard, 
  onSubmit, 
  onClose, 
  units,
  defaultUnitId
}: { 
  title: string
  flashcard?: any
  onSubmit: (data: any) => void
  onClose: () => void
  units: any[]
  defaultUnitId?: string
}) {
  const [formData, setFormData] = useState({
    front: flashcard?.front || '',
    back: flashcard?.back || '',
    unitId: flashcard?.unitId || defaultUnitId || '',
    difficulty: flashcard?.difficulty || 'medium',
    tags: flashcard?.tags?.join(', ') || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const selectedUnit = units.find(u => u.id === formData.unitId)
    onSubmit({
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      unitTitle: selectedUnit?.title || '',
      courseTitle: selectedUnit?.courseTitle || ''
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Front (Question) *
              </label>
              <textarea
                required
                rows={3}
                value={formData.front}
                onChange={(e) => setFormData({ ...formData, front: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter the question or prompt"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Back (Answer) *
              </label>
              <textarea
                required
                rows={4}
                value={formData.back}
                onChange={(e) => setFormData({ ...formData, back: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter the answer or explanation"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Learning Unit *
              </label>
              <select
                required
                value={formData.unitId}
                onChange={(e) => setFormData({ ...formData, unitId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a unit</option>
                {units.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.title} - {unit.courseTitle}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty *
                </label>
                <select
                  required
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., variables, python, basics"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {flashcard ? 'Update Flashcard' : 'Create Flashcard'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}