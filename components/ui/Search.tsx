import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  Search as SearchIcon,
  X,
  Filter,
  SortAsc,
  SortDesc,
  Calendar,
  MapPin,
  User,
  Tag,
  Clock,
  ChevronDown,
  ChevronUp,
  Loader2,
  History,
  TrendingUp,
} from 'lucide-react';

// Search types and interfaces
interface SearchSuggestion {
  id: string;
  text: string;
  type?: 'recent' | 'popular' | 'suggestion';
  category?: string;
  metadata?: Record<string, any>;
}

interface SearchFilter {
  id: string;
  label: string;
  type: 'select' | 'multiselect' | 'range' | 'date' | 'boolean';
  options?: { value: string; label: string }[];
  value?: any;
  placeholder?: string;
}

interface SearchResult {
  id: string;
  title: string;
  description?: string;
  category?: string;
  url?: string;
  metadata?: Record<string, any>;
  relevance?: number;
}

interface SearchState {
  query: string;
  filters: Record<string, any>;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// Base Search Component
interface SearchProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (query: string) => void;
  onClear?: () => void;
  suggestions?: SearchSuggestion[];
  showSuggestions?: boolean;
  loading?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled' | 'outline';
  className?: string;
  autoFocus?: boolean;
  debounceMs?: number;
}

