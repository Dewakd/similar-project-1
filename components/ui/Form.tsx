import React, { forwardRef, createContext, useContext, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  AlertCircle,
  Check,
  Info,
  Eye,
  EyeOff,
  Upload,
  X,
  Plus,
  Minus,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  Lock,
  Search,
  Tag,
  FileText,
  Image,
  File,
  Star,
  Heart,
  Bookmark,
  Flag,
  MapPin,
  Globe,
  Building,
  GraduationCap,
  BookOpen,
  Award,
  Target,
  Zap,
  Shield,
  Settings,
  HelpCircle,
  Save,
  Send,
  Edit,
  Copy,
  Paste,
  Download,
  Share,
  Trash,
  Archive,
  Folder,
  Database,
  Server,
  Cloud,
  Wifi,
  Battery,
  Monitor,
  Smartphone,
  Headphones,
  Camera,
  Mic,
  Volume2,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Repeat,
  Shuffle,
  Radio,
  Tv,
  Film,
  Gamepad2,
  Mouse,
  Keyboard,
  Printer,
  Scanner,
  HardDrive,
  Cpu,
  MemoryStick,
  Usb,
  Router,
  Projector,
  Webcam,
  CloudDownload,
  CloudUpload,
  Inbox,
  MessageSquare,
  Bell,
  Notification,
} from 'lucide-react';

// Form Context
interface FormContextValue {
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  values: Record<string, any>;
  setFieldValue: (name: string, value: any) => void;
  setFieldError: (name: string, error: string) => void;
  setFieldTouched: (name: string, touched: boolean) => void;
  validateField: (name: string) => void;
  isSubmitting: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'flushed' | 'unstyled';
  layout?: 'vertical' | 'horizontal' | 'inline';
  disabled?: boolean;
  readOnly?: boolean;
}

const FormContext = createContext<FormContextValue | undefined>(undefined);

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a Form component');
  }
  return context;
};

// Validation types
export type ValidationRule = {
  required?: boolean | string;
  minLength?: number | { value: number; message: string };
  maxLength?: number | { value: number; message: string };
  min?: number | { value: number; message: string };
  max?: number | { value: number; message: string };
  pattern?: RegExp | { value: RegExp; message: string };
  email?: boolean | string;
  url?: boolean | string;
  custom?: (value: any) => string | undefined;
};

// Form Component
interface FormProps {
  children: React.ReactNode;
  onSubmit?: (values: Record<string, any>) => void | Promise<void>;
  initialValues?: Record<string, any>;
  validationSchema?: Record<string, ValidationRule>;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'flushed' | 'unstyled';
  layout?: 'vertical' | 'horizontal' | 'inline';
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  readOnly?: boolean;
  autoComplete?: 'on' | 'off';
  noValidate?: boolean;
  className?: string;
  onValuesChange?: (values: Record<string, any>) => void;
  onErrorsChange?: (errors: Record<string, string>) => void;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  resetOnSubmit?: boolean;
}

