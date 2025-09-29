'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Shuffle, 
  Eye, 
  EyeOff, 
  Brain, 
  Target, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Star, 
  Zap, 
  BookOpen, 
  BarChart3, 
  Timer, 
  Award, 
  Lightbulb, 
  RefreshCw, 
  Play, 
  Pause, 
  Square, 
  Volume2, 
  VolumeX, 
  Settings, 
  Filter, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Download, 
  Upload, 
  Share2, 
  Heart, 
  HeartOff, 
  Flag, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  Home, 
  List, 
  Grid, 
  Layers, 
  Calendar, 
  Users, 
  Info, 
  HelpCircle
} from 'lucide-react';

// Mock flashcard set data based on FLASHCARD_SETS table
const flashcardSetData = {
  id: 1,
  unitId: 4,
  title: 'Linear Regression Key Terms',
  description: 'Essential vocabulary and concepts for understanding linear regression',
  totalCards: 15,
  createdAt: '2024-01-10',
  updatedAt: '2024-01-15',
  difficulty: 'intermediate',
  estimatedTime: 20, // minutes
  tags: ['statistics', 'regression', 'machine-learning']
};

// Mock flashcards data based on FLASHCARDS table
const flashcardsData = [
  {
    id: 1,
    setId: 1,
    front: 'What is Linear Regression?',
    back: 'A statistical method used to model the relationship between a dependent variable and one or more independent variables by fitting a linear equation to observed data.',
    difficulty: 'easy',
    orderIndex: 1,
    tags: ['definition', 'basics'],
    hint: 'Think about finding the best line through data points',
    example: 'Predicting house prices based on size and location'
  },
  {
    id: 2,
    setId: 1,
    front: 'What does R² (R-squared) measure?',
    back: 'R² measures the proportion of variance in the dependent variable that is predictable from the independent variables. It ranges from 0 to 1, where 1 indicates perfect prediction.',
    difficulty: 'medium',
    orderIndex: 2,
    tags: ['metrics', 'evaluation'],
    hint: 'It\'s about how much variance is explained',
    example: 'R² = 0.85 means 85% of variance is explained by the model'
  },
  {
    id: 3,
    setId: 1,
    front: 'What is the difference between correlation and causation?',
    back: 'Correlation indicates a statistical relationship between variables, while causation means one variable directly causes changes in another. Correlation does not imply causation.',
    difficulty: 'medium',
    orderIndex: 3,
    tags: ['concepts', 'interpretation'],
    hint: 'Ice cream sales and drowning incidents are correlated but...',
    example: 'Height and shoe size are correlated, but height doesn\'t cause shoe size'
  },
  {
    id: 4,
    setId: 1,
    front: 'What is overfitting in linear regression?',
    back: 'Overfitting occurs when a model learns the training data too well, including noise and outliers, resulting in poor performance on new, unseen data.',
    difficulty: 'hard',
    orderIndex: 4,
    tags: ['problems', 'validation'],
    hint: 'The model memorizes rather than generalizes',
    example: 'A model with perfect accuracy on training data but poor test performance'
  },
  {
    id: 5,
    setId: 1,
    front: 'What is the purpose of regularization?',
    back: 'Regularization techniques (like Ridge and Lasso) add a penalty term to prevent overfitting by constraining model complexity and reducing coefficient magnitudes.',
    difficulty: 'hard',
    orderIndex: 5,
    tags: ['techniques', 'advanced'],
    hint: 'It\'s about adding constraints to prevent overfitting',
    example: 'Ridge regression adds L2 penalty, Lasso adds L1 penalty'
  },
  {
    id: 6,
    setId: 1,
    front: 'What is multicollinearity?',
    back: 'Multicollinearity occurs when independent variables in a regression model are highly correlated with each other, making it difficult to determine individual variable effects.',
    difficulty: 'medium',
    orderIndex: 6,
    tags: ['problems', 'assumptions'],
    hint: 'When predictors are too similar to each other',
    example: 'Using both height in feet and height in inches as predictors'
  }
];

// Mock student progress data
const studentProgress = {
  totalStudied: 12,
  mastered: 8,
  needsReview: 3,
  new: 1,
  averageScore: 85,
  studyStreak: 5,
  totalTimeSpent: 45, // minutes
  lastStudied: '2024-01-20'
};

