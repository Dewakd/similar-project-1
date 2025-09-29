import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  ChevronUp,
  X,
  Check,
  Search,
  AlertCircle,
  Info,
  Plus,
  Minus,
  Filter,
  SortAsc,
  SortDesc,
  Star,
  Heart,
  Bookmark,
  Tag,
  Flag,
  User,
  Users,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Clock,
  Building,
  Home,
  Briefcase,
  GraduationCap,
  BookOpen,
  Book,
  Library,
  School,
  Award,
  Target,
  Zap,
  Shield,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Settings,
  HelpCircle,
  FileText,
  File,
  Folder,
  Image,
  Video,
  Music,
  Download,
  Upload,
  Share,
  Copy,
  Paste,
  Edit,
  Delete,
  Save,
  Undo,
  Redo,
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
  Camera,
  Mic,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Radio,
  Tv,
  Film,
  Gamepad2,
  Joystick,
  Mouse,
  Keyboard,
  Webcam,
  Projector,
  Router,
  Server,
  Database,
  Cloud,
  CloudDownload,
  CloudUpload,
  Inbox,
  Send,
  Archive,
  Trash,
  MessageSquare,
  MessageCircle,
  Bell,
  BellOff,
  Notification,
} from 'lucide-react';

// Option interface
export interface SelectOption {
  value: string | number;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  avatar?: string;
  disabled?: boolean;
  group?: string;
  color?: string;
  badge?: string | number;
  metadata?: Record<string, any>;
}

// Base Select Component
interface SelectProps {
  options: SelectOption[];
  value?: string | number | (string | number)[];
  defaultValue?: string | number | (string | number)[];
  onChange?: (value: string | number | (string | number)[]) => void;
  onSelectionChange?: (selectedOptions: SelectOption[]) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  error?: string;
  success?: string;
  warning?: string;
  info?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'filled' | 'flushed' | 'unstyled';
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  fullWidth?: boolean;
  multiple?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  loading?: boolean;
  maxHeight?: number;
  maxSelections?: number;
  groupBy?: string;
  sortBy?: 'label' | 'value' | 'custom';
  sortOrder?: 'asc' | 'desc';
  customSort?: (a: SelectOption, b: SelectOption) => number;
  renderOption?: (option: SelectOption, isSelected: boolean) => React.ReactNode;
  renderValue?: (selectedOptions: SelectOption[]) => React.ReactNode;
  noOptionsMessage?: string;
  loadingMessage?: string;
  searchPlaceholder?: string;
  helperText?: string;
  containerClassName?: string;
  labelClassName?: string;
  selectClassName?: string;
  optionClassName?: string;
  errorClassName?: string;
  helperClassName?: string;
  closeOnSelect?: boolean;
  allowCustomValue?: boolean;
  onCreateOption?: (inputValue: string) => SelectOption;
  creatable?: boolean;
  createOptionLabel?: (inputValue: string) => string;
  isValidNewOption?: (inputValue: string) => boolean;
  formatCreateLabel?: (inputValue: string) => string;
  onInputChange?: (inputValue: string) => void;
  inputValue?: string;
  menuIsOpen?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  autoFocus?: boolean;
  escapeClearsValue?: boolean;
  isClearable?: boolean;
  isMulti?: boolean;
  hideSelectedOptions?: boolean;
  closeMenuOnScroll?: boolean;
  blurInputOnSelect?: boolean;
  captureMenuScroll?: boolean;
  menuPlacement?: 'auto' | 'bottom' | 'top';
  menuPosition?: 'absolute' | 'fixed';
  menuShouldBlockScroll?: boolean;
  menuShouldScrollIntoView?: boolean;
  openMenuOnClick?: boolean;
  openMenuOnFocus?: boolean;
  pageSize?: number;
  tabSelectsValue?: boolean;
  delimiter?: string;
}