export const Form = forwardRef<HTMLFormElement, FormProps>((
  {
    children,
    onSubmit,
    initialValues = {},
    validationSchema = {},
    size = 'md',
    variant = 'default',
    layout = 'vertical',
    spacing = 'md',
    disabled = false,
    readOnly = false,
    autoComplete = 'on',
    noValidate = true,
    className,
    onValuesChange,
    onErrorsChange,
    validateOnChange = true,
    validateOnBlur = true,
    resetOnSubmit = false,
    ...props
  },
  ref
) => {
  const [values, setValues] = useState<Record<string, any>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const validateField = (name: string) => {
    const value = values[name];
    const rules = validationSchema[name];
    
    if (!rules) return;
    
    let error = '';
    
    // Required validation
    if (rules.required) {
      const message = typeof rules.required === 'string' ? rules.required : `${name} is required`;
      if (!value || (typeof value === 'string' && !value.trim())) {
        error = message;
      }
    }
    
    if (value && !error) {
      // MinLength validation
      if (rules.minLength) {
        const minLength = typeof rules.minLength === 'number' ? rules.minLength : rules.minLength.value;
        const message = typeof rules.minLength === 'object' ? rules.minLength.message : `${name} must be at least ${minLength} characters`;
        if (typeof value === 'string' && value.length < minLength) {
          error = message;
        }
      }
      
      // MaxLength validation
      if (rules.maxLength) {
        const maxLength = typeof rules.maxLength === 'number' ? rules.maxLength : rules.maxLength.value;
        const message = typeof rules.maxLength === 'object' ? rules.maxLength.message : `${name} must be no more than ${maxLength} characters`;
        if (typeof value === 'string' && value.length > maxLength) {
          error = message;
        }
      }
      
      // Min validation
      if (rules.min) {
        const min = typeof rules.min === 'number' ? rules.min : rules.min.value;
        const message = typeof rules.min === 'object' ? rules.min.message : `${name} must be at least ${min}`;
        if (typeof value === 'number' && value < min) {
          error = message;
        }
      }
      
      // Max validation
      if (rules.max) {
        const max = typeof rules.max === 'number' ? rules.max : rules.max.value;
        const message = typeof rules.max === 'object' ? rules.max.message : `${name} must be no more than ${max}`;
        if (typeof value === 'number' && value > max) {
          error = message;
        }
      }
      
      // Pattern validation
      if (rules.pattern) {
        const pattern = typeof rules.pattern === 'object' && 'value' in rules.pattern ? rules.pattern.value : rules.pattern as RegExp;
        const message = typeof rules.pattern === 'object' && 'message' in rules.pattern ? rules.pattern.message : `${name} format is invalid`;
        if (typeof value === 'string' && !pattern.test(value)) {
          error = message;
        }
      }
      
      // Email validation
      if (rules.email) {
        const message = typeof rules.email === 'string' ? rules.email : 'Please enter a valid email address';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof value === 'string' && !emailPattern.test(value)) {
          error = message;
        }
      }
      
      // URL validation
      if (rules.url) {
        const message = typeof rules.url === 'string' ? rules.url : 'Please enter a valid URL';
        try {
          new URL(value);
        } catch {
          error = message;
        }
      }
      
      // Custom validation
      if (rules.custom) {
        const customError = rules.custom(value);
        if (customError) {
          error = customError;
        }
      }
    }
    
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  
  const setFieldValue = (name: string, value: any) => {
    setValues(prev => {
      const newValues = { ...prev, [name]: value };
      onValuesChange?.(newValues);
      return newValues;
    });
    
    if (validateOnChange) {
      setTimeout(() => validateField(name), 0);
    }
  };
  
  const setFieldError = (name: string, error: string) => {
    setErrors(prev => {
      const newErrors = { ...prev, [name]: error };
      onErrorsChange?.(newErrors);
      return newErrors;
    });
  };
  
  const setFieldTouched = (name: string, touched: boolean) => {
    setTouched(prev => ({ ...prev, [name]: touched }));
    
    if (touched && validateOnBlur) {
      setTimeout(() => validateField(name), 0);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    // Validate all fields
    Object.keys(validationSchema).forEach(validateField);
    
    // Wait for validation to complete
    await new Promise(resolve => setTimeout(resolve, 0));
    
    const hasErrors = Object.values(errors).some(error => error);
    
    if (!hasErrors && onSubmit) {
      try {
        await onSubmit(values);
        if (resetOnSubmit) {
          setValues(initialValues);
          setErrors({});
          setTouched({});
        }
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
    
    setIsSubmitting(false);
  };
  
  const getSpacingStyles = () => {
    switch (spacing) {
      case 'xs':
        return 'space-y-2';
      case 'sm':
        return 'space-y-3';
      case 'md':
        return 'space-y-4';
      case 'lg':
        return 'space-y-6';
      case 'xl':
        return 'space-y-8';
      default:
        return 'space-y-4';
    }
  };
  
  const getLayoutStyles = () => {
    switch (layout) {
      case 'horizontal':
        return 'space-y-0';
      case 'inline':
        return 'flex flex-wrap gap-4';
      default:
        return getSpacingStyles();
    }
  };
  
  const contextValue: FormContextValue = {
    errors,
    touched,
    values,
    setFieldValue,
    setFieldError,
    setFieldTouched,
    validateField,
    isSubmitting,
    size,
    variant,
    layout,
    disabled,
    readOnly,
  };
  
  return (
    <FormContext.Provider value={contextValue}>
      <form
        ref={ref}
        onSubmit={handleSubmit}
        autoComplete={autoComplete}
        noValidate={noValidate}
        className={cn(
          'w-full',
          getLayoutStyles(),
          disabled && 'opacity-50 pointer-events-none',
          className
        )}
        {...props}
      >
        {children}
      </form>
    </FormContext.Provider>
  );
});

Form.displayName = 'Form';

// Form Field Component
interface FormFieldProps {
  name: string;
  children: React.ReactNode;
  label?: string;
  description?: string;
  required?: boolean;
  className?: string;
  labelClassName?: string;
  errorClassName?: string;
  helperClassName?: string;
}

export const FormField = forwardRef<HTMLDivElement, FormFieldProps>((
  {
    name,
    children,
    label,
    description,
    required,
    className,
    labelClassName,
    errorClassName,
    helperClassName,
    ...props
  },
  ref
) => {
  const { errors, touched, layout } = useFormContext();
  
  const error = touched[name] ? errors[name] : '';
  
  const isHorizontal = layout === 'horizontal';
  const isInline = layout === 'inline';
  
  return (
    <div
      ref={ref}
      className={cn(
        'w-full',
        isHorizontal && 'grid grid-cols-1 md:grid-cols-3 gap-4 items-start',
        isInline && 'flex-1 min-w-0',
        className
      )}
      {...props}
    >
      {label && (
        <label
          htmlFor={name}
          className={cn(
            'block text-sm font-medium text-gray-700',
            isHorizontal && 'md:text-right md:pt-2',
            required && 'after:content-["*"] after:text-red-500 after:ml-1',
            labelClassName
          )}
        >
          {label}
        </label>
      )}
      
      <div className={cn(isHorizontal && 'md:col-span-2')}>
        {description && (
          <p className="text-sm text-gray-500 mb-2">{description}</p>
        )}
        
        {children}
        
        {error && (
          <div className="mt-1 flex items-start space-x-1">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <p className={cn('text-sm text-red-600', errorClassName)}>
              {error}
            </p>
          </div>
        )}
      </div>
    </div>
  );
});

FormField.displayName = 'FormField';

// Form Input Component
interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  name: string;
  label?: string;
  description?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isInvalid?: boolean;
  clearable?: boolean;
  loading?: boolean;
  showCharacterCount?: boolean;
  maxLength?: number;
  containerClassName?: string;
  inputClassName?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>((
  {
    name,
    label,
    description,
    helperText,
    leftIcon,
    rightIcon,
    leftElement,
    rightElement,
    isInvalid,
    clearable = false,
    loading = false,
    showCharacterCount = false,
    maxLength,
    containerClassName,
    inputClassName,
    className,
    ...props
  },
  ref
) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    size = 'md',
    variant = 'default',
    disabled,
    readOnly,
  } = useFormContext();
  
  const value = values[name] || '';
  const error = touched[name] ? errors[name] : '';
  const hasError = isInvalid || !!error;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFieldValue(name, e.target.value);
    props.onChange?.(e);
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFieldTouched(name, true);
    props.onBlur?.(e);
  };
  
  const handleClear = () => {
    setFieldValue(name, '');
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
        return 'bg-transparent border-0';
      default:
        return 'bg-white border-gray-300 focus:border-blue-500';
    }
  };
  
  const getStateStyles = () => {
    if (hasError) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    }
    return '';
  };
  
  return (
    <FormField
      name={name}
      label={label}
      description={description}
      required={props.required}
      className={containerClassName}
    >
      <div className="relative">
        <div className={cn(
          'relative flex items-center',
          className
        )}>
          {(leftIcon || leftElement) && (
            <div className="absolute left-0 inset-y-0 flex items-center pl-3 pointer-events-none">
              {leftIcon && <span className="w-4 h-4 text-gray-400">{leftIcon}</span>}
              {leftElement}
            </div>
          )}
          
          <input
            ref={ref}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={disabled || loading}
            readOnly={readOnly}
            maxLength={maxLength}
            className={cn(
              'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
              getSizeStyles(),
              getVariantStyles(),
              getStateStyles(),
              (leftIcon || leftElement) && 'pl-10',
              (rightIcon || rightElement || clearable || loading) && 'pr-10',
              disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
              readOnly && 'bg-gray-50',
              inputClassName
            )}
            {...props}
          />
          
          {(rightIcon || rightElement || clearable || loading) && (
            <div className="absolute right-0 inset-y-0 flex items-center pr-3">
              {loading && (
                <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
              )}
              
              {clearable && value && !loading && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              
              {rightIcon && !clearable && !loading && (
                <span className="w-4 h-4 text-gray-400">{rightIcon}</span>
              )}
              
              {rightElement && !clearable && !loading && rightElement}
            </div>
          )}
        </div>
        
        {(showCharacterCount || helperText) && (
          <div className="mt-1 flex justify-between items-center">
            {helperText && (
              <p className="text-sm text-gray-500">{helperText}</p>
            )}
            
            {showCharacterCount && (
              <p className="text-sm text-gray-500">
                {value.length}{maxLength && `/${maxLength}`}
              </p>
            )}
          </div>
        )}
      </div>
    </FormField>
  );
});