const Search: React.FC<SearchProps> = ({
  placeholder = 'Search...',
  value = '',
  onChange,
  onSearch,
  onClear,
  suggestions = [],
  showSuggestions = true,
  loading = false,
  disabled = false,
  size = 'md',
  variant = 'default',
  className,
  autoFocus = false,
  debounceMs = 300,
}) => {
  const [internalValue, setInternalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestionsList, setShowSuggestionsList] = useState(false);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();
  
  const sizeClasses = {
    sm: 'h-8 text-sm',
    md: 'h-10 text-base',
    lg: 'h-12 text-lg',
  };
  
  const variantClasses = {
    default: 'border border-gray-300 bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
    filled: 'border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
    outline: 'border-2 border-gray-300 bg-transparent focus:border-blue-500',
  };
  
  const filteredSuggestions = useMemo(() => {
    if (!internalValue.trim() || !showSuggestions) return [];
    
    return suggestions.filter(suggestion =>
      suggestion.text.toLowerCase().includes(internalValue.toLowerCase())
    ).slice(0, 8);
  }, [suggestions, internalValue, showSuggestions]);
  
  const debouncedOnChange = useCallback((newValue: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      onChange?.(newValue);
    }, debounceMs);
  }, [onChange, debounceMs]);
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInternalValue(newValue);
    setSelectedSuggestionIndex(-1);
    setShowSuggestionsList(true);
    debouncedOnChange(newValue);
  }, [debouncedOnChange]);
  
  const handleInputFocus = useCallback(() => {
    setIsFocused(true);
    if (filteredSuggestions.length > 0) {
      setShowSuggestionsList(true);
    }
  }, [filteredSuggestions.length]);
  
  const handleInputBlur = useCallback(() => {
    setIsFocused(false);
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      setShowSuggestionsList(false);
      setSelectedSuggestionIndex(-1);
    }, 150);
  }, []);
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!showSuggestionsList || filteredSuggestions.length === 0) {
      if (e.key === 'Enter') {
        onSearch?.(internalValue);
      }
      return;
    }
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestionIndex >= 0) {
          const selectedSuggestion = filteredSuggestions[selectedSuggestionIndex];
          setInternalValue(selectedSuggestion.text);
          setShowSuggestionsList(false);
          onSearch?.(selectedSuggestion.text);
        } else {
          onSearch?.(internalValue);
        }
        break;
      case 'Escape':
        setShowSuggestionsList(false);
        setSelectedSuggestionIndex(-1);
        inputRef.current?.blur();
        break;
    }
  }, [showSuggestionsList, filteredSuggestions, selectedSuggestionIndex, internalValue, onSearch]);
  
  const handleSuggestionClick = useCallback((suggestion: SearchSuggestion) => {
    setInternalValue(suggestion.text);
    setShowSuggestionsList(false);
    setSelectedSuggestionIndex(-1);
    onSearch?.(suggestion.text);
    inputRef.current?.focus();
  }, [onSearch]);
  
  const handleClear = useCallback(() => {
    setInternalValue('');
    setShowSuggestionsList(false);
    setSelectedSuggestionIndex(-1);
    onChange?.('');
    onClear?.();
    inputRef.current?.focus();
  }, [onChange, onClear]);
  
  const getSuggestionIcon = (type?: string) => {
    switch (type) {
      case 'recent':
        return <History className="w-4 h-4 text-gray-400" />;
      case 'popular':
        return <TrendingUp className="w-4 h-4 text-gray-400" />;
      default:
        return <SearchIcon className="w-4 h-4 text-gray-400" />;
    }
  };
  
  useEffect(() => {
    setInternalValue(value);
  }, [value]);
  
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);
  
  return (
    <div className={cn('relative', className)}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {loading ? (
            <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
          ) : (
            <SearchIcon className="w-5 h-5 text-gray-400" />
          )}
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={internalValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full pl-10 pr-10 rounded-md transition-colors',
            sizeClasses[size],
            variantClasses[variant],
            {
              'opacity-50 cursor-not-allowed': disabled,
              'ring-2 ring-blue-500 ring-opacity-50': isFocused && !disabled,
            }
          )}
        />
        
        {internalValue && (
          <button
            onClick={handleClear}
            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors"
            disabled={disabled}
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        )}
      </div>
      
      {/* Suggestions Dropdown */}
      {showSuggestionsList && filteredSuggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              className={cn(
                'w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-3 transition-colors',
                {
                  'bg-blue-50 text-blue-700': index === selectedSuggestionIndex,
                }
              )}
            >
              {getSuggestionIcon(suggestion.type)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{suggestion.text}</p>
                {suggestion.category && (
                  <p className="text-xs text-gray-500">{suggestion.category}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Advanced Search Component
interface AdvancedSearchProps {
  filters?: SearchFilter[];
  onFiltersChange?: (filters: Record<string, any>) => void;
  onSearch?: (state: SearchState) => void;
  sortOptions?: { value: string; label: string }[];
  className?: string;
  defaultExpanded?: boolean;
}

const AdvancedSearch: React.FC<AdvancedSearchProps> = ({
  filters = [],
  onFiltersChange,
  onSearch,
  sortOptions = [],
  className,
  defaultExpanded = false,
}) => {
  const [query, setQuery] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  
  const handleFilterChange = useCallback((filterId: string, value: any) => {
    const newFilters = { ...filterValues, [filterId]: value };
    setFilterValues(newFilters);
    onFiltersChange?.(newFilters);
  }, [filterValues, onFiltersChange]);
  
  const handleSearch = useCallback(() => {
    const searchState: SearchState = {
      query,
      filters: filterValues,
      sortBy: sortBy || undefined,
      sortOrder,
    };
    onSearch?.(searchState);
  }, [query, filterValues, sortBy, sortOrder, onSearch]);
  
  const handleClearFilters = useCallback(() => {
    setFilterValues({});
    setSortBy('');
    setSortOrder('asc');
    onFiltersChange?.({});
  }, [onFiltersChange]);
  
  const renderFilter = (filter: SearchFilter) => {
    const value = filterValues[filter.id];
    
    switch (filter.type) {
      case 'select':
        return (
          <select
            value={value || ''}
            onChange={(e) => handleFilterChange(filter.id, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <option value="">{filter.placeholder || `Select ${filter.label}`}</option>
            {filter.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      
      case 'multiselect':
        return (
          <div className="space-y-2">
            {filter.options?.map((option) => (
              <label key={option.value} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={(value || []).includes(option.value)}
                  onChange={(e) => {
                    const currentValues = value || [];
                    const newValues = e.target.checked
                      ? [...currentValues, option.value]
                      : currentValues.filter((v: string) => v !== option.value);
                    handleFilterChange(filter.id, newValues);
                  }}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        );
      
      case 'range':
        return (
          <div className="flex space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={value?.min || ''}
              onChange={(e) => handleFilterChange(filter.id, {
                ...value,
                min: e.target.value ? Number(e.target.value) : undefined,
              })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Max"
              value={value?.max || ''}
              onChange={(e) => handleFilterChange(filter.id, {
                ...value,
                max: e.target.value ? Number(e.target.value) : undefined,
              })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        );
      
      case 'date':
        return (
          <div className="flex space-x-2">
            <input
              type="date"
              value={value?.from || ''}
              onChange={(e) => handleFilterChange(filter.id, {
                ...value,
                from: e.target.value,
              })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <input
              type="date"
              value={value?.to || ''}
              onChange={(e) => handleFilterChange(filter.id, {
                ...value,
                to: e.target.value,
              })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        );
      
      case 'boolean':
        return (
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={value || false}
              onChange={(e) => handleFilterChange(filter.id, e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm">{filter.placeholder || filter.label}</span>
          </label>
        );
      
      default:
        return (
          <input
            type="text"
            value={value || ''}
            onChange={(e) => handleFilterChange(filter.id, e.target.value)}
            placeholder={filter.placeholder}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        );
    }
  };
  
  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg', className)}>
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex space-x-3">
          <div className="flex-1">
            <Search
              value={query}
              onChange={setQuery}
              onSearch={handleSearch}
              placeholder="Enter your search query..."
              size="lg"
            />
          </div>
          
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center space-x-2 transition-colors"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </div>
      </div>
      
      {/* Filters */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filters.map((filter) => (
              <div key={filter.id} className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {filter.label}
                </label>
                {renderFilter(filter)}
              </div>
            ))}
            
            {/* Sort Options */}
            {sortOptions.length > 0 && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Sort By
                </label>
                <div className="flex space-x-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="">Default</option>
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  
                  <button
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                  >
                    {sortOrder === 'asc' ? (
                      <SortAsc className="w-4 h-4" />
                    ) : (
                      <SortDesc className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
          
          {/* Filter Actions */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <button
              onClick={handleClearFilters}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Clear all filters
            </button>
            
            <div className="text-sm text-gray-500">
              {Object.keys(filterValues).filter(key => filterValues[key]).length} filters applied
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Search Results Component
interface SearchResultsProps {
  results: SearchResult[];
  loading?: boolean;
  error?: string;
  onResultClick?: (result: SearchResult) => void;
  className?: string;
  emptyMessage?: string;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  loading = false,
  error,
  onResultClick,
  className,
  emptyMessage = 'No results found',
}) => {
  if (loading) {
    return (
      <div className={cn('space-y-4', className)}>
        {[...Array(5)].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-3 bg-gray-200 rounded w-full mb-1" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
        ))}
      </div>
    );
  }
  
  if (error) {
    return (
      <div className={cn('text-center py-8', className)}>
        <div className="text-red-600 mb-2">Error loading results</div>
        <div className="text-sm text-gray-500">{error}</div>
      </div>
    );
  }
  
  if (results.length === 0) {
    return (
      <div className={cn('text-center py-8 text-gray-500', className)}>
        {emptyMessage}
      </div>
    );
  }
  
  return (
    <div className={cn('space-y-4', className)}>
      {results.map((result) => (
        <div
          key={result.id}
          onClick={() => onResultClick?.(result)}
          className={cn(
            'p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors',
            {
              'cursor-pointer hover:bg-gray-50': onResultClick,
            }
          )}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-gray-900 mb-1 truncate">
                {result.title}
              </h3>
              
              {result.description && (
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                  {result.description}
                </p>
              )}
              
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                {result.category && (
                  <span className="flex items-center space-x-1">
                    <Tag className="w-3 h-3" />
                    <span>{result.category}</span>
                  </span>
                )}
                
                {result.metadata?.author && (
                  <span className="flex items-center space-x-1">
                    <User className="w-3 h-3" />
                    <span>{result.metadata.author}</span>
                  </span>
                )}
                
                {result.metadata?.date && (
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{result.metadata.date}</span>
                  </span>
                )}
                
                {result.metadata?.location && (
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{result.metadata.location}</span>
                  </span>
                )}
              </div>
            </div>
            
            {result.relevance && (
              <div className="ml-4 text-xs text-gray-500">
                {Math.round(result.relevance * 100)}% match
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

// Quick Search Component
interface QuickSearchProps {
  categories?: { id: string; label: string; icon?: React.ReactNode }[];
  onCategorySelect?: (categoryId: string) => void;
  onSearch?: (query: string, category?: string) => void;
  className?: string;
}

const QuickSearch: React.FC<QuickSearchProps> = ({
  categories = [],
  onCategorySelect,
  onSearch,
  className,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [query, setQuery] = useState('');
  
  const handleCategorySelect = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategorySelect?.(categoryId);
  }, [onCategorySelect]);
  
  const handleSearch = useCallback((searchQuery: string) => {
    onSearch?.(searchQuery, selectedCategory || undefined);
  }, [onSearch, selectedCategory]);
  
  return (
    <div className={cn('space-y-4', className)}>
      {/* Categories */}
      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleCategorySelect('')}
            className={cn(
              'px-3 py-1 text-sm rounded-full border transition-colors',
              {
                'bg-blue-600 text-white border-blue-600': selectedCategory === '',
                'bg-white text-gray-700 border-gray-300 hover:border-gray-400': selectedCategory !== '',
              }
            )}
          >
            All
          </button>
          
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={cn(
                'px-3 py-1 text-sm rounded-full border transition-colors flex items-center space-x-1',
                {
                  'bg-blue-600 text-white border-blue-600': selectedCategory === category.id,
                  'bg-white text-gray-700 border-gray-300 hover:border-gray-400': selectedCategory !== category.id,
                }
              )}
            >
              {category.icon}
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* Search */}
      <Search
        value={query}
        onChange={setQuery}
        onSearch={handleSearch}
        placeholder={`Search${selectedCategory ? ` in ${categories.find(c => c.id === selectedCategory)?.label}` : ''}...`}
        size="lg"
      />
    </div>
  );
};

export {
  Search,
  AdvancedSearch,
  SearchResults,
  QuickSearch,
};
export type {
  SearchProps,
  AdvancedSearchProps,
  SearchResultsProps,
  QuickSearchProps,
  SearchSuggestion,
  SearchFilter,
  SearchResult,
  SearchState,
};