import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Shuffle, Play, Pause, CheckCircle, XCircle, Eye, EyeOff, Settings, BookOpen, Brain, Target } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Progress } from '../../../components/ui/Loading';
import { Layout, Container } from '../../../components/ui/Layout';
import { Select } from '../../../components/ui/Select';

interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  tags: string[];
  lastReviewed?: string;
  nextReview?: string;
  reviewCount: number;
  correctCount: number;
  masteryLevel: number; // 0-100
}

interface FlashcardSet {
  id: string;
  title: string;
  description: string;
  cards: Flashcard[];
  totalCards: number;
  masteredCards: number;
  studyStreak: number;
  lastStudied?: string;
  estimatedTime: string;
}

interface StudySession {
  startTime: Date;
  cardsStudied: number;
  correctAnswers: number;
  incorrectAnswers: number;
  timeSpent: number;
  mode: 'study' | 'review' | 'test';
}

const mockFlashcardSet: FlashcardSet = {
  id: '1',
  title: 'React Hooks Fundamentals',
  description: 'Master the essential React hooks with interactive flashcards',
  totalCards: 20,
  masteredCards: 12,
  studyStreak: 5,
  lastStudied: '2024-02-15T10:30:00Z',
  estimatedTime: '15 min',
  cards: [
    {
      id: '1',
      front: 'What does the useState hook do?',
      back: 'useState is a React hook that allows you to add state to functional components. It returns an array with the current state value and a function to update it.',
      difficulty: 'easy',
      category: 'State Management',
      tags: ['useState', 'state', 'hooks'],
      reviewCount: 5,
      correctCount: 4,
      masteryLevel: 80
    },
    {
      id: '2',
      front: 'When should you use useEffect?',
      back: 'useEffect is used for side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after every completed render.',
      difficulty: 'medium',
      category: 'Side Effects',
      tags: ['useEffect', 'side-effects', 'lifecycle'],
      reviewCount: 3,
      correctCount: 2,
      masteryLevel: 60
    },
    {
      id: '3',
      front: 'What is the dependency array in useEffect?',
      back: 'The dependency array is the second argument to useEffect that determines when the effect should re-run. If empty [], the effect runs once. If omitted, it runs after every render.',
      difficulty: 'hard',
      category: 'Side Effects',
      tags: ['useEffect', 'dependencies', 'optimization'],
      reviewCount: 2,
      correctCount: 1,
      masteryLevel: 40
    },
    {
      id: '4',
      front: 'What does useContext do?',
      back: 'useContext allows you to consume context values without wrapping your component in a Context.Consumer. It accepts a context object and returns the current context value.',
      difficulty: 'medium',
      category: 'Context',
      tags: ['useContext', 'context', 'state-sharing'],
      reviewCount: 4,
      correctCount: 3,
      masteryLevel: 70
    },
    {
      id: '5',
      front: 'When would you use useReducer instead of useState?',
      back: 'useReducer is preferable when you have complex state logic with multiple sub-values, when the next state depends on the previous one, or when you want to optimize performance for components that trigger deep updates.',
      difficulty: 'hard',
      category: 'State Management',
      tags: ['useReducer', 'complex-state', 'performance'],
      reviewCount: 1,
      correctCount: 0,
      masteryLevel: 20
    }
  ]
};

type StudyMode = 'study' | 'review' | 'test';
type SortOrder = 'sequential' | 'random' | 'difficulty' | 'mastery';