FormInput.displayName = 'FormInput';

// Form Textarea Component
interface FormTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  name: string;
  label?: string;
  description?: string;
  helperText?: string;
  isInvalid?: boolean;
  clearable?: boolean;
  showCharacterCount?: boolean;
  showWordCount?: boolean;
  showLineCount?: boolean;
  autoResize?: boolean;
  minRows?: number;
  maxRows?: number;
  containerClassName?: string;
  textareaClassName?: string;
}

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>((
  {
    name,
    label,
    description,
    helperText,
    isInvalid,
    clearable = false,
    showCharacterCount = false,
    showWordCount = false,
    showLineCount = false,
    autoResize = false,
    minRows = 3,
    maxRows = 10,
    containerClassName,
    textareaClassName,
    className,
    ...props
  },
  ref
) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    size = 'md',
    variant = 'default',
    disabled,
    readOnly,
  } = useFormContext();
  
  const value = values[name] || '';
  const error = touched[name] ? errors[name] : '';
  const hasError = isInvalid || !!error;
  
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFieldValue(name, e.target.value);
    props.onChange?.(e);
    
    if (autoResize && textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight);
      const minHeight = lineHeight * minRows;
      const maxHeight = lineHeight * maxRows;
      
      textarea.style.height = `${Math.min(Math.max(scrollHeight, minHeight), maxHeight)}px`;
    }
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setFieldTouched(name, true);
    props.onBlur?.(e);
  };
  
  const handleClear = () => {
    setFieldValue(name, '');
    if (autoResize && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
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
        return 'bg-transparent border-0';
      default:
        return 'bg-white border-gray-300 focus:border-blue-500';
    }
  };
  
  const getStateStyles = () => {
    if (hasError) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    }
    return '';
  };
  
  const wordCount = value.trim().split(/\s+/).filter(word => word.length > 0).length;
  const lineCount = value.split('\n').length;
  
  React.useImperativeHandle(ref, () => textareaRef.current!);
  
  return (
    <FormField
      name={name}
      label={label}
      description={description}
      required={props.required}
      className={containerClassName}
    >
      <div className="relative">
        <div className={cn('relative', className)}>
          <textarea
            ref={textareaRef}
            id={name}
            name={name}
            value={value}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={disabled}
            readOnly={readOnly}
            rows={autoResize ? minRows : props.rows || minRows}
            className={cn(
              'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 resize-none',
              getSizeStyles(),
              getVariantStyles(),
              getStateStyles(),
              clearable && 'pr-10',
              disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
              readOnly && 'bg-gray-50',
              !autoResize && 'resize-y',
              textareaClassName
            )}
            {...props}
          />
          
          {clearable && value && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-2 right-2 p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {(showCharacterCount || showWordCount || showLineCount || helperText) && (
          <div className="mt-1 flex justify-between items-center">
            {helperText && (
              <p className="text-sm text-gray-500">{helperText}</p>
            )}
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              {showCharacterCount && (
                <span>
                  {value.length}{props.maxLength && `/${props.maxLength}`} characters
                </span>
              )}
              
              {showWordCount && (
                <span>{wordCount} words</span>
              )}
              
              {showLineCount && (
                <span>{lineCount} lines</span>
              )}
            </div>
          </div>
        )}
      </div>
    </FormField>
  );
});

