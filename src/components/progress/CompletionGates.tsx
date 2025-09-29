import React, { useState } from 'react';
import { Lock, CheckCircle, AlertCircle, Clock, Star, Trophy, Target, BookOpen } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Progress } from '../ui/Progress';
import { Modal } from '../ui/Modal';
import { mockLearningUnits, mockStudentProgress, LearningUnit, StudentProgress } from '../../data/mockData';

interface CompletionGatesProps {
  courseId: string;
  studentId: string;
  onUnitAccess?: (unitId: string) => void;
}

interface GateRequirement {
  id: string;
  type: 'unit_completion' | 'quiz_score' | 'assignment_grade' | 'time_spent' | 'prerequisite_course';
  description: string;
  isMet: boolean;
  progress?: number;
  target?: number;
}

interface UnitGate {
  unitId: string;
  unit: LearningUnit;
  isLocked: boolean;
  requirements: GateRequirement[];
  canBypass: boolean;
  bypassReason?: string;
}

export const CompletionGates: React.FC<CompletionGatesProps> = ({
  courseId,
  studentId,
  onUnitAccess
}) => {
  const [selectedGate, setSelectedGate] = useState<UnitGate | null>(null);
  const [showGateDetails, setShowGateDetails] = useState(false);

  const units = mockLearningUnits.filter(unit => unit.courseId === courseId);
  const studentProgress = mockStudentProgress.filter(
    progress => progress.studentId === studentId && progress.courseId === courseId
  );

  // Generate gate requirements for each unit
  const generateGateRequirements = (unit: LearningUnit, index: number): GateRequirement[] => {
    const requirements: GateRequirement[] = [];
    
    // Previous unit completion requirement
    if (index > 0 && unit.isRequired) {
      const previousUnit = units[index - 1];
      const previousProgress = studentProgress.find(p => p.unitId === previousUnit.id);
      
      requirements.push({
        id: `prev_unit_${previousUnit.id}`,
        type: 'unit_completion',
        description: `Complete "${previousUnit.title}"`,
        isMet: previousProgress?.status === 'completed',
        progress: previousProgress?.status === 'completed' ? 100 : 
                 previousProgress?.status === 'in_progress' ? 50 : 0,
        target: 100
      });
    }

    // Quiz score requirement for assignments
    if (unit.type === 'assignment' && index > 0) {
      const quizUnits = units.slice(0, index).filter(u => u.type === 'quiz');
      if (quizUnits.length > 0) {
        const latestQuiz = quizUnits[quizUnits.length - 1];
        requirements.push({
          id: `quiz_score_${latestQuiz.id}`,
          type: 'quiz_score',
          description: `Score at least 70% on "${latestQuiz.title}"`,
          isMet: Math.random() > 0.3, // Mock: 70% chance of meeting requirement
          progress: Math.floor(Math.random() * 100),
          target: 70
        });
      }
    }

    // Time spent requirement for advanced units
    if (index >= 3) {
      const totalTimeSpent = studentProgress.reduce((sum, p) => sum + p.timeSpent, 0);
      const requiredTime = index * 30; // 30 minutes per previous unit
      
      requirements.push({
        id: `time_spent_${unit.id}`,
        type: 'time_spent',
        description: `Spend at least ${requiredTime} minutes studying`,
        isMet: totalTimeSpent >= requiredTime,
        progress: totalTimeSpent,
        target: requiredTime
      });
    }

    return requirements;
  };

  // Create unit gates
  const unitGates: UnitGate[] = units.map((unit, index) => {
    const requirements = generateGateRequirements(unit, index);
    const isLocked = requirements.some(req => !req.isMet);
    
    return {
      unitId: unit.id,
      unit,
      isLocked,
      requirements,
      canBypass: false, // Could be true for instructors or special cases
      bypassReason: undefined
    };
  });

  const handleUnitClick = (gate: UnitGate) => {
    if (gate.isLocked) {
      setSelectedGate(gate);
      setShowGateDetails(true);
    } else {
      onUnitAccess?.(gate.unitId);
    }
  };

  const getGateIcon = (gate: UnitGate) => {
    if (!gate.isLocked) {
      const progress = studentProgress.find(p => p.unitId === gate.unitId);
      if (progress?.status === 'completed') {
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      }
      if (progress?.status === 'in_progress') {
        return <Clock className="w-6 h-6 text-blue-500" />;
      }
      return <BookOpen className="w-6 h-6 text-gray-400" />;
    }
    return <Lock className="w-6 h-6 text-gray-400" />;
  };

  const getUnitTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return '🎥';
      case 'reading': return '📖';
      case 'quiz': return '❓';
      case 'assignment': return '📝';
      case 'flashcard': return '🃏';
      default: return '📄';
    }
  };

  const getRequirementIcon = (type: string) => {
    switch (type) {
      case 'unit_completion': return <CheckCircle className="w-4 h-4" />;
      case 'quiz_score': return <Target className="w-4 h-4" />;
      case 'assignment_grade': return <Star className="w-4 h-4" />;
      case 'time_spent': return <Clock className="w-4 h-4" />;
      case 'prerequisite_course': return <Trophy className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const calculateOverallProgress = () => {
    const totalUnits = unitGates.length;
    const unlockedUnits = unitGates.filter(gate => !gate.isLocked).length;
    return totalUnits > 0 ? (unlockedUnits / totalUnits) * 100 : 0;
  };

  const overallProgress = calculateOverallProgress();

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Learning Path Progress</h3>
            <p className="text-sm text-gray-600">
              {unitGates.filter(gate => !gate.isLocked).length} of {unitGates.length} units unlocked
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(overallProgress)}%
            </div>
            <Badge 
              variant={overallProgress === 100 ? 'success' : overallProgress >= 50 ? 'warning' : 'secondary'}
            >
              {overallProgress === 100 ? 'Complete' : 'In Progress'}
            </Badge>
          </div>
        </div>
        
        <Progress value={overallProgress} className="h-3" />
      </Card>

      {/* Learning Path */}
      <Card className="p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Learning Path</h4>
        <div className="space-y-4">
          {unitGates.map((gate, index) => {
            const progress = studentProgress.find(p => p.unitId === gate.unitId);
            const isCompleted = progress?.status === 'completed';
            const isInProgress = progress?.status === 'in_progress';
            
            return (
              <div key={gate.unitId} className="relative">
                {/* Connection Line */}
                {index < unitGates.length - 1 && (
                  <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200" />
                )}
                
                <div
                  className={`flex items-start gap-4 p-4 rounded-lg border-2 transition-all duration-200 ${
                    gate.isLocked 
                      ? 'bg-gray-50 border-gray-200 cursor-not-allowed' 
                      : isCompleted
                      ? 'bg-green-50 border-green-200 cursor-pointer hover:shadow-md'
                      : isInProgress
                      ? 'bg-blue-50 border-blue-200 cursor-pointer hover:shadow-md'
                      : 'bg-white border-gray-200 cursor-pointer hover:shadow-md'
                  }`}
                  onClick={() => handleUnitClick(gate)}
                >
                  {/* Gate Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {getGateIcon(gate)}
                  </div>
                  
                  {/* Unit Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{getUnitTypeIcon(gate.unit.type)}</span>
                      <h5 className={`font-medium ${
                        gate.isLocked ? 'text-gray-400' : 'text-gray-900'
                      }`}>
                        {gate.unit.title}
                      </h5>
                      {gate.unit.isRequired && (
                        <Badge variant="secondary" size="sm">Required</Badge>
                      )}
                      {gate.isLocked && (
                        <Badge variant="secondary" size="sm">Locked</Badge>
                      )}
                    </div>
                    
                    <p className={`text-sm mb-3 ${
                      gate.isLocked ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {gate.unit.description}
                    </p>
                    
                    {/* Requirements Preview */}
                    {gate.requirements.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-gray-700 mb-1">
                          Requirements:
                        </div>
                        {gate.requirements.map((req, reqIndex) => (
                          <div key={req.id} className="flex items-center gap-2 text-xs">
                            <div className={req.isMet ? 'text-green-500' : 'text-gray-400'}>
                              {getRequirementIcon(req.type)}
                            </div>
                            <span className={req.isMet ? 'text-green-700' : 'text-gray-500'}>
                              {req.description}
                            </span>
                            {req.isMet ? (
                              <CheckCircle className="w-3 h-3 text-green-500" />
                            ) : (
                              <AlertCircle className="w-3 h-3 text-gray-400" />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Progress for in-progress units */}
                    {isInProgress && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>Unit Progress</span>
                          <span>65%</span>
                        </div>
                        <Progress value={65} className="h-2" />
                      </div>
                    )}
                  </div>
                  
                  {/* Action Button */}
                  <div className="flex-shrink-0">
                    {gate.isLocked ? (
                      <Button size="sm" variant="outline" disabled>
                        Locked
                      </Button>
                    ) : isCompleted ? (
                      <Button size="sm" variant="outline">
                        Review
                      </Button>
                    ) : isInProgress ? (
                      <Button size="sm" variant="primary">
                        Continue
                      </Button>
                    ) : (
                      <Button size="sm" variant="primary">
                        Start
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Gate Details Modal */}
      <Modal
        isOpen={showGateDetails}
        onClose={() => setShowGateDetails(false)}
        title="Unit Requirements"
      >
        {selectedGate && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getUnitTypeIcon(selectedGate.unit.type)}</span>
              <div>
                <h4 className="font-semibold text-gray-900">{selectedGate.unit.title}</h4>
                <p className="text-sm text-gray-600">{selectedGate.unit.description}</p>
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4">
              <h5 className="font-medium text-gray-900 mb-3">Requirements to unlock:</h5>
              <div className="space-y-3">
                {selectedGate.requirements.map((req) => (
                  <div key={req.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`mt-0.5 ${
                      req.isMet ? 'text-green-500' : 'text-gray-400'
                    }`}>
                      {getRequirementIcon(req.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className={`font-medium ${
                        req.isMet ? 'text-green-900' : 'text-gray-700'
                      }`}>
                        {req.description}
                      </div>
                      
                      {req.progress !== undefined && req.target !== undefined && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{req.progress}/{req.target}</span>
                          </div>
                          <Progress 
                            value={(req.progress / req.target) * 100} 
                            className="h-2" 
                          />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-shrink-0">
                      {req.isMet ? (
                        <Badge variant="success" size="sm">Complete</Badge>
                      ) : (
                        <Badge variant="secondary" size="sm">Pending</Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Complete the requirements above to unlock this unit
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setShowGateDetails(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CompletionGates;