const FlashcardInterface: React.FC = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studyMode, setStudyMode] = useState<StudyMode>('study');
  const [sortOrder, setSortOrder] = useState<SortOrder>('sequential');
  const [showSettings, setShowSettings] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [autoPlaySpeed, setAutoPlaySpeed] = useState(3); // seconds
  const [session, setSession] = useState<StudySession>({
    startTime: new Date(),
    cardsStudied: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    timeSpent: 0,
    mode: 'study'
  });
  const [studiedCards, setStudiedCards] = useState<Set<string>>(new Set());
  const [cardResults, setCardResults] = useState<Record<string, 'correct' | 'incorrect'>>({});
  const [filteredCards, setFilteredCards] = useState(mockFlashcardSet.cards);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const currentCard = filteredCards[currentCardIndex];
  const progress = ((currentCardIndex + 1) / filteredCards.length) * 100;
  const studiedProgress = (studiedCards.size / filteredCards.length) * 100;

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && currentCard) {
      const timer = setTimeout(() => {
        if (!isFlipped) {
          setIsFlipped(true);
        } else {
          handleNextCard();
        }
      }, autoPlaySpeed * 1000);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, autoPlaySpeed, isFlipped, currentCardIndex]);

  // Filter cards based on difficulty and category
  useEffect(() => {
    let filtered = mockFlashcardSet.cards;
    
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(card => card.difficulty === selectedDifficulty);
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(card => card.category === selectedCategory);
    }
    
    // Apply sorting
    switch (sortOrder) {
      case 'random':
        filtered = [...filtered].sort(() => Math.random() - 0.5);
        break;
      case 'difficulty':
        filtered = [...filtered].sort((a, b) => {
          const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        });
        break;
      case 'mastery':
        filtered = [...filtered].sort((a, b) => a.masteryLevel - b.masteryLevel);
        break;
      default:
        // sequential - keep original order
        break;
    }
    
    setFilteredCards(filtered);
    setCurrentCardIndex(0);
    setIsFlipped(false);
  }, [selectedDifficulty, selectedCategory, sortOrder]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNextCard = () => {
    if (currentCardIndex < filteredCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleCardResult = (result: 'correct' | 'incorrect') => {
    if (!currentCard) return;
    
    setCardResults(prev => ({
      ...prev,
      [currentCard.id]: result
    }));
    
    setStudiedCards(prev => new Set([...prev, currentCard.id]));
    
    setSession(prev => ({
      ...prev,
      cardsStudied: prev.cardsStudied + 1,
      correctAnswers: result === 'correct' ? prev.correctAnswers + 1 : prev.correctAnswers,
      incorrectAnswers: result === 'incorrect' ? prev.incorrectAnswers + 1 : prev.incorrectAnswers
    }));
    
    // Auto-advance to next card
    setTimeout(() => {
      handleNextCard();
    }, 500);
  };

  const handleShuffle = () => {
    setSortOrder('random');
  };

  const handleReset = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setStudiedCards(new Set());
    setCardResults({});
    setSession({
      startTime: new Date(),
      cardsStudied: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      timeSpent: 0,
      mode: studyMode
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getMasteryColor = (level: number) => {
    if (level >= 80) return 'text-green-600';
    if (level >= 60) return 'text-yellow-600';
    if (level >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getUniqueCategories = () => {
    const categories = mockFlashcardSet.cards.map(card => card.category);
    return [...new Set(categories)];
  };

  const renderCard = () => {
    if (!currentCard) {
      return (
        <div className="bg-white rounded-xl shadow-lg border p-8 text-center">
          <div className="text-gray-500 mb-4">
            <BookOpen className="h-12 w-12 mx-auto mb-2" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No cards available</h3>
          <p className="text-gray-600">Try adjusting your filters or add more cards to this set.</p>
        </div>
      );
    }

    return (
      <div className="relative">
        <div 
          className={`bg-white rounded-xl shadow-lg border p-8 min-h-[400px] cursor-pointer transition-all duration-300 transform ${
            isFlipped ? 'scale-105' : 'hover:scale-102'
          }`}
          onClick={handleFlip}
        >
          {/* Card Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Badge className={getDifficultyColor(currentCard.difficulty)} size="sm">
                {currentCard.difficulty}
              </Badge>
              <Badge variant="secondary" size="sm">
                {currentCard.category}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className={`text-sm font-medium ${getMasteryColor(currentCard.masteryLevel)}`}>
                {currentCard.masteryLevel}% mastery
              </div>
              {studiedCards.has(currentCard.id) && (
                <div className={`p-1 rounded-full ${
                  cardResults[currentCard.id] === 'correct' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {cardResults[currentCard.id] === 'correct' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Card Content */}
          <div className="flex items-center justify-center min-h-[250px]">
            <div className="text-center">
              {!isFlipped ? (
                <>
                  <div className="text-sm text-gray-500 mb-2">QUESTION</div>
                  <h2 className="text-xl font-medium text-gray-900 leading-relaxed">
                    {currentCard.front}
                  </h2>
                  <div className="mt-6 text-sm text-gray-400">
                    Click to reveal answer
                  </div>
                </>
              ) : (
                <>
                  <div className="text-sm text-gray-500 mb-2">ANSWER</div>
                  <div className="text-lg text-gray-900 leading-relaxed">
                    {currentCard.back}
                  </div>
                </>
              )}
            </div>
          </div>
          
          {/* Card Footer */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t">
            <div className="flex items-center space-x-2">
              {currentCard.tags.map((tag, index) => (
                <span key={index} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="text-sm text-gray-500">
              Reviewed {currentCard.reviewCount} times
            </div>
          </div>
        </div>
        
        {/* Flip Indicator */}
        <div className="absolute top-4 right-4">
          <div className="p-2 bg-gray-100 rounded-full">
            {isFlipped ? (
              <EyeOff className="h-4 w-4 text-gray-600" />
            ) : (
              <Eye className="h-4 w-4 text-gray-600" />
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderControls = () => (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900">Study Controls</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setShowSettings(!showSettings)}
        >
          <Settings className="h-4 w-4" />
        </Button>
      </div>
      
      {showSettings && (
        <div className="space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Study Mode</label>
            <Select value={studyMode} onChange={(e) => setStudyMode(e.target.value as StudyMode)}>
              <option value="study">Study Mode</option>
              <option value="review">Review Mode</option>
              <option value="test">Test Mode</option>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sort Order</label>
            <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as SortOrder)}>
              <option value="sequential">Sequential</option>
              <option value="random">Random</option>
              <option value="difficulty">By Difficulty</option>
              <option value="mastery">By Mastery Level</option>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty Filter</label>
            <Select value={selectedDifficulty} onChange={(e) => setSelectedDifficulty(e.target.value)}>
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category Filter</label>
            <Select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              <option value="all">All Categories</option>
              {getUniqueCategories().map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </Select>
          </div>
          
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Auto-play</label>
            <div className="flex items-center space-x-2">
              <Button 
                variant={autoPlay ? 'primary' : 'outline'} 
                size="sm" 
                onClick={() => setAutoPlay(!autoPlay)}
              >
                {autoPlay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              {autoPlay && (
                <Select 
                  value={autoPlaySpeed.toString()} 
                  onChange={(e) => setAutoPlaySpeed(Number(e.target.value))}
                  className="w-20"
                >
                  <option value="2">2s</option>
                  <option value="3">3s</option>
                  <option value="5">5s</option>
                  <option value="10">10s</option>
                </Select>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handlePreviousCard}
          disabled={currentCardIndex === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={handleShuffle}>
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleNextCard}
          disabled={currentCardIndex === filteredCards.length - 1}
        >
          Next
          <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
      
      {/* Self-Assessment (only show when card is flipped) */}
      {isFlipped && studyMode !== 'study' && (
        <div className="space-y-2">
          <div className="text-sm font-medium text-gray-700 mb-2">How well did you know this?</div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handleCardResult('incorrect')}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              <XCircle className="h-4 w-4 mr-1" />
              Need Review
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handleCardResult('correct')}
              className="text-green-600 border-green-200 hover:bg-green-50"
            >
              <CheckCircle className="h-4 w-4 mr-1" />
              Got It!
            </Button>
          </div>
        </div>
      )}
      
      {/* Progress */}
      <div className="space-y-3 mt-4">
        <div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span>Card Progress</span>
            <span>{currentCardIndex + 1} / {filteredCards.length}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
        
        <div>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
            <span>Studied</span>
            <span>{studiedCards.size} / {filteredCards.length}</span>
          </div>
          <Progress value={studiedProgress} className="h-2" />
        </div>
      </div>
    </div>
  );

  const renderStats = () => (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <h3 className="font-medium text-gray-900 mb-4">Session Stats</h3>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-gray-600">Cards Studied</span>
          </div>
          <span className="font-medium">{session.cardsStudied}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-sm text-gray-600">Correct</span>
          </div>
          <span className="font-medium text-green-600">{session.correctAnswers}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <XCircle className="h-4 w-4 text-red-600" />
            <span className="text-sm text-gray-600">Incorrect</span>
          </div>
          <span className="font-medium text-red-600">{session.incorrectAnswers}</span>
        </div>
        
        {session.cardsStudied > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-600">Accuracy</span>
            </div>
            <span className="font-medium">
              {Math.round((session.correctAnswers / session.cardsStudied) * 100)}%
            </span>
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
            <div>
              <h1 className="text-lg font-semibold text-gray-900">{mockFlashcardSet.title}</h1>
              <p className="text-sm text-gray-600">{mockFlashcardSet.description}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{mockFlashcardSet.masteredCards}</span> of{' '}
                <span className="font-medium">{mockFlashcardSet.totalCards}</span> mastered
              </div>
              
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Course
              </Button>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Flashcard */}
            <div className="lg:col-span-3">
              {renderCard()}
            </div>
            
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {renderControls()}
              {renderStats()}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FlashcardInterface;