FormTextarea.displayName = 'FormTextarea';

// Form Select Component
interface FormSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  name: string;
  label?: string;
  description?: string;
  helperText?: string;
  options: Array<{ value: string | number; label: string; disabled?: boolean }>;
  placeholder?: string;
  isInvalid?: boolean;
  containerClassName?: string;
  selectClassName?: string;
}

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>((
  {
    name,
    label,
    description,
    helperText,
    options,
    placeholder,
    isInvalid,
    containerClassName,
    selectClassName,
    className,
    ...props
  },
  ref
) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    size = 'md',
    variant = 'default',
    disabled,
    readOnly,
  } = useFormContext();
  
  const value = values[name] || '';
  const error = touched[name] ? errors[name] : '';
  const hasError = isInvalid || !!error;
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFieldValue(name, e.target.value);
    props.onChange?.(e);
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLSelectElement>) => {
    setFieldTouched(name, true);
    props.onBlur?.(e);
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
        return 'bg-transparent border-0';
      default:
        return 'bg-white border-gray-300 focus:border-blue-500';
    }
  };
  
  const getStateStyles = () => {
    if (hasError) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    }
    return '';
  };
  
  return (
    <FormField
      name={name}
      label={label}
      description={description}
      required={props.required}
      className={containerClassName}
    >
      <div className={cn('relative', className)}>
        <select
          ref={ref}
          id={name}
          name={name}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          className={cn(
            'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 appearance-none bg-no-repeat bg-right bg-[length:16px_16px] pr-8',
            getSizeStyles(),
            getVariantStyles(),
            getStateStyles(),
            disabled && 'opacity-50 cursor-not-allowed bg-gray-50',
            readOnly && 'bg-gray-50',
            selectClassName
          )}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
          }}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        {helperText && (
          <p className="mt-1 text-sm text-gray-500">{helperText}</p>
        )}
      </div>
    </FormField>
  );
});

