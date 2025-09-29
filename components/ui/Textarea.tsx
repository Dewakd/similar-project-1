import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  AlertCircle,
  Check,
  Info,
  X,
  Maximize2,
  Minimize2,
  Copy,
  Paste,
  RotateCcw,
  Save,
  FileText,
  Edit3,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Code,
  Link,
  Image,
  Smile,
  AtSign,
  Hash,
  Calendar,
  Clock,
  MapPin,
  Star,
  Heart,
  ThumbsUp,
  MessageCircle,
  Send,
  Paperclip,
  Mic,
  Camera,
  Video,
  Music,
  FileImage,
  FileVideo,
  FileAudio,
  File,
  Folder,
  Download,
  Upload,
  Share,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Settings,
  HelpCircle,
  Zap,
  Target,
  Award,
  Flag,
  Bookmark,
  Tag,
  Filter,
  Search,
  SortAsc,
  SortDesc,
  Grid,
  BarChart,
  PieChart,
  TrendingUp,
  Activity,
  Users,
  User,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Globe,
  Home,
  Building,
  Briefcase,
  GraduationCap,
  BookOpen,
  Book,
  Library,
  School,
  Pen,
  PenTool,
  Pencil,
  Eraser,
  Highlighter,
  Scissors,
  Clipboard,
  ClipboardList,
  ClipboardCheck,
  ClipboardCopy,
  ClipboardPaste,
} from 'lucide-react';

