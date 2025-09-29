import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Eye,
  EyeOff,
  Search,
  X,
  Check,
  AlertCircle,
  Info,
  HelpCircle,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Lock,
  Key,
  CreditCard,
  DollarSign,
  Percent,
  Hash,
  AtSign,
  Globe,
  MapPin,
  Building,
  Home,
  Briefcase,
  GraduationCap,
  BookOpen,
  FileText,
  Image,
  Upload,
  Download,
  Link,
  Tag,
  Star,
  Heart,
  Bookmark,
  Flag,
  MessageSquare,
  Send,
  Mic,
  MicOff,
  Camera,
  Video,
  Music,
  Volume2,
  VolumeX,
  Settings,
  Filter,
  SortAsc,
  SortDesc,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  Copy,
  Paste,
  Cut,
  Undo,
  Redo,
  Save,
  Edit,
  Delete,
  Trash,
  Archive,
  Folder,
  File,
  Paperclip,
  Zap,
  Shield,
  Award,
  Target,
  Compass,
  Navigation,
  Layers,
  Grid,
  List,
  BarChart,
  PieChart,
  TrendingUp,
  Activity,
  Wifi,
  Bluetooth,
  Battery,
  Power,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
  Speaker,
  Printer,
  Scanner,
  HardDrive,
  Cpu,
  MemoryStick,
  Usb,
} from 'lucide-react';