// Mock individual card progress
const cardProgress = {
  1: { timesStudied: 5, correctCount: 4, lastStudied: '2024-01-20', confidence: 'high', nextReview: '2024-01-23' },
  2: { timesStudied: 3, correctCount: 2, lastStudied: '2024-01-19', confidence: 'medium', nextReview: '2024-01-21' },
  3: { timesStudied: 4, correctCount: 3, lastStudied: '2024-01-20', confidence: 'medium', nextReview: '2024-01-22' },
  4: { timesStudied: 2, correctCount: 1, lastStudied: '2024-01-18', confidence: 'low', nextReview: '2024-01-21' },
  5: { timesStudied: 1, correctCount: 0, lastStudied: '2024-01-17', confidence: 'low', nextReview: '2024-01-21' },
  6: { timesStudied: 3, correctCount: 3, lastStudied: '2024-01-20', confidence: 'high', nextReview: '2024-01-24' }
};

export default function FlashcardsPage() {
  const params = useParams();
  const [studyMode, setStudyMode] = useState('overview'); // overview, study, review, test
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [studyCards, setStudyCards] = useState(flashcardsData);
  const [sessionStats, setSessionStats] = useState({
    cardsStudied: 0,
    correct: 0,
    incorrect: 0,
    startTime: null,
    endTime: null
  });
  const [studySettings, setStudySettings] = useState({
    shuffled: false,
    autoFlip: false,
    autoFlipDelay: 3000,
    showProgress: true,
    difficulty: 'all', // all, easy, medium, hard
    reviewMode: 'spaced' // spaced, random, sequential
  });
  const [autoFlipTimer, setAutoFlipTimer] = useState(null);
  const [sessionActive, setSessionActive] = useState(false);

  // Auto-flip functionality
  useEffect(() => {
    if (studySettings.autoFlip && !isFlipped && sessionActive) {
      const timer = setTimeout(() => {
        setIsFlipped(true);
      }, studySettings.autoFlipDelay);
      setAutoFlipTimer(timer);
      return () => clearTimeout(timer);
    }
  }, [currentCardIndex, isFlipped, studySettings.autoFlip, studySettings.autoFlipDelay, sessionActive]);

  const startStudySession = (mode = 'study') => {
    setStudyMode(mode);
    setSessionActive(true);
    setSessionStats({
      cardsStudied: 0,
      correct: 0,
      incorrect: 0,
      startTime: new Date(),
      endTime: null
    });
    
    // Filter and sort cards based on settings
    let filteredCards = [...flashcardsData];
    
    if (studySettings.difficulty !== 'all') {
      filteredCards = filteredCards.filter(card => card.difficulty === studySettings.difficulty);
    }
    
    if (studySettings.reviewMode === 'spaced') {
      // Sort by next review date (cards due for review first)
      filteredCards.sort((a, b) => {
        const progressA = cardProgress[a.id];
        const progressB = cardProgress[b.id];
        if (!progressA && !progressB) return 0;
        if (!progressA) return -1;
        if (!progressB) return 1;
        return new Date(progressA.nextReview) - new Date(progressB.nextReview);
      });
    } else if (studySettings.shuffled) {
      filteredCards = filteredCards.sort(() => Math.random() - 0.5);
    }
    
    setStudyCards(filteredCards);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  const endStudySession = () => {
    setSessionActive(false);
    setSessionStats(prev => ({
      ...prev,
      endTime: new Date()
    }));
    setStudyMode('overview');
    if (autoFlipTimer) {
      clearTimeout(autoFlipTimer);
    }
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
    if (autoFlipTimer) {
      clearTimeout(autoFlipTimer);
    }
  };

  const nextCard = () => {
    if (currentCardIndex < studyCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
      setShowHint(false);
      if (!isFlipped) {
        setSessionStats(prev => ({
          ...prev,
          cardsStudied: prev.cardsStudied + 1
        }));
      }
    } else {
      endStudySession();
    }
  };

  const previousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
      setShowHint(false);
    }
  };

  const markCardConfidence = (confidence) => {
    const currentCard = studyCards[currentCardIndex];
    
    // Update session stats
    setSessionStats(prev => ({
      ...prev,
      cardsStudied: prev.cardsStudied + 1,
      correct: confidence === 'correct' ? prev.correct + 1 : prev.correct,
      incorrect: confidence === 'incorrect' ? prev.incorrect + 1 : prev.incorrect
    }));
    
    // Simulate updating card progress (in real app, this would be an API call)
    console.log(`Marked card ${currentCard.id} as ${confidence}`);
    
    // Move to next card
    nextCard();
  };

  const shuffleCards = () => {
    const shuffled = [...studyCards].sort(() => Math.random() - 0.5);
    setStudyCards(shuffled);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);
  };

  const resetSession = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setSessionStats({
      cardsStudied: 0,
      correct: 0,
      incorrect: 0,
      startTime: new Date(),
      endTime: null
    });
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getConfidenceColor = (confidence) => {
    switch (confidence) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const currentCard = studyCards[currentCardIndex];
  const currentProgress = currentCard ? cardProgress[currentCard.id] : null;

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
                Back to Unit
              </Button>
              
              <div>
                <h1 className="text-xl font-bold text-gray-900">{flashcardSetData.title}</h1>
                <p className="text-sm text-gray-600">
                  {flashcardSetData.totalCards} cards • {flashcardSetData.estimatedTime} min • {flashcardSetData.difficulty}
                </p>
              </div>
            </div>
            
            {studyMode !== 'overview' && (
              <div className="flex items-center space-x-4">
                {sessionActive && (
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span>{sessionStats.cardsStudied}/{studyCards.length}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>{sessionStats.correct}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <XCircle className="h-4 w-4 text-red-600" />
                      <span>{sessionStats.incorrect}</span>
                    </div>
                  </div>
                )}
                
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={endStudySession}
                >
                  End Session
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Overview */}
        {studyMode === 'overview' && (
          <div className="space-y-6">
            {/* Progress Overview */}
            <div className="grid grid-cols-4 gap-4">
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{studentProgress.totalStudied}</div>
                  <div className="text-sm text-gray-600">Cards Studied</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-green-600">{studentProgress.mastered}</div>
                  <div className="text-sm text-gray-600">Mastered</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{studentProgress.needsReview}</div>
                  <div className="text-sm text-gray-600">Need Review</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-gray-600">{studentProgress.new}</div>
                  <div className="text-sm text-gray-600">New Cards</div>
                </CardContent>
              </Card>
            </div>

            {/* Study Options */}
            <div className="grid grid-cols-3 gap-6">
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => startStudySession('study')}>
                <CardContent className="text-center p-6">
                  <Brain className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Study Mode</h3>
                  <p className="text-gray-600 text-sm mb-4">Review all cards at your own pace with hints and explanations</p>
                  <Button className="w-full">
                    <Play className="mr-2 h-4 w-4" />
                    Start Studying
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => startStudySession('review')}>
                <CardContent className="text-center p-6">
                  <RotateCcw className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Review Mode</h3>
                  <p className="text-gray-600 text-sm mb-4">Focus on cards that need review based on spaced repetition</p>
                  <Button variant="outline" className="w-full">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Review Cards
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => startStudySession('test')}>
                <CardContent className="text-center p-6">
                  <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Test Mode</h3>
                  <p className="text-gray-600 text-sm mb-4">Challenge yourself with a timed test of your knowledge</p>
                  <Button variant="outline" className="w-full">
                    <Timer className="mr-2 h-4 w-4" />
                    Take Test
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Study Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="mr-2 h-5 w-5" />
                  Study Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Filter</label>
                    <select 
                      value={studySettings.difficulty}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, difficulty: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="all">All Difficulties</option>
                      <option value="easy">Easy Only</option>
                      <option value="medium">Medium Only</option>
                      <option value="hard">Hard Only</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Review Mode</label>
                    <select 
                      value={studySettings.reviewMode}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, reviewMode: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="spaced">Spaced Repetition</option>
                      <option value="random">Random Order</option>
                      <option value="sequential">Sequential Order</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox"
                      checked={studySettings.shuffled}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, shuffled: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Shuffle Cards</span>
                  </label>
                  
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox"
                      checked={studySettings.autoFlip}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, autoFlip: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Auto-flip Cards</span>
                  </label>
                  
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox"
                      checked={studySettings.showProgress}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, showProgress: e.target.checked }))}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Show Progress</span>
                  </label>
                </div>
                
                {studySettings.autoFlip && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Auto-flip Delay: {studySettings.autoFlipDelay / 1000}s
                    </label>
                    <input 
                      type="range"
                      min="1000"
                      max="10000"
                      step="500"
                      value={studySettings.autoFlipDelay}
                      onChange={(e) => setStudySettings(prev => ({ ...prev, autoFlipDelay: parseInt(e.target.value) }))}
                      className="w-full"
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Card List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <List className="mr-2 h-5 w-5" />
                    All Cards ({flashcardsData.length})
                  </span>
                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Card
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {flashcardsData.map((card, index) => {
                    const progress = cardProgress[card.id];
                    return (
                      <div key={card.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                            <Badge className={getDifficultyColor(card.difficulty)}>
                              {card.difficulty}
                            </Badge>
                            {progress && (
                              <div className={`flex items-center space-x-1 text-sm ${getConfidenceColor(progress.confidence)}`}>
                                <Star className="h-3 w-3" />
                                <span className="capitalize">{progress.confidence}</span>
                              </div>
                            )}
                          </div>
                          <h4 className="font-medium text-gray-900 mb-1">{card.front}</h4>
                          <p className="text-sm text-gray-600 line-clamp-2">{card.back}</p>
                          {card.tags && (
                            <div className="flex items-center space-x-1 mt-2">
                              {card.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          {progress && (
                            <div className="text-right text-xs text-gray-500">
                              <div>Studied: {progress.timesStudied}x</div>
                              <div>Accuracy: {Math.round((progress.correctCount / progress.timesStudied) * 100)}%</div>
                            </div>
                          )}
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Study Interface */}
        {(studyMode === 'study' || studyMode === 'review' || studyMode === 'test') && currentCard && (
          <div className="space-y-6">
            {/* Progress Bar */}
            {studySettings.showProgress && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentCardIndex + 1) / studyCards.length) * 100}%` }}
                ></div>
              </div>
            )}

            {/* Card Display */}
            <div className="max-w-2xl mx-auto">
              <Card className="min-h-96">
                <CardContent className="p-8">
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500">
                        Card {currentCardIndex + 1} of {studyCards.length}
                      </span>
                      <Badge className={getDifficultyColor(currentCard.difficulty)}>
                        {currentCard.difficulty}
                      </Badge>
                      {currentProgress && (
                        <div className={`flex items-center space-x-1 text-sm ${getConfidenceColor(currentProgress.confidence)}`}>
                          <Star className="h-3 w-3" />
                          <span className="capitalize">{currentProgress.confidence}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => setShowHint(!showHint)}
                        disabled={!currentCard.hint}
                      >
                        <Lightbulb className={`h-4 w-4 ${showHint ? 'text-yellow-500' : 'text-gray-400'}`} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={shuffleCards}>
                        <Shuffle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div 
                    className="cursor-pointer select-none"
                    onClick={flipCard}
                  >
                    <div className="text-center space-y-6">
                      {!isFlipped ? (
                        <div>
                          <div className="text-lg font-medium text-gray-900 mb-4">
                            {currentCard.front}
                          </div>
                          <div className="text-sm text-gray-500">
                            Click to reveal answer
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="text-lg font-medium text-gray-900 mb-4">
                            {currentCard.back}
                          </div>
                          {currentCard.example && (
                            <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
                              <span className="font-medium">Example: </span>
                              {currentCard.example}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hint */}
                  {showHint && currentCard.hint && (
                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Lightbulb className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-yellow-900 mb-1">Hint</h4>
                          <p className="text-yellow-800 text-sm">{currentCard.hint}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Confidence Buttons (only show when card is flipped) */}
                  {isFlipped && studyMode !== 'test' && (
                    <div className="mt-8 flex justify-center space-x-4">
                      <Button 
                        variant="outline"
                        className="text-red-600 border-red-300 hover:bg-red-50"
                        onClick={() => markCardConfidence('incorrect')}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Incorrect
                      </Button>
                      <Button 
                        variant="outline"
                        className="text-yellow-600 border-yellow-300 hover:bg-yellow-50"
                        onClick={() => markCardConfidence('partial')}
                      >
                        <AlertCircle className="mr-2 h-4 w-4" />
                        Partial
                      </Button>
                      <Button 
                        variant="outline"
                        className="text-green-600 border-green-300 hover:bg-green-50"
                        onClick={() => markCardConfidence('correct')}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Correct
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center max-w-2xl mx-auto">
              <Button 
                variant="outline"
                onClick={previousCard}
                disabled={currentCardIndex === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" onClick={flipCard}>
                  {isFlipped ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                  {isFlipped ? 'Hide' : 'Show'} Answer
                </Button>
                
                <Button variant="ghost" onClick={resetSession}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Restart
                </Button>
              </div>
              
              <Button 
                variant="outline"
                onClick={nextCard}
                disabled={currentCardIndex === studyCards.length - 1}
              >
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}