// Base Textarea Component
interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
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
  autoResize?: boolean;
  minRows?: number;
  maxRows?: number;
  showCharacterCount?: boolean;
  maxLength?: number;
  clearable?: boolean;
  onClear?: () => void;
  helperText?: string;
  containerClassName?: string;
  labelClassName?: string;
  textareaClassName?: string;
  errorClassName?: string;
  helperClassName?: string;
  resizable?: boolean;
  showWordCount?: boolean;
  showLineCount?: boolean;
  placeholder?: string;
  spellCheck?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  wrap?: 'soft' | 'hard' | 'off';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>((
  {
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
    autoResize = false,
    minRows = 3,
    maxRows = 10,
    showCharacterCount = false,
    maxLength,
    clearable = false,
    onClear,
    helperText,
    containerClassName,
    labelClassName,
    textareaClassName,
    errorClassName,
    helperClassName,
    resizable = true,
    showWordCount = false,
    showLineCount = false,
    value,
    onChange,
    className,
    rows = 4,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [currentRows, setCurrentRows] = useState(rows);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const textareaValue = value !== undefined ? value : internalValue;
  
  // Merge refs
  const mergedRef = (node: HTMLTextAreaElement) => {
    textareaRef.current = node;
    if (typeof ref === 'function') {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
  
  // Auto-resize functionality
  useEffect(() => {
    if (autoResize && textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;
      const lineHeight = parseInt(getComputedStyle(textarea).lineHeight);
      const newRows = Math.max(
        minRows,
        Math.min(maxRows, Math.ceil(scrollHeight / lineHeight))
      );
      setCurrentRows(newRows);
      textarea.style.height = `${newRows * lineHeight}px`;
    }
  }, [textareaValue, autoResize, minRows, maxRows]);
  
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
  
  const characterCount = String(textareaValue).length;
  const wordCount = String(textareaValue).trim().split(/\s+/).filter(word => word.length > 0).length;
  const lineCount = String(textareaValue).split('\n').length;
  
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
        <textarea
          ref={mergedRef}
          value={textareaValue}
          onChange={handleChange}
          disabled={isDisabled}
          readOnly={isReadOnly}
          required={isRequired}
          maxLength={maxLength}
          rows={autoResize ? currentRows : rows}
          className={cn(
            'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
            getSizeStyles(),
            getVariantStyles(),
            getStateStyles(),
            isDisabled && 'opacity-50 cursor-not-allowed bg-gray-50',
            isReadOnly && 'bg-gray-50',
            !resizable && 'resize-none',
            resizable && 'resize-y',
            clearable && 'pr-10',
            textareaClassName,
            className
          )}
          {...props}
        />
        
        {clearable && textareaValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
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
      
      {(showCharacterCount || showWordCount || showLineCount) && (
        <div className="mt-1 flex justify-between items-center text-xs text-gray-500">
          <div className="flex space-x-4">
            {showWordCount && (
              <span>{wordCount} word{wordCount !== 1 ? 's' : ''}</span>
            )}
            {showLineCount && (
              <span>{lineCount} line{lineCount !== 1 ? 's' : ''}</span>
            )}
          </div>
          
          {showCharacterCount && (
            <span className={cn(
              maxLength && characterCount > maxLength * 0.9 ? 'text-red-500' : 'text-gray-500'
            )}>
              {characterCount}{maxLength && `/${maxLength}`}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

// Rich Text Textarea Component
interface RichTextareaProps extends Omit<TextareaProps, 'onChange'> {
  onChange?: (value: string) => void;
  showToolbar?: boolean;
  toolbarActions?: string[];
  mentions?: { id: string; label: string; avatar?: string }[];
  hashtags?: string[];
  emojis?: { emoji: string; label: string }[];
  onMentionSelect?: (mention: { id: string; label: string }) => void;
  onHashtagSelect?: (hashtag: string) => void;
  onEmojiSelect?: (emoji: string) => void;
  enableMarkdown?: boolean;
  previewMode?: boolean;
  onPreviewToggle?: () => void;
}

export const RichTextarea = forwardRef<HTMLTextAreaElement, RichTextareaProps>((
  {
    onChange,
    showToolbar = true,
    toolbarActions = ['bold', 'italic', 'underline', 'list', 'link', 'emoji'],
    mentions = [],
    hashtags = [],
    emojis = [],
    onMentionSelect,
    onHashtagSelect,
    onEmojiSelect,
    enableMarkdown = false,
    previewMode = false,
    onPreviewToggle,
    value,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [showMentions, setShowMentions] = useState(false);
  const [showHashtags, setShowHashtags] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const textareaValue = value !== undefined ? value : internalValue;
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const position = e.target.selectionStart;
    
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    setCursorPosition(position);
    
    // Check for mentions (@)
    const beforeCursor = newValue.slice(0, position);
    const mentionMatch = beforeCursor.match(/@(\w*)$/);
    if (mentionMatch && mentions.length > 0) {
      setShowMentions(true);
      setShowHashtags(false);
      setShowEmojis(false);
    }
    // Check for hashtags (#)
    else if (beforeCursor.match(/#(\w*)$/) && hashtags.length > 0) {
      setShowHashtags(true);
      setShowMentions(false);
      setShowEmojis(false);
    }
    // Check for emojis (:)
    else if (beforeCursor.match(/:(\w*)$/) && emojis.length > 0) {
      setShowEmojis(true);
      setShowMentions(false);
      setShowHashtags(false);
    } else {
      setShowMentions(false);
      setShowHashtags(false);
      setShowEmojis(false);
    }
  };
  
  const insertText = (text: string) => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const currentValue = String(textareaValue);
      const newValue = currentValue.slice(0, start) + text + currentValue.slice(end);
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
      
      // Set cursor position after inserted text
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + text.length, start + text.length);
      }, 0);
    }
  };
  
  const wrapText = (prefix: string, suffix: string = prefix) => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const currentValue = String(textareaValue);
      const selectedText = currentValue.slice(start, end);
      const newText = prefix + selectedText + suffix;
      const newValue = currentValue.slice(0, start) + newText + currentValue.slice(end);
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
      
      // Set cursor position
      setTimeout(() => {
        textarea.focus();
        if (selectedText) {
          textarea.setSelectionRange(start, start + newText.length);
        } else {
          textarea.setSelectionRange(start + prefix.length, start + prefix.length);
        }
      }, 0);
    }
  };
  
  const handleMentionSelect = (mention: { id: string; label: string }) => {
    const currentValue = String(textareaValue);
    const beforeCursor = currentValue.slice(0, cursorPosition);
    const afterCursor = currentValue.slice(cursorPosition);
    const mentionStart = beforeCursor.lastIndexOf('@');
    const newValue = beforeCursor.slice(0, mentionStart) + `@${mention.label} ` + afterCursor;
    
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    onMentionSelect?.(mention);
    setShowMentions(false);
  };
  
  const handleHashtagSelect = (hashtag: string) => {
    const currentValue = String(textareaValue);
    const beforeCursor = currentValue.slice(0, cursorPosition);
    const afterCursor = currentValue.slice(cursorPosition);
    const hashtagStart = beforeCursor.lastIndexOf('#');
    const newValue = beforeCursor.slice(0, hashtagStart) + `#${hashtag} ` + afterCursor;
    
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    onHashtagSelect?.(hashtag);
    setShowHashtags(false);
  };
  
  const handleEmojiSelect = (emoji: string) => {
    const currentValue = String(textareaValue);
    const beforeCursor = currentValue.slice(0, cursorPosition);
    const afterCursor = currentValue.slice(cursorPosition);
    const emojiStart = beforeCursor.lastIndexOf(':');
    const newValue = beforeCursor.slice(0, emojiStart) + emoji + ' ' + afterCursor;
    
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
    onEmojiSelect?.(emoji);
    setShowEmojis(false);
  };
  
  const toolbarButtons = {
    bold: { icon: Bold, action: () => wrapText('**'), label: 'Bold' },
    italic: { icon: Italic, action: () => wrapText('*'), label: 'Italic' },
    underline: { icon: Underline, action: () => wrapText('<u>', '</u>'), label: 'Underline' },
    list: { icon: List, action: () => insertText('\n- '), label: 'Bullet List' },
    orderedList: { icon: ListOrdered, action: () => insertText('\n1. '), label: 'Numbered List' },
    quote: { icon: Quote, action: () => insertText('\n> '), label: 'Quote' },
    code: { icon: Code, action: () => wrapText('`'), label: 'Code' },
    link: { icon: Link, action: () => wrapText('[', '](url)'), label: 'Link' },
    emoji: { icon: Smile, action: () => setShowEmojis(!showEmojis), label: 'Emoji' },
  };
  
  return (
    <div className="relative">
      {showToolbar && (
        <div className="border border-gray-200 rounded-t-md bg-gray-50 px-3 py-2 flex items-center space-x-2">
          {toolbarActions.map((action) => {
            const button = toolbarButtons[action as keyof typeof toolbarButtons];
            if (!button) return null;
            
            const Icon = button.icon;
            return (
              <button
                key={action}
                type="button"
                onClick={button.action}
                className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded transition-colors"
                title={button.label}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
          
          {enableMarkdown && onPreviewToggle && (
            <div className="ml-auto flex items-center space-x-2">
              <button
                type="button"
                onClick={onPreviewToggle}
                className={cn(
                  'px-3 py-1 text-xs rounded transition-colors',
                  previewMode
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                )}
              >
                {previewMode ? 'Edit' : 'Preview'}
              </button>
            </div>
          )}
        </div>
      )}
      
      <Textarea
        ref={(node) => {
          textareaRef.current = node;
          if (typeof ref === 'function') {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        value={textareaValue}
        onChange={handleChange}
        className={cn(
          showToolbar && 'rounded-t-none border-t-0'
        )}
        {...props}
      />
      
      {/* Mentions Dropdown */}
      {showMentions && mentions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-40 overflow-y-auto">
          {mentions.map((mention) => (
            <button
              key={mention.id}
              onClick={() => handleMentionSelect(mention)}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors flex items-center space-x-2"
            >
              {mention.avatar && (
                <img
                  src={mention.avatar}
                  alt={mention.label}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span>@{mention.label}</span>
            </button>
          ))}
        </div>
      )}
      
      {/* Hashtags Dropdown */}
      {showHashtags && hashtags.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-40 overflow-y-auto">
          {hashtags.map((hashtag) => (
            <button
              key={hashtag}
              onClick={() => handleHashtagSelect(hashtag)}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 transition-colors"
            >
              #{hashtag}
            </button>
          ))}
        </div>
      )}
      
      {/* Emojis Dropdown */}
      {showEmojis && emojis.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-40 overflow-y-auto">
          <div className="grid grid-cols-8 gap-1 p-2">
            {emojis.map((emoji) => (
              <button
                key={emoji.emoji}
                onClick={() => handleEmojiSelect(emoji.emoji)}
                className="p-2 text-lg hover:bg-gray-50 rounded transition-colors"
                title={emoji.label}
              >
                {emoji.emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});

RichTextarea.displayName = 'RichTextarea';

// Code Textarea Component
interface CodeTextareaProps extends Omit<TextareaProps, 'onChange'> {
  language?: string;
  theme?: 'light' | 'dark';
  showLineNumbers?: boolean;
  highlightCurrentLine?: boolean;
  tabSize?: number;
  insertSpaces?: boolean;
  onChange?: (value: string) => void;
  onLanguageChange?: (language: string) => void;
  languages?: string[];
  readOnly?: boolean;
}

export const CodeTextarea = forwardRef<HTMLTextAreaElement, CodeTextareaProps>((
  {
    language = 'javascript',
    theme = 'light',
    showLineNumbers = true,
    highlightCurrentLine = true,
    tabSize = 2,
    insertSpaces = true,
    onChange,
    onLanguageChange,
    languages = ['javascript', 'typescript', 'python', 'java', 'html', 'css', 'json'],
    value,
    onKeyDown,
    ...props
  },
  ref
) => {
  const [internalValue, setInternalValue] = useState(value || '');
  const [currentLine, setCurrentLine] = useState(1);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const codeValue = value !== undefined ? value : internalValue;
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e.target.value);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const spaces = ' '.repeat(tabSize);
      const newValue = codeValue.slice(0, start) + (insertSpaces ? spaces : '\t') + codeValue.slice(end);
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
      
      setTimeout(() => {
        textarea.setSelectionRange(start + (insertSpaces ? tabSize : 1), start + (insertSpaces ? tabSize : 1));
      }, 0);
    }
    
    onKeyDown?.(e);
  };
  
  const handleSelectionChange = () => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      const position = textarea.selectionStart;
      const lines = codeValue.slice(0, position).split('\n');
      setCurrentLine(lines.length);
    }
  };
  
  const lineCount = codeValue.split('\n').length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);
  
  return (
    <div className={cn(
      'relative border rounded-md overflow-hidden',
      theme === 'dark' ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-300'
    )}>
      {/* Header */}
      <div className={cn(
        'flex items-center justify-between px-3 py-2 border-b',
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
      )}>
        <div className="flex items-center space-x-2">
          <Code className="w-4 h-4 text-gray-500" />
          <select
            value={language}
            onChange={(e) => onLanguageChange?.(e.target.value)}
            className={cn(
              'text-sm border-0 bg-transparent focus:ring-0',
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            )}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang.charAt(0).toUpperCase() + lang.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <span>Line {currentLine}</span>
          <span>•</span>
          <span>{lineCount} lines</span>
        </div>
      </div>
      
      {/* Code Editor */}
      <div className="flex">
        {showLineNumbers && (
          <div className={cn(
            'flex-shrink-0 px-2 py-3 text-xs text-right border-r select-none',
            theme === 'dark'
              ? 'bg-gray-800 border-gray-700 text-gray-500'
              : 'bg-gray-50 border-gray-200 text-gray-400'
          )}>
            {lineNumbers.map((num) => (
              <div
                key={num}
                className={cn(
                  'leading-6',
                  highlightCurrentLine && num === currentLine && (
                    theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                  )
                )}
              >
                {num}
              </div>
            ))}
          </div>
        )}
        
        <div className="flex-1 relative">
          <Textarea
            ref={(node) => {
              textareaRef.current = node;
              if (typeof ref === 'function') {
                ref(node);
              } else if (ref) {
                ref.current = node;
              }
            }}
            value={codeValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onSelect={handleSelectionChange}
            onClick={handleSelectionChange}
            className={cn(
              'border-0 rounded-none resize-none focus:ring-0 font-mono text-sm leading-6',
              theme === 'dark'
                ? 'bg-gray-900 text-gray-100 placeholder-gray-500'
                : 'bg-white text-gray-900 placeholder-gray-400'
            )}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            {...props}
          />
        </div>
      </div>
    </div>
  );
});

CodeTextarea.displayName = 'CodeTextarea';

export type {
  TextareaProps,
  RichTextareaProps,
  CodeTextareaProps,
};