export const Select = forwardRef<HTMLDivElement, SelectProps>((
  {
    options = [],
    value,
    defaultValue,
    onChange,
    onSelectionChange,
    placeholder = 'Select an option...',
    label,
    description,
    error,
    success,
    warning,
    info,
    size = 'md',
    variant = 'default',
    isRequired = false,
    isDisabled = false,
    isReadOnly = false,
    isInvalid = false,
    fullWidth = false,
    multiple = false,
    searchable = false,
    clearable = false,
    loading = false,
    maxHeight = 200,
    maxSelections,
    groupBy,
    sortBy,
    sortOrder = 'asc',
    customSort,
    renderOption,
    renderValue,
    noOptionsMessage = 'No options available',
    loadingMessage = 'Loading...',
    searchPlaceholder = 'Search options...',
    helperText,
    containerClassName,
    labelClassName,
    selectClassName,
    optionClassName,
    errorClassName,
    helperClassName,
    closeOnSelect = true,
    creatable = false,
    createOptionLabel = (inputValue: string) => `Create "${inputValue}"`,
    isValidNewOption = (inputValue: string) => inputValue.trim().length > 0,
    onCreateOption,
    onInputChange,
    inputValue: controlledInputValue,
    menuIsOpen: controlledMenuIsOpen,
    onMenuOpen,
    onMenuClose,
    autoFocus = false,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState<string | number | (string | number)[]>(
    defaultValue || (multiple ? [] : '')
  );
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  
  const currentValue = value !== undefined ? value : internalValue;
  const currentInputValue = controlledInputValue !== undefined ? controlledInputValue : inputValue;
  const menuIsOpen = controlledMenuIsOpen !== undefined ? controlledMenuIsOpen : isOpen;
  
  // Get selected options
  const selectedOptions = React.useMemo(() => {
    if (multiple) {
      const values = Array.isArray(currentValue) ? currentValue : [];
      return options.filter(option => values.includes(option.value));
    } else {
      return options.filter(option => option.value === currentValue);
    }
  }, [options, currentValue, multiple]);
  
  // Filter and sort options
  const filteredOptions = React.useMemo(() => {
    let filtered = options;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        option.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Add create option if creatable
    if (creatable && searchTerm && isValidNewOption(searchTerm)) {
      const existingOption = options.find(option => 
        option.label.toLowerCase() === searchTerm.toLowerCase()
      );
      if (!existingOption) {
        filtered = [
          {
            value: searchTerm,
            label: createOptionLabel(searchTerm),
            isCreateOption: true,
          } as SelectOption & { isCreateOption: boolean },
          ...filtered,
        ];
      }
    }
    
    // Sort options
    if (sortBy || customSort) {
      filtered = [...filtered].sort((a, b) => {
        if (customSort) return customSort(a, b);
        
        let aValue: string | number;
        let bValue: string | number;
        
        switch (sortBy) {
          case 'value':
            aValue = a.value;
            bValue = b.value;
            break;
          case 'label':
          default:
            aValue = a.label;
            bValue = b.label;
            break;
        }
        
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          const comparison = aValue.localeCompare(bValue);
          return sortOrder === 'desc' ? -comparison : comparison;
        }
        
        if (aValue < bValue) return sortOrder === 'desc' ? 1 : -1;
        if (aValue > bValue) return sortOrder === 'desc' ? -1 : 1;
        return 0;
      });
    }
    
    return filtered;
  }, [options, searchTerm, creatable, isValidNewOption, createOptionLabel, sortBy, customSort, sortOrder]);
  
  // Group options
  const groupedOptions = React.useMemo(() => {
    if (!groupBy) return { '': filteredOptions };
    
    return filteredOptions.reduce((groups, option) => {
      const group = option[groupBy as keyof SelectOption] as string || 'Other';
      if (!groups[group]) groups[group] = [];
      groups[group].push(option);
      return groups;
    }, {} as Record<string, SelectOption[]>);
  }, [filteredOptions, groupBy]);
  
  const handleToggle = () => {
    if (isDisabled || isReadOnly) return;
    
    const newIsOpen = !menuIsOpen;
    setIsOpen(newIsOpen);
    
    if (newIsOpen) {
      onMenuOpen?.();
      if (searchable && inputRef.current) {
        inputRef.current.focus();
      }
    } else {
      onMenuClose?.();
      setSearchTerm('');
      setInputValue('');
      setFocusedIndex(-1);
    }
  };
  
  const handleOptionSelect = (option: SelectOption & { isCreateOption?: boolean }) => {
    if (option.disabled) return;
    
    // Handle create option
    if (option.isCreateOption && onCreateOption) {
      const newOption = onCreateOption(searchTerm);
      option = newOption;
    }
    
    let newValue: string | number | (string | number)[];
    let newSelectedOptions: SelectOption[];
    
    if (multiple) {
      const currentValues = Array.isArray(currentValue) ? currentValue : [];
      const isSelected = currentValues.includes(option.value);
      
      if (isSelected) {
        newValue = currentValues.filter(v => v !== option.value);
        newSelectedOptions = selectedOptions.filter(opt => opt.value !== option.value);
      } else {
        if (maxSelections && currentValues.length >= maxSelections) return;
        newValue = [...currentValues, option.value];
        newSelectedOptions = [...selectedOptions, option];
      }
    } else {
      newValue = option.value;
      newSelectedOptions = [option];
      
      if (closeOnSelect) {
        setIsOpen(false);
        onMenuClose?.();
      }
    }
    
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    onSelectionChange?.(newSelectedOptions);
    
    setSearchTerm('');
    setInputValue('');
    setFocusedIndex(-1);
  };
  
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const newValue = multiple ? [] : '';
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    onSelectionChange?.([]);
  };
  
  const handleRemoveOption = (optionValue: string | number, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (multiple && Array.isArray(currentValue)) {
      const newValue = currentValue.filter(v => v !== optionValue);
      const newSelectedOptions = selectedOptions.filter(opt => opt.value !== optionValue);
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
      onSelectionChange?.(newSelectedOptions);
    }
  };
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    setInputValue(newValue);
    onInputChange?.(newValue);
    setFocusedIndex(-1);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isDisabled || isReadOnly) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!menuIsOpen) {
          setIsOpen(true);
          onMenuOpen?.();
        } else {
          setFocusedIndex(prev => 
            prev < filteredOptions.length - 1 ? prev + 1 : 0
          );
        }
        break;
        
      case 'ArrowUp':
        e.preventDefault();
        if (menuIsOpen) {
          setFocusedIndex(prev => 
            prev > 0 ? prev - 1 : filteredOptions.length - 1
          );
        }
        break;
        
      case 'Enter':
        e.preventDefault();
        if (menuIsOpen && focusedIndex >= 0 && filteredOptions[focusedIndex]) {
          handleOptionSelect(filteredOptions[focusedIndex]);
        } else if (!menuIsOpen) {
          setIsOpen(true);
          onMenuOpen?.();
        }
        break;
        
      case 'Escape':
        if (menuIsOpen) {
          setIsOpen(false);
          onMenuClose?.();
          setSearchTerm('');
          setInputValue('');
          setFocusedIndex(-1);
        }
        break;
        
      case 'Backspace':
        if (multiple && !searchTerm && selectedOptions.length > 0) {
          const lastOption = selectedOptions[selectedOptions.length - 1];
          handleRemoveOption(lastOption.value, e as any);
        }
        break;
    }
  };
  
  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        onMenuClose?.();
        setSearchTerm('');
        setInputValue('');
        setFocusedIndex(-1);
      }
    };
    
    if (menuIsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [menuIsOpen, onMenuClose]);
  
  // Auto focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);
  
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
        return 'bg-gray-100 border-transparent focus-within:bg-white focus-within:border-blue-500';
      case 'flushed':
        return 'bg-transparent border-0 border-b-2 border-gray-300 rounded-none focus-within:border-blue-500';
      case 'unstyled':
        return 'bg-transparent border-0';
      default:
        return 'bg-white border-gray-300 focus-within:border-blue-500';
    }
  };
  
  const getStateStyles = () => {
    if (isInvalid || error) {
      return 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500';
    }
    if (success) {
      return 'border-green-500 focus-within:border-green-500 focus-within:ring-green-500';
    }
    if (warning) {
      return 'border-yellow-500 focus-within:border-yellow-500 focus-within:ring-yellow-500';
    }
    if (info) {
      return 'border-blue-500 focus-within:border-blue-500 focus-within:ring-blue-500';
    }
    return '';
  };
  
  const renderSelectedValue = () => {
    if (renderValue) {
      return renderValue(selectedOptions);
    }
    
    if (multiple) {
      if (selectedOptions.length === 0) {
        return <span className="text-gray-500">{placeholder}</span>;
      }
      
      return (
        <div className="flex flex-wrap gap-1">
          {selectedOptions.map((option) => (
            <span
              key={option.value}
              className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md"
            >
              {option.icon && <span className="w-3 h-3">{option.icon}</span>}
              {option.label}
              <button
                type="button"
                onClick={(e) => handleRemoveOption(option.value, e)}
                className="text-blue-600 hover:text-blue-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      );
    } else {
      if (selectedOptions.length === 0) {
        return <span className="text-gray-500">{placeholder}</span>;
      }
      
      const option = selectedOptions[0];
      return (
        <div className="flex items-center gap-2">
          {option.icon && <span className="w-4 h-4">{option.icon}</span>}
          {option.avatar && (
            <img
              src={option.avatar}
              alt={option.label}
              className="w-5 h-5 rounded-full"
            />
          )}
          <span>{option.label}</span>
          {option.badge && (
            <span className="ml-auto px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
              {option.badge}
            </span>
          )}
        </div>
      );
    }
  };
  
  const renderOptionContent = (option: SelectOption & { isCreateOption?: boolean }, isSelected: boolean) => {
    if (renderOption) {
      return renderOption(option, isSelected);
    }
    
    return (
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {option.icon && <span className="w-4 h-4 flex-shrink-0">{option.icon}</span>}
          {option.avatar && (
            <img
              src={option.avatar}
              alt={option.label}
              className="w-5 h-5 rounded-full flex-shrink-0"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="truncate">{option.label}</div>
            {option.description && (
              <div className="text-xs text-gray-500 truncate">{option.description}</div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2 flex-shrink-0">
          {option.badge && (
            <span className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
              {option.badge}
            </span>
          )}
          {isSelected && <Check className="w-4 h-4 text-blue-600" />}
        </div>
      </div>
    );
  };
  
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
      
      <div ref={containerRef} className="relative">
        <div
          ref={ref}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          tabIndex={isDisabled ? -1 : 0}
          className={cn(
            'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer',
            getSizeStyles(),
            getVariantStyles(),
            getStateStyles(),
            isDisabled && 'opacity-50 cursor-not-allowed bg-gray-50',
            isReadOnly && 'bg-gray-50 cursor-default',
            selectClassName
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              {searchable && menuIsOpen ? (
                <input
                  ref={inputRef}
                  type="text"
                  value={currentInputValue}
                  onChange={handleSearchChange}
                  placeholder={searchPlaceholder}
                  className="w-full bg-transparent border-0 outline-none"
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                renderSelectedValue()
              )}
            </div>
            
            <div className="flex items-center gap-1 flex-shrink-0">
              {loading && (
                <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
              )}
              
              {clearable && selectedOptions.length > 0 && !loading && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              
              <div className="text-gray-400">
                {menuIsOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Options Menu */}
        {menuIsOpen && (
          <div
            ref={listRef}
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50"
            style={{ maxHeight: `${maxHeight}px` }}
          >
            {loading ? (
              <div className="px-3 py-2 text-sm text-gray-500 text-center">
                {loadingMessage}
              </div>
            ) : filteredOptions.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-500 text-center">
                {noOptionsMessage}
              </div>
            ) : (
              <div className="overflow-y-auto" style={{ maxHeight: `${maxHeight}px` }}>
                {Object.entries(groupedOptions).map(([groupName, groupOptions]) => (
                  <div key={groupName}>
                    {groupName && groupBy && (
                      <div className="px-3 py-2 text-xs font-semibold text-gray-500 bg-gray-50 border-b">
                        {groupName}
                      </div>
                    )}
                    
                    {groupOptions.map((option, index) => {
                      const globalIndex = filteredOptions.indexOf(option);
                      const isSelected = multiple
                        ? Array.isArray(currentValue) && currentValue.includes(option.value)
                        : currentValue === option.value;
                      const isFocused = globalIndex === focusedIndex;
                      
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => handleOptionSelect(option)}
                          disabled={option.disabled}
                          className={cn(
                            'w-full px-3 py-2 text-left transition-colors',
                            isFocused && 'bg-blue-50',
                            isSelected && 'bg-blue-100 text-blue-900',
                            option.disabled && 'opacity-50 cursor-not-allowed',
                            !option.disabled && !isFocused && !isSelected && 'hover:bg-gray-50',
                            optionClassName
                          )}
                        >
                          {renderOptionContent(option, isSelected)}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
      {(error || success || warning || info || helperText) && (
        <div className="mt-1 flex items-start space-x-1">
          {(error || success || warning || info) && (
            <div className="flex-shrink-0 mt-0.5 w-4 h-4">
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
    </div>
  );
});

Select.displayName = 'Select';

// Multi Select Component (alias for Select with multiple=true)
export const MultiSelect = forwardRef<HTMLDivElement, Omit<SelectProps, 'multiple'>>((
  props,
  ref
) => {
  return <Select ref={ref} multiple={true} {...props} />;
});

MultiSelect.displayName = 'MultiSelect';

// Searchable Select Component (alias for Select with searchable=true)
export const SearchableSelect = forwardRef<HTMLDivElement, Omit<SelectProps, 'searchable'>>((
  props,
  ref
) => {
  return <Select ref={ref} searchable={true} {...props} />;
});

SearchableSelect.displayName = 'SearchableSelect';

// Creatable Select Component (alias for Select with creatable=true)
export const CreatableSelect = forwardRef<HTMLDivElement, Omit<SelectProps, 'creatable'>>((
  props,
  ref
) => {
  return <Select ref={ref} creatable={true} searchable={true} {...props} />;
});

CreatableSelect.displayName = 'CreatableSelect';

export type {
  SelectProps,
  SelectOption,
};