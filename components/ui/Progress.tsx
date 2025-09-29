import React from 'react';
import { cn } from '@/lib/utils';

// Basic Progress Component
interface ProgressProps {
  value?: number;
  max?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  showValue?: boolean;
  animated?: boolean;
  striped?: boolean;
  label?: string;
  description?: string;
}

const Progress: React.FC<ProgressProps> = ({
  value = 0,
  max = 100,
  className,
  size = 'md',
  variant = 'default',
  showValue = false,
  animated = false,
  striped = false,
  label,
  description,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizeClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  };
  
  const variantClasses = {
    default: 'bg-blue-600',
    success: 'bg-green-600',
    warning: 'bg-yellow-600',
    error: 'bg-red-600',
    info: 'bg-cyan-600',
  };
  
  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-sm font-medium text-gray-700">
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-sm text-gray-500">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      
      <div
        className={cn(
          'w-full bg-gray-200 rounded-full overflow-hidden',
          sizeClasses[size]
        )}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div
          className={cn(
            'h-full transition-all duration-500 ease-out rounded-full',
            variantClasses[variant],
            {
              'bg-gradient-to-r from-transparent via-white to-transparent bg-[length:200%_100%] animate-pulse': striped,
              'animate-pulse': animated && !striped,
            }
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {description && (
        <p className="text-xs text-gray-500 mt-1">
          {description}
        </p>
      )}
    </div>
  );
};

// Circular Progress Component
interface CircularProgressProps {
  value?: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  showValue?: boolean;
  label?: string;
  children?: React.ReactNode;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  value = 0,
  max = 100,
  size = 120,
  strokeWidth = 8,
  className,
  variant = 'default',
  showValue = false,
  label,
  children,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const variantColors = {
    default: '#3B82F6',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#06B6D4',
  };
  
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={variantColors[variant]}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        {children || (showValue && (
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {Math.round(percentage)}%
            </div>
            {label && (
              <div className="text-xs text-gray-500">
                {label}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Multi-step Progress Component
interface Step {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'current' | 'completed' | 'error';
}

interface StepProgressProps {
  steps: Step[];
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md' | 'lg';
  showConnector?: boolean;
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  className,
  orientation = 'horizontal',
  size = 'md',
  showConnector = true,
}) => {
  const sizeClasses = {
    sm: {
      step: 'w-6 h-6 text-xs',
      title: 'text-sm',
      description: 'text-xs',
    },
    md: {
      step: 'w-8 h-8 text-sm',
      title: 'text-sm',
      description: 'text-xs',
    },
    lg: {
      step: 'w-10 h-10 text-base',
      title: 'text-base',
      description: 'text-sm',
    },
  };
  
  const getStepIcon = (step: Step, index: number) => {
    switch (step.status) {
      case 'completed':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      case 'error':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        );
      default:
        return index + 1;
    }
  };
  
  const getStepClasses = (step: Step) => {
    const baseClasses = 'flex items-center justify-center rounded-full font-medium transition-all duration-200';
    
    switch (step.status) {
      case 'completed':
        return cn(baseClasses, 'bg-green-600 text-white');
      case 'current':
        return cn(baseClasses, 'bg-blue-600 text-white ring-4 ring-blue-100');
      case 'error':
        return cn(baseClasses, 'bg-red-600 text-white');
      default:
        return cn(baseClasses, 'bg-gray-200 text-gray-600');
    }
  };
  
  const getConnectorClasses = (step: Step, nextStep?: Step) => {
    const isCompleted = step.status === 'completed';
    const baseClasses = orientation === 'horizontal' ? 'flex-1 h-0.5' : 'w-0.5 flex-1';
    
    return cn(
      baseClasses,
      isCompleted ? 'bg-green-600' : 'bg-gray-200'
    );
  };
  
  return (
    <div className={cn(
      'flex',
      {
        'flex-row items-center': orientation === 'horizontal',
        'flex-col': orientation === 'vertical',
      },
      className
    )}>
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className={cn(
            'flex items-center',
            {
              'flex-col text-center': orientation === 'horizontal',
              'flex-row': orientation === 'vertical',
            }
          )}>
            <div className={cn(
              sizeClasses[size].step,
              getStepClasses(step)
            )}>
              {getStepIcon(step, index)}
            </div>
            
            <div className={cn(
              {
                'mt-2': orientation === 'horizontal',
                'ml-3': orientation === 'vertical',
              }
            )}>
              <div className={cn(
                'font-medium',
                sizeClasses[size].title,
                {
                  'text-gray-900': step.status === 'current' || step.status === 'completed',
                  'text-gray-500': step.status === 'pending',
                  'text-red-600': step.status === 'error',
                }
              )}>
                {step.title}
              </div>
              
              {step.description && (
                <div className={cn(
                  'text-gray-500 mt-1',
                  sizeClasses[size].description
                )}>
                  {step.description}
                </div>
              )}
            </div>
          </div>
          
          {/* Connector */}
          {showConnector && index < steps.length - 1 && (
            <div className={cn(
              {
                'mx-4': orientation === 'horizontal',
                'my-4 ml-4': orientation === 'vertical',
              },
              getConnectorClasses(step, steps[index + 1])
            )} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Progress Ring Component (for skill levels, etc.)
interface ProgressRingProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  color?: string;
  backgroundColor?: string;
  label?: string;
  sublabel?: string;
}

const ProgressRing: React.FC<ProgressRingProps> = ({
  value,
  max = 100,
  size = 100,
  strokeWidth = 6,
  className,
  color = '#3B82F6',
  backgroundColor = '#E5E7EB',
  label,
  sublabel,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={backgroundColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="text-lg font-bold text-gray-900">
          {Math.round(percentage)}%
        </div>
        {label && (
          <div className="text-xs font-medium text-gray-600">
            {label}
          </div>
        )}
        {sublabel && (
          <div className="text-xs text-gray-500">
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

// Skill Progress Component
interface SkillProgressProps {
  skills: Array<{
    name: string;
    level: number;
    maxLevel?: number;
    color?: string;
  }>;
  className?: string;
  showValues?: boolean;
}

const SkillProgress: React.FC<SkillProgressProps> = ({
  skills,
  className,
  showValues = true,
}) => {
  return (
    <div className={cn('space-y-4', className)}>
      {skills.map((skill, index) => {
        const percentage = (skill.level / (skill.maxLevel || 100)) * 100;
        
        return (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                {skill.name}
              </span>
              {showValues && (
                <span className="text-sm text-gray-500">
                  {skill.level}/{skill.maxLevel || 100}
                </span>
              )}
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: skill.color || '#3B82F6',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export {
  Progress,
  CircularProgress,
  StepProgress,
  ProgressRing,
  SkillProgress,
};
export type {
  ProgressProps,
  CircularProgressProps,
  StepProgressProps,
  ProgressRingProps,
  SkillProgressProps,
  Step,
};