// Base Input Component
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  warning?: string;
  info?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'flushed' | 'unstyled';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  fullWidth?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  loading?: boolean;
  helperText?: string;
  showCharacterCount?: boolean;
  maxLength?: number;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  helperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>((
  {
    label,
    description,
    error,
    success,
    warning,
    info,
    size = 'md',
    variant = 'default',
    leftIcon,
    rightIcon,
    leftElement,
    rightElement,
    isRequired = false,
    isDisabled = false,
    isReadOnly = false,
    isInvalid = false,
    fullWidth = false,
    clearable = false,
    onClear,
    loading = false,
    helperText,
    showCharacterCount = false,
    maxLength,
    containerClassName,
    labelClassName,
    inputClassName,
    errorClassName,
    helperClassName,
    value,
    onChange,
    className,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const inputValue = value !== undefined ? value : internalValue;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };
  
  const handleClear = () => {
    if (value === undefined) {
      setInternalValue('');
    }
    onClear?.();
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'px-2 py-1 text-xs';
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'md':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-4 py-3 text-base';
      case 'xl':
        return 'px-6 py-4 text-lg';
      default:
        return 'px-3 py-2 text-sm';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'filled':
        return 'bg-gray-100 border-transparent focus:bg-white focus:border-blue-500';
      case 'flushed':
        return 'bg-transparent border-0 border-b-2 border-gray-300 rounded-none focus:border-blue-500';
      case 'unstyled':
        return 'bg-transparent border-0 focus:ring-0';
      default:
        return 'bg-white border-gray-300 focus:border-blue-500';
    }
  };
  
  const getStateStyles = () => {
    if (isInvalid || error) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    }
    if (success) {
      return 'border-green-500 focus:border-green-500 focus:ring-green-500';
    }
    if (warning) {
      return 'border-yellow-500 focus:border-yellow-500 focus:ring-yellow-500';
    }
    if (info) {
      return 'border-blue-500 focus:border-blue-500 focus:ring-blue-500';
    }
    return '';
  };
  
  const getIconSize = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-4 h-4';
      case 'lg':
        return 'w-5 h-5';
      case 'xl':
        return 'w-6 h-6';
      default:
        return 'w-4 h-4';
    }
  };
  
  const hasLeftContent = leftIcon || leftElement;
  const hasRightContent = rightIcon || rightElement || clearable || loading;
  const characterCount = String(inputValue).length;
  
  return (
    <div className={cn('w-full', fullWidth && 'w-full', containerClassName)}>
      {label && (
        <label className={cn(
          'block text-sm font-medium text-gray-700 mb-1',
          isRequired && 'after:content-["*"] after:text-red-500 after:ml-1',
          labelClassName
        )}>
          {label}
        </label>
      )}
      
      {description && (
        <p className="text-sm text-gray-500 mb-2">{description}</p>
      )}
      
      <div className="relative">
        {hasLeftContent && (
          <div className="absolute left-0 top-0 h-full flex items-center pl-3 pointer-events-none">
            {leftElement || (
              leftIcon && (
                <div className={cn('text-gray-400', getIconSize())}>
                  {leftIcon}
                </div>
              )
            )}
          </div>
        )}
        
        <input
          ref={ref}
          value={inputValue}
          onChange={handleChange}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={isRequired}
          maxLength={maxLength}
          className={cn(
            'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
            getSizeStyles(),
            getVariantStyles(),
            getStateStyles(),
            hasLeftContent && 'pl-10',
            hasRightContent && 'pr-10',
            isDisabled && 'opacity-50 cursor-not-allowed bg-gray-50',
            isReadOnly && 'bg-gray-50',
            inputClassName,
            className
          )}
          {...props}
        />
        
        {hasRightContent && (
          <div className="absolute right-0 top-0 h-full flex items-center pr-3">
            {loading && (
              <div className={cn('animate-spin text-gray-400', getIconSize())}>
                <div className="w-full h-full border-2 border-gray-300 border-t-blue-500 rounded-full" />
              </div>
            )}
            
            {!loading && clearable && inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className={cn(
                  'text-gray-400 hover:text-gray-600 transition-colors',
                  getIconSize()
                )}
              >
                <X className="w-full h-full" />
              </button>
            )}
            
            {!loading && !clearable && (rightElement || (
              rightIcon && (
                <div className={cn('text-gray-400', getIconSize())}>
                  {rightIcon}
                </div>
              )
            ))}
          </div>
        )}
      </div>
      
      {(error || success || warning || info || helperText) && (
        <div className="mt-1 flex items-start space-x-1">
          {(error || success || warning || info) && (
            <div className={cn('flex-shrink-0 mt-0.5', getIconSize())}>
              {error && <AlertCircle className="w-full h-full text-red-500" />}
              {success && <Check className="w-full h-full text-green-500" />}
              {warning && <AlertCircle className="w-full h-full text-yellow-500" />}
              {info && <Info className="w-full h-full text-blue-500" />}
            </div>
          )}
          
          <p className={cn(
            'text-sm',
            error && 'text-red-600',
            success && 'text-green-600',
            warning && 'text-yellow-600',
            info && 'text-blue-600',
            !error && !success && !warning && !info && 'text-gray-500',
            errorClassName,
            helperClassName
          )}>
            {error || success || warning || info || helperText}
          </p>
        </div>
      )}
      
      {showCharacterCount && maxLength && (
        <div className="mt-1 text-right">
          <span className={cn(
            'text-xs',
            characterCount > maxLength * 0.9 ? 'text-red-500' : 'text-gray-500'
          )}>
            {characterCount}/{maxLength}
          </span>
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

// Password Input Component
interface PasswordInputProps extends Omit<InputProps, 'type' | 'rightIcon'> {
  showStrengthIndicator?: boolean;
  strengthRules?: {
    minLength?: number;
    requireUppercase?: boolean;
    requireLowercase?: boolean;
    requireNumbers?: boolean;
    requireSpecialChars?: boolean;
  };
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>((
  {
    showStrengthIndicator = false,
    strengthRules = {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
    },
    value,
    onChange,
    ...props
  },
  ref
) => {
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState(value || '');
  const passwordValue = value !== undefined ? value : internalValue;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };
  
  const getPasswordStrength = () => {
    const password = String(passwordValue);
    let score = 0;
    const checks = {
      length: password.length >= (strengthRules.minLength || 8),
      uppercase: strengthRules.requireUppercase ? /[A-Z]/.test(password) : true,
      lowercase: strengthRules.requireLowercase ? /[a-z]/.test(password) : true,
      numbers: strengthRules.requireNumbers ? /\d/.test(password) : true,
      special: strengthRules.requireSpecialChars ? /[^A-Za-z0-9]/.test(password) : true,
    };
    
    Object.values(checks).forEach(check => {
      if (check) score++;
    });
    
    return { score, checks, total: Object.keys(checks).length };
  };
  
  const strength = showStrengthIndicator ? getPasswordStrength() : null;
  
  const getStrengthColor = () => {
    if (!strength) return '';
    const percentage = (strength.score / strength.total) * 100;
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };
  
  const getStrengthText = () => {
    if (!strength) return '';
    const percentage = (strength.score / strength.total) * 100;
    if (percentage >= 80) return 'Strong';
    if (percentage >= 60) return 'Good';
    if (percentage >= 40) return 'Fair';
    return 'Weak';
  };
  
  return (
    <div>
      <Input
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        value={passwordValue}
        onChange={handleChange}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        }
        {...props}
      />
      
      {showStrengthIndicator && passwordValue && strength && (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">Password strength</span>
            <span className="text-xs font-medium">{getStrengthText()}</span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                getStrengthColor()
              )}
              style={{ width: `${(strength.score / strength.total) * 100}%` }}
            />
          </div>
          
          <div className="mt-2 space-y-1">
            {Object.entries(strength.checks).map(([key, passed]) => {
              const labels = {
                length: `At least ${strengthRules.minLength || 8} characters`,
                uppercase: 'One uppercase letter',
                lowercase: 'One lowercase letter',
                numbers: 'One number',
                special: 'One special character',
              };
              
              return (
                <div key={key} className="flex items-center space-x-2">
                  <div className={cn(
                    'w-3 h-3 rounded-full flex items-center justify-center',
                    passed ? 'bg-green-500' : 'bg-gray-300'
                  )}>
                    {passed && <Check className="w-2 h-2 text-white" />}
                  </div>
                  <span className={cn(
                    'text-xs',
                    passed ? 'text-green-600' : 'text-gray-500'
                  )}>
                    {labels[key as keyof typeof labels]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

// Search Input Component
interface SearchInputProps extends Omit<InputProps, 'leftIcon' | 'type'> {
  onSearch?: (value: string) => void;
  suggestions?: string[];
  showSuggestions?: boolean;
  onSuggestionSelect?: (suggestion: string) => void;
  searchDelay?: number;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>((
  {
    onSearch,
    suggestions = [],
    showSuggestions = false,
    onSuggestionSelect,
    searchDelay = 300,
    value,
    onChange,
    onKeyDown,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const searchValue = value !== undefined ? value : internalValue;
  const timeoutRef = useRef<NodeJS.Timeout>();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const filteredSuggestions = suggestions.filter(suggestion =>
    suggestion.toLowerCase().includes(String(searchValue).toLowerCase())
  );
  
  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    if (searchValue) {
      timeoutRef.current = setTimeout(() => {
        onSearch?.(String(searchValue));
      }, searchDelay);
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [searchValue, onSearch, searchDelay]);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestionsList(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
    
    if (showSuggestions && e.target.value) {
      setShowSuggestionsList(true);
      setSelectedSuggestionIndex(-1);
    } else {
      setShowSuggestionsList(false);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showSuggestionsList && filteredSuggestions.length > 0) {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedSuggestionIndex(prev => 
            prev < filteredSuggestions.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedSuggestionIndex(prev => 
            prev > 0 ? prev - 1 : filteredSuggestions.length - 1
          );
          break;
        case 'Enter':
          e.preventDefault();
          if (selectedSuggestionIndex >= 0) {
            handleSuggestionSelect(filteredSuggestions[selectedSuggestionIndex]);
          } else {
            onSearch?.(String(searchValue));
          }
          break;
        case 'Escape':
          setShowSuggestionsList(false);
          setSelectedSuggestionIndex(-1);
          break;
      }
    }
    
    onKeyDown?.(e);
  };
  
  const handleSuggestionSelect = (suggestion: string) => {
    if (value === undefined) {
      setInternalValue(suggestion);
    }
    onSuggestionSelect?.(suggestion);
    setShowSuggestionsList(false);
    setSelectedSuggestionIndex(-1);
  };
  
  return (
    <div ref={containerRef} className="relative">
      <Input
        ref={ref}
        type="search"
        value={searchValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        leftIcon={<Search />}
        clearable
        onClear={() => {
          if (value === undefined) {
            setInternalValue('');
          }
          setShowSuggestionsList(false);
        }}
        {...props}
      />
      
      {showSuggestions && showSuggestionsList && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={suggestion}
              onClick={() => handleSuggestionSelect(suggestion)}
              className={cn(
                'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors',
                index === selectedSuggestionIndex && 'bg-blue-50 text-blue-600'
              )}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

// Number Input Component
interface NumberInputProps extends Omit<InputProps, 'type' | 'onChange'> {
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  allowNegative?: boolean;
  allowDecimal?: boolean;
  showSteppers?: boolean;
  onChange?: (value: number | undefined) => void;
  onValueChange?: (value: number | undefined) => void;
  format?: 'number' | 'currency' | 'percentage';
  currency?: string;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>((
  {
    min,
    max,
    step = 1,
    precision = 0,
    allowNegative = true,
    allowDecimal = true,
    showSteppers = true,
    onChange,
    onValueChange,
    format = 'number',
    currency = 'USD',
    value,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState<number | undefined>(value as number);
  const numericValue = value !== undefined ? value as number : internalValue;
  
  const formatValue = (val: number | undefined) => {
    if (val === undefined || isNaN(val)) return '';
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency,
        }).format(val);
      case 'percentage':
        return `${val}%`;
      default:
        return val.toString();
    }
  };
  
  const parseValue = (str: string): number | undefined => {
    if (!str) return undefined;
    
    // Remove formatting characters
    let cleanStr = str.replace(/[^0-9.-]/g, '');
    
    if (!allowNegative) {
      cleanStr = cleanStr.replace(/-/g, '');
    }
    
    if (!allowDecimal) {
      cleanStr = cleanStr.split('.')[0];
    }
    
    const parsed = parseFloat(cleanStr);
    return isNaN(parsed) ? undefined : parsed;
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseValue(e.target.value);
    
    if (parsed !== undefined) {
      let finalValue = parsed;
      
      if (min !== undefined && finalValue < min) finalValue = min;
      if (max !== undefined && finalValue > max) finalValue = max;
      
      if (precision > 0) {
        finalValue = parseFloat(finalValue.toFixed(precision));
      }
      
      if (value === undefined) {
        setInternalValue(finalValue);
      }
      onChange?.(finalValue);
      onValueChange?.(finalValue);
    } else {
      if (value === undefined) {
        setInternalValue(undefined);
      }
      onChange?.(undefined);
      onValueChange?.(undefined);
    }
  };
  
  const handleIncrement = () => {
    const current = numericValue || 0;
    const newValue = current + step;
    
    if (max === undefined || newValue <= max) {
      const finalValue = precision > 0 ? parseFloat(newValue.toFixed(precision)) : newValue;
      
      if (value === undefined) {
        setInternalValue(finalValue);
      }
      onChange?.(finalValue);
      onValueChange?.(finalValue);
    }
  };
  
  const handleDecrement = () => {
    const current = numericValue || 0;
    const newValue = current - step;
    
    if (min === undefined || newValue >= min) {
      const finalValue = precision > 0 ? parseFloat(newValue.toFixed(precision)) : newValue;
      
      if (value === undefined) {
        setInternalValue(finalValue);
      }
      onChange?.(finalValue);
      onValueChange?.(finalValue);
    }
  };
  
  return (
    <Input
      ref={ref}
      type="text"
      inputMode="numeric"
      value={formatValue(numericValue)}
      onChange={handleChange}
      rightElement={
        showSteppers ? (
          <div className="flex flex-col">
            <button
              type="button"
              onClick={handleIncrement}
              disabled={max !== undefined && (numericValue || 0) >= max}
              className="px-1 py-0.5 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={handleDecrement}
              disabled={min !== undefined && (numericValue || 0) <= min}
              className="px-1 py-0.5 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        ) : undefined
      }
      {...props}
    />
  );
});

NumberInput.displayName = 'NumberInput';

export type {
  InputProps,
  PasswordInputProps,
  SearchInputProps,
  NumberInputProps,
};