FormSelect.displayName = 'FormSelect';

// Form Checkbox Component
interface FormCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  name: string;
  label?: string;
  description?: string;
  helperText?: string;
  isInvalid?: boolean;
  containerClassName?: string;
  checkboxClassName?: string;
}

export const FormCheckbox = forwardRef<HTMLInputElement, FormCheckboxProps>((
  {
    name,
    label,
    description,
    helperText,
    isInvalid,
    containerClassName,
    checkboxClassName,
    className,
    ...props
  },
  ref
) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    size = 'md',
    disabled,
    readOnly,
  } = useFormContext();
  
  const value = values[name] || false;
  const error = touched[name] ? errors[name] : '';
  const hasError = isInvalid || !!error;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFieldValue(name, e.target.checked);
    props.onChange?.(e);
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFieldTouched(name, true);
    props.onBlur?.(e);
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-5 h-5';
      case 'lg':
        return 'w-6 h-6';
      case 'xl':
        return 'w-7 h-7';
      default:
        return 'w-5 h-5';
    }
  };
  
  return (
    <div className={cn('w-full', containerClassName)}>
      {description && (
        <p className="text-sm text-gray-500 mb-2">{description}</p>
      )}
      
      <div className={cn('flex items-start space-x-3', className)}>
        <input
          ref={ref}
          id={name}
          name={name}
          type="checkbox"
          checked={value}
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={disabled}
          className={cn(
            'border-gray-300 rounded text-blue-600 focus:ring-blue-500 focus:ring-offset-2',
            getSizeStyles(),
            hasError && 'border-red-500',
            disabled && 'opacity-50 cursor-not-allowed',
            readOnly && 'pointer-events-none',
            checkboxClassName
          )}
          {...props}
        />
        
        {label && (
          <label
            htmlFor={name}
            className={cn(
              'text-sm text-gray-700 cursor-pointer',
              disabled && 'cursor-not-allowed opacity-50',
              readOnly && 'cursor-default'
            )}
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
      </div>
      
      {(error || helperText) && (
        <div className="mt-1 flex items-start space-x-1">
          {error && <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />}
          <p className={cn(
            'text-sm',
            error ? 'text-red-600' : 'text-gray-500'
          )}>
            {error || helperText}
          </p>
        </div>
      )}
    </div>
  );
});

FormCheckbox.displayName = 'FormCheckbox';

