import React from 'react';
import { CheckCircle, Circle, Clock, Lock, Star, Trophy, Target } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Progress } from '../ui/Progress';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { mockLearningUnits, mockStudentProgress, StudentProgress, LearningUnit } from '../../data/mockData';

interface ProgressTrackerProps {
  courseId: string;
  studentId: string;
  onUnitClick?: (unitId: string) => void;
}

interface UnitProgressData {
  unit: LearningUnit;
  progress: StudentProgress | undefined;
  isLocked: boolean;
  canAccess: boolean;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  courseId,
  studentId,
  onUnitClick
}) => {
  const units = mockLearningUnits.filter(unit => unit.courseId === courseId);
  const studentProgress = mockStudentProgress.filter(
    progress => progress.studentId === studentId && progress.courseId === courseId
  );

  // Calculate unit progress data with completion gates
  const unitProgressData: UnitProgressData[] = units.map((unit, index) => {
    const progress = studentProgress.find(p => p.unitId === unit.id);
    const previousUnit = index > 0 ? units[index - 1] : null;
    const previousProgress = previousUnit 
      ? studentProgress.find(p => p.unitId === previousUnit.id)
      : null;

    // Check if unit is locked based on prerequisites
    const isLocked = unit.isRequired && previousUnit && previousUnit.isRequired 
      ? !previousProgress || previousProgress.status !== 'completed'
      : false;

    const canAccess = !isLocked;

    return {
      unit,
      progress,
      isLocked,
      canAccess
    };
  });

  // Calculate overall progress
  const completedUnits = unitProgressData.filter(data => 
    data.progress?.status === 'completed'
  ).length;
  const totalUnits = units.length;
  const overallProgress = totalUnits > 0 ? (completedUnits / totalUnits) * 100 : 0;

  // Calculate achievements
  const achievements = {
    firstCompletion: completedUnits > 0,
    halfwayPoint: overallProgress >= 50,
    perfectScore: false, // Would be calculated based on quiz scores
    fastLearner: false, // Would be calculated based on completion time
    consistent: false // Would be calculated based on daily activity
  };

  const getUnitIcon = (type: string) => {
    switch (type) {
      case 'video': return '🎥';
      case 'reading': return '📖';
      case 'quiz': return '❓';
      case 'assignment': return '📝';
      case 'flashcard': return '🃏';
      default: return '📄';
    }
  };

  const getStatusIcon = (data: UnitProgressData) => {
    if (data.isLocked) {
      return <Lock className="w-5 h-5 text-gray-400" />;
    }
    
    switch (data.progress?.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300" />;
    }
  };

  const getStatusColor = (data: UnitProgressData) => {
    if (data.isLocked) return 'bg-gray-100 border-gray-200';
    
    switch (data.progress?.status) {
      case 'completed': return 'bg-green-50 border-green-200';
      case 'in_progress': return 'bg-blue-50 border-blue-200';
      default: return 'bg-white border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress Header */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Course Progress</h3>
            <p className="text-sm text-gray-600">
              {completedUnits} of {totalUnits} units completed
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(overallProgress)}%
            </div>
            <Badge 
              variant={overallProgress === 100 ? 'success' : overallProgress >= 50 ? 'warning' : 'secondary'}
              className="mt-1"
            >
              {overallProgress === 100 ? 'Completed' : overallProgress >= 50 ? 'In Progress' : 'Getting Started'}
            </Badge>
          </div>
        </div>
        
        <Progress value={overallProgress} className="h-3" />
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {studentProgress.reduce((sum, p) => sum + p.timeSpent, 0)}m
            </div>
            <div className="text-xs text-gray-600">Time Spent</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {studentProgress.filter(p => p.status === 'in_progress').length}
            </div>
            <div className="text-xs text-gray-600">In Progress</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {Object.values(achievements).filter(Boolean).length}
            </div>
            <div className="text-xs text-gray-600">Achievements</div>
          </div>
        </div>
      </Card>

      {/* Achievements Section */}
      {Object.values(achievements).some(Boolean) && (
        <Card className="p-6">
          <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Achievements
          </h4>
          <div className="flex flex-wrap gap-2">
            {achievements.firstCompletion && (
              <Badge variant="success" className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                First Completion
              </Badge>
            )}
            {achievements.halfwayPoint && (
              <Badge variant="warning" className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                Halfway There
              </Badge>
            )}
            {achievements.perfectScore && (
              <Badge variant="success" className="flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                Perfect Score
              </Badge>
            )}
          </div>
        </Card>
      )}

      {/* Learning Units Progress */}
      <Card className="p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Learning Units</h4>
        <div className="space-y-3">
          {unitProgressData.map((data, index) => {
            const { unit, progress, isLocked, canAccess } = data;
            
            return (
              <div
                key={unit.id}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  getStatusColor(data)
                } ${
                  canAccess && onUnitClick ? 'cursor-pointer hover:shadow-md' : ''
                }`}
                onClick={() => canAccess && onUnitClick?.(unit.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getUnitIcon(unit.type)}</span>
                      {getStatusIcon(data)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h5 className={`font-medium ${
                          isLocked ? 'text-gray-400' : 'text-gray-900'
                        }`}>
                          {unit.title}
                        </h5>
                        {unit.isRequired && (
                          <Badge variant="secondary" size="sm">Required</Badge>
                        )}
                      </div>
                      <p className={`text-sm mt-1 ${
                        isLocked ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {unit.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>⏱️ {unit.estimatedTime}</span>
                        <span>📍 Unit {index + 1}</span>
                        {progress?.timeSpent && (
                          <span>🕐 {progress.timeSpent}m spent</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {progress?.status === 'completed' && (
                      <Badge variant="success" size="sm">Completed</Badge>
                    )}
                    {progress?.status === 'in_progress' && (
                      <Badge variant="warning" size="sm">In Progress</Badge>
                    )}
                    {isLocked && (
                      <Badge variant="secondary" size="sm">Locked</Badge>
                    )}
                    {canAccess && !progress && (
                      <Button size="sm" variant="outline">
                        Start
                      </Button>
                    )}
                    {progress?.status === 'in_progress' && (
                      <Button size="sm" variant="primary">
                        Continue
                      </Button>
                    )}
                  </div>
                </div>
                
                {/* Unit Progress Bar for in-progress items */}
                {progress?.status === 'in_progress' && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>50%</span> {/* This would be calculated based on actual progress */}
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="p-6">
        <h4 className="text-md font-semibold text-gray-900 mb-3">Next Steps</h4>
        <div className="space-y-2">
          {(() => {
            const nextUnit = unitProgressData.find(data => 
              !data.progress && data.canAccess
            );
            const inProgressUnit = unitProgressData.find(data => 
              data.progress?.status === 'in_progress'
            );
            
            if (inProgressUnit) {
              return (
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-900">
                      Continue: {inProgressUnit.unit.title}
                    </p>
                    <p className="text-sm text-blue-700">
                      Pick up where you left off
                    </p>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => onUnitClick?.(inProgressUnit.unit.id)}
                  >
                    Continue
                  </Button>
                </div>
              );
            }
            
            if (nextUnit) {
              return (
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-medium text-green-900">
                      Start: {nextUnit.unit.title}
                    </p>
                    <p className="text-sm text-green-700">
                      Ready to begin your next unit
                    </p>
                  </div>
                  <Button 
                    size="sm" 
                    onClick={() => onUnitClick?.(nextUnit.unit.id)}
                  >
                    Start
                  </Button>
                </div>
              );
            }
            
            if (overallProgress === 100) {
              return (
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <p className="font-medium text-yellow-900">
                    Congratulations! Course Completed
                  </p>
                  <p className="text-sm text-yellow-700">
                    You've successfully completed all units in this course
                  </p>
                </div>
              );
            }
            
            return (
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600">
                  Complete previous required units to unlock more content
                </p>
              </div>
            );
          })()
          }
        </div>
      </Card>
    </div>
  );
};

export default ProgressTracker;