// Form Radio Group Component
interface FormRadioOption {
  value: string | number;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface FormRadioGroupProps {
  name: string;
  label?: string;
  description?: string;
  helperText?: string;
  options: FormRadioOption[];
  isInvalid?: boolean;
  direction?: 'horizontal' | 'vertical';
  containerClassName?: string;
  radioClassName?: string;
}

export const FormRadioGroup = forwardRef<HTMLDivElement, FormRadioGroupProps>((
  {
    name,
    label,
    description,
    helperText,
    options,
    isInvalid,
    direction = 'vertical',
    containerClassName,
    radioClassName,
    ...props
  },
  ref
) => {
  const {
    values,
    errors,
    touched,
    setFieldValue,
    setFieldTouched,
    size = 'md',
    disabled,
    readOnly,
  } = useFormContext();
  
  const value = values[name];
  const error = touched[name] ? errors[name] : '';
  const hasError = isInvalid || !!error;
  
  const handleChange = (optionValue: string | number) => {
    setFieldValue(name, optionValue);
  };
  
  const handleBlur = () => {
    setFieldTouched(name, true);
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-4 h-4';
      case 'md':
        return 'w-5 h-5';
      case 'lg':
        return 'w-6 h-6';
      case 'xl':
        return 'w-7 h-7';
      default:
        return 'w-5 h-5';
    }
  };
  
  return (
    <FormField
      name={name}
      label={label}
      description={description}
      className={containerClassName}
    >
      <div
        ref={ref}
        className={cn(
          'space-y-3',
          direction === 'horizontal' && 'flex flex-wrap gap-6 space-y-0'
        )}
        {...props}
      >
        {options.map((option) => (
          <div key={option.value} className="flex items-start space-x-3">
            <input
              id={`${name}-${option.value}`}
              name={name}
              type="radio"
              value={option.value}
              checked={value === option.value}
              onChange={() => handleChange(option.value)}
              onBlur={handleBlur}
              disabled={disabled || option.disabled}
              className={cn(
                'border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-2',
                getSizeStyles(),
                hasError && 'border-red-500',
                (disabled || option.disabled) && 'opacity-50 cursor-not-allowed',
                readOnly && 'pointer-events-none',
                radioClassName
              )}
            />
            
            <div className="flex-1">
              <label
                htmlFor={`${name}-${option.value}`}
                className={cn(
                  'text-sm text-gray-700 cursor-pointer',
                  (disabled || option.disabled) && 'cursor-not-allowed opacity-50',
                  readOnly && 'cursor-default'
                )}
              >
                {option.label}
              </label>
              
              {option.description && (
                <p className="text-xs text-gray-500 mt-1">
                  {option.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {helperText && (
        <p className="mt-2 text-sm text-gray-500">{helperText}</p>
      )}
    </FormField>
  );
});

FormRadioGroup.displayName = 'FormRadioGroup';

// Form Submit Button Component
interface FormSubmitProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const FormSubmit = forwardRef<HTMLButtonElement, FormSubmitProps>((
  {
    children,
    size = 'md',
    variant = 'primary',
    fullWidth = false,
    loading,
    loadingText = 'Submitting...',
    leftIcon,
    rightIcon,
    className,
    disabled,
    ...props
  },
  ref
) => {
  const { isSubmitting } = useFormContext();
  
  const isLoading = loading || isSubmitting;
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'px-2 py-1 text-xs';
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'md':
        return 'px-4 py-2 text-sm';
      case 'lg':
        return 'px-6 py-3 text-base';
      case 'xl':
        return 'px-8 py-4 text-lg';
      default:
        return 'px-4 py-2 text-sm';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500';
      case 'secondary':
        return 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500';
      case 'outline':
        return 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500';
      case 'ghost':
        return 'text-gray-700 hover:bg-gray-100 focus:ring-gray-500';
      default:
        return 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500';
    }
  };
  
  return (
    <button
      ref={ref}
      type="submit"
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
        getSizeStyles(),
        getVariantStyles(),
        fullWidth && 'w-full',
        (disabled || isLoading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {isLoading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      
      {!isLoading && leftIcon && (
        <span className="w-4 h-4 mr-2">{leftIcon}</span>
      )}
      
      {isLoading ? loadingText : children}
      
      {!isLoading && rightIcon && (
        <span className="w-4 h-4 ml-2">{rightIcon}</span>
      )}
    </button>
  );
});

FormSubmit.displayName = 'FormSubmit';

export type {
  FormProps,
  FormFieldProps,
  FormInputProps,
  FormTextareaProps,
  FormSelectProps,
  FormCheckboxProps,
  FormRadioGroupProps,
  FormRadioOption,
  FormSubmitProps,
  ValidationRule,
};