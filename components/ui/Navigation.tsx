import React, { forwardRef, createContext, useContext, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Home,
  User,
  Settings,
  Search,
  Bell,
  MessageSquare,
  BookOpen,
  GraduationCap,
  Users,
  Calendar,
  FileText,
  Award,
  BarChart3,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  Download,
  Share,
  Star,
  Heart,
  Bookmark,
  Flag,
  MoreHorizontal,
  MoreVertical,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUp,
  ChevronsDown,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  Map,
  Layers,
  Zap,
  Shield,
  Lock,
  Unlock,
  Key,
  UserCheck,
  UserX,
  UserPlus,
  UserMinus,
  Crown,
  Badge,
  Target,
  Compass,
  Navigation as NavigationIcon,
  MapPin,
  Globe,
  Wifi,
  WifiOff,
  Signal,
  Battery,
  BatteryLow,
  Power,
  PowerOff,
  Refresh,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Maximize,
  Minimize,
  Maximize2,
  Minimize2,
  Move,
  Copy,
  Scissors,
  Clipboard,
  ClipboardCheck,
  ClipboardCopy,
  ClipboardList,
  ClipboardX,
  Save,
  SaveAll,
  FolderOpen,
  Folder,
  FolderPlus,
  FolderMinus,
  FolderX,
  File,
  FilePlus,
  FileMinus,
  FileX,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  Archive,
  Package,
  Box,
  Inbox,
  Send,
  Mail,
  MailOpen,
  AtSign,
  Hash,
  Percent,
  DollarSign,
  Euro,
  Pound,
  Yen,
  Bitcoin,
  CreditCard,
  Banknote,
  Wallet,
  ShoppingCart,
  ShoppingBag,
  Gift,
  Tag,
  Tags,
  Bookmark as BookmarkIcon,
  Link,
  Link2,
  Unlink,
  Unlink2,
  Paperclip,
  Pin,
  PinOff,
  Anchor,
  Magnet,
  Zap as ZapIcon,
  Flame,
  Snowflake,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Umbrella,
  Wind,
  Thermometer,
  Droplets,
  Waves,
  Mountain,
  Tree,
  Flower,
  Leaf,
  Seedling,
  Sprout,
  Cherry,
  Apple,
  Grape,
  Banana,
  Carrot,
  Fish,
  Bird,
  Rabbit,
  Turtle,
  Bug,
  Butterfly,
  Worm,
  Footprints,
  Paw,
  Bone,
  Egg,
  Milk,
  Coffee,
  Wine,
  Beer,
  Martini,
  Pizza,
  Cake,
  Cookie,
  IceCream,
  Candy,
  Lollipop,
  Donut,
  Croissant,
  Sandwich,
  Salad,
  Soup,
  Utensils,
  UtensilsCrossed,
  ChefHat,
  Cooking,
  Microwave,
  Refrigerator,
  Blender,
  Scale,
  Timer,
  AlarmClock,
  Clock,
  Watch,
  Hourglass,
  Calendar as CalendarIcon,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  CalendarSearch,
  Repeat,
  Repeat1,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  Play,
  Pause,
  Square,
  StopCircle,
  PlayCircle,
  PauseCircle,
  Record,
  Mic,
  MicOff,
  Volume,
  Volume1,
  Volume2,
  VolumeX,
  Headphones,
  Speaker,
  Radio,
  Music,
  Music2,
  Music3,
  Music4,
  Disc,
  Disc2,
  Disc3,
  Album,
  Cassette,
  Vinyl,
  Guitar,
  Piano,
  Drum,
  Trumpet,
  Violin,
  Saxophone,
  Microphone,
  Megaphone,
  VolumeOff,
  SpeakerOff,
  HeadphonesOff,
  MusicOff,
  RadioOff,
} from 'lucide-react';

// Navigation Context
interface NavigationContextValue {
  activeItem?: string;
  setActiveItem: (item: string) => void;
  expandedItems: string[];
  toggleExpanded: (item: string) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'pills' | 'underline' | 'sidebar';
  orientation?: 'horizontal' | 'vertical';
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a Navigation component');
  }
  return context;
};

// Navigation Provider Component
interface NavigationProviderProps {
  children: React.ReactNode;
  defaultActiveItem?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'pills' | 'underline' | 'sidebar';
  orientation?: 'horizontal' | 'vertical';
  onActiveItemChange?: (item: string) => void;
}

export const NavigationProvider = ({
  children,
  defaultActiveItem,
  size = 'md',
  variant = 'default',
  orientation = 'horizontal',
  onActiveItemChange,
}: NavigationProviderProps) => {
  const [activeItem, setActiveItemState] = useState(defaultActiveItem || '');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const setActiveItem = (item: string) => {
    setActiveItemState(item);
    onActiveItemChange?.(item);
  };
  
  const toggleExpanded = (item: string) => {
    setExpandedItems(prev => 
      prev.includes(item) 
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };
  
  const contextValue: NavigationContextValue = {
    activeItem,
    setActiveItem,
    expandedItems,
    toggleExpanded,
    isMobileMenuOpen,
    setMobileMenuOpen,
    size,
    variant,
    orientation,
  };
  
  return (
    <NavigationContext.Provider value={contextValue}>
      {children}
    </NavigationContext.Provider>
  );
};

// Navigation Container Component
interface NavigationProps {
  children: React.ReactNode;
  className?: string;
  as?: 'nav' | 'div' | 'ul';
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>((
  { children, className, as = 'nav', ...props },
  ref
) => {
  const { size, variant, orientation } = useNavigation();
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'pills':
        return 'space-x-1';
      case 'underline':
        return 'border-b border-gray-200';
      case 'sidebar':
        return 'space-y-1';
      default:
        return orientation === 'horizontal' ? 'space-x-1' : 'space-y-1';
    }
  };
  
  const getOrientationStyles = () => {
    switch (orientation) {
      case 'vertical':
        return 'flex flex-col';
      case 'horizontal':
      default:
        return 'flex';
    }
  };
  
  const Component = as;
  
  return (
    <Component
      ref={ref as any}
      className={cn(
        getSizeStyles(),
        getVariantStyles(),
        getOrientationStyles(),
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
});

Navigation.displayName = 'Navigation';

// Navigation Item Component
interface NavigationItemProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
  active?: boolean;
  id?: string;
  className?: string;
  as?: 'a' | 'button' | 'div';
}

export const NavigationItem = forwardRef<HTMLElement, NavigationItemProps>((
  {
    children,
    href,
    onClick,
    icon,
    badge,
    disabled = false,
    active,
    id,
    className,
    as,
    ...props
  },
  ref
) => {
  const { activeItem, setActiveItem, size, variant, orientation } = useNavigation();
  
  const isActive = active !== undefined ? active : (id ? activeItem === id : false);
  
  const handleClick = () => {
    if (disabled) return;
    
    if (id) {
      setActiveItem(id);
    }
    
    onClick?.();
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-1 text-sm';
      case 'md':
        return 'px-3 py-2 text-base';
      case 'lg':
        return 'px-4 py-3 text-lg';
      default:
        return 'px-3 py-2 text-base';
    }
  };
  
  const getVariantStyles = () => {
    const baseStyles = 'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';
    
    switch (variant) {
      case 'pills':
        return cn(
          baseStyles,
          'rounded-full',
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        );
      case 'underline':
        return cn(
          baseStyles,
          'border-b-2 border-transparent',
          isActive
            ? 'border-blue-600 text-blue-600'
            : 'text-gray-700 hover:text-gray-900 hover:border-gray-300'
        );
      case 'sidebar':
        return cn(
          baseStyles,
          'rounded-md w-full justify-start',
          isActive
            ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
            : 'text-gray-700 hover:bg-gray-50'
        );
      default:
        return cn(
          baseStyles,
          'rounded-md',
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        );
    }
  };
  
  const getDisabledStyles = () => {
    if (disabled) {
      return 'opacity-50 cursor-not-allowed pointer-events-none';
    }
    return 'cursor-pointer';
  };
  
  // Determine component type
  let Component: any = as;
  if (!Component) {
    Component = href ? 'a' : 'button';
  }
  
  const componentProps = {
    ...(href && { href }),
    ...(Component === 'button' && { type: 'button' as const }),
  };
  
  return (
    <Component
      ref={ref}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center font-medium',
        getSizeStyles(),
        getVariantStyles(),
        getDisabledStyles(),
        className
      )}
      {...componentProps}
      {...props}
    >
      {icon && (
        <span className={cn(
          'flex-shrink-0',
          children && (orientation === 'horizontal' ? 'mr-2' : 'mr-3')
        )}>
          {icon}
        </span>
      )}
      
      {children && (
        <span className="flex-1 text-left">{children}</span>
      )}
      
      {badge && (
        <span className={cn(
          'ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-medium',
          isActive
            ? 'bg-blue-100 text-blue-800'
            : 'bg-gray-100 text-gray-800'
        )}>
          {badge}
        </span>
      )}
    </Component>
  );
});

NavigationItem.displayName = 'NavigationItem';

// Navigation Group Component
interface NavigationGroupProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  id?: string;
  className?: string;
}

export const NavigationGroup = forwardRef<HTMLDivElement, NavigationGroupProps>((
  {
    children,
    title,
    icon,
    collapsible = false,
    defaultExpanded = true,
    id,
    className,
    ...props
  },
  ref
) => {
  const { expandedItems, toggleExpanded, size, variant } = useNavigation();
  
  const groupId = id || title || 'group';
  const isExpanded = expandedItems.includes(groupId) ?? defaultExpanded;
  
  React.useEffect(() => {
    if (defaultExpanded && !expandedItems.includes(groupId)) {
      toggleExpanded(groupId);
    }
  }, [defaultExpanded, groupId, expandedItems, toggleExpanded]);
  
  const handleToggle = () => {
    if (collapsible) {
      toggleExpanded(groupId);
    }
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-xs';
      case 'md':
        return 'text-sm';
      case 'lg':
        return 'text-base';
      default:
        return 'text-sm';
    }
  };
  
  return (
    <div ref={ref} className={cn('w-full', className)} {...props}>
      {title && (
        <div
          className={cn(
            'flex items-center justify-between px-3 py-2 font-semibold text-gray-900 uppercase tracking-wider',
            getSizeStyles(),
            collapsible && 'cursor-pointer hover:bg-gray-50 rounded-md'
          )}
          onClick={handleToggle}
        >
          <div className="flex items-center">
            {icon && (
              <span className="mr-2 flex-shrink-0">{icon}</span>
            )}
            <span>{title}</span>
          </div>
          
          {collapsible && (
            <ChevronDown
              className={cn(
                'w-4 h-4 transition-transform duration-200',
                isExpanded ? 'transform rotate-180' : ''
              )}
            />
          )}
        </div>
      )}
      
      {(!collapsible || isExpanded) && (
        <div className={cn(
          variant === 'sidebar' ? 'space-y-1' : 'space-x-1 flex flex-wrap',
          title && 'mt-1'
        )}>
          {children}
        </div>
      )}
    </div>
  );
});

NavigationGroup.displayName = 'NavigationGroup';

// Breadcrumb Component
interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  current?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  className?: string;
  itemClassName?: string;
  separatorClassName?: string;
  onItemClick?: (item: BreadcrumbItem, index: number) => void;
}

export const Breadcrumb = forwardRef<HTMLNavElement, BreadcrumbProps>((
  {
    items,
    separator = <ChevronRight className="w-4 h-4" />,
    maxItems,
    className,
    itemClassName,
    separatorClassName,
    onItemClick,
    ...props
  },
  ref
) => {
  const [showAll, setShowAll] = useState(false);
  
  const shouldTruncate = maxItems && items.length > maxItems;
  const displayItems = shouldTruncate && !showAll
    ? [
        ...items.slice(0, 1),
        { label: '...', href: undefined, icon: MoreHorizontal },
        ...items.slice(-maxItems + 2)
      ]
    : items;
  
  const handleItemClick = (item: BreadcrumbItem, index: number) => {
    if (item.label === '...') {
      setShowAll(true);
      return;
    }
    
    onItemClick?.(item, index);
  };
  
  return (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn('flex items-center space-x-1', className)}
      {...props}
    >
      <ol className="flex items-center space-x-1">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isCurrent = item.current || isLast;
          
          return (
            <li key={index} className="flex items-center">
              {index > 0 && (
                <span className={cn(
                  'mx-2 text-gray-400',
                  separatorClassName
                )}>
                  {separator}
                </span>
              )}
              
              {item.href && !isCurrent ? (
                <a
                  href={item.href}
                  onClick={() => handleItemClick(item, index)}
                  className={cn(
                    'flex items-center text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors',
                    itemClassName
                  )}
                >
                  {item.icon && (
                    <span className="mr-1 flex-shrink-0">{item.icon}</span>
                  )}
                  {item.label}
                </a>
              ) : (
                <span
                  className={cn(
                    'flex items-center text-sm font-medium',
                    isCurrent ? 'text-gray-900' : 'text-gray-500',
                    item.label === '...' && 'cursor-pointer hover:text-gray-700',
                    itemClassName
                  )}
                  onClick={() => handleItemClick(item, index)}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {item.icon && (
                    <span className="mr-1 flex-shrink-0">{item.icon}</span>
                  )}
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = 'Breadcrumb';

// Pagination Component
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showPageNumbers?: boolean;
  maxPageNumbers?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'outline' | 'minimal';
  className?: string;
  disabled?: boolean;
}

export const Pagination = forwardRef<HTMLNavElement, PaginationProps>((
  {
    currentPage,
    totalPages,
    onPageChange,
    showFirstLast = true,
    showPrevNext = true,
    showPageNumbers = true,
    maxPageNumbers = 7,
    size = 'md',
    variant = 'default',
    className,
    disabled = false,
    ...props
  },
  ref
) => {
  const getVisiblePages = () => {
    if (totalPages <= maxPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    const half = Math.floor(maxPageNumbers / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxPageNumbers - 1);
    
    if (end - start + 1 < maxPageNumbers) {
      start = Math.max(1, end - maxPageNumbers + 1);
    }
    
    const pages = [];
    
    if (start > 1) {
      pages.push(1);
      if (start > 2) {
        pages.push('...');
      }
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    if (end < totalPages) {
      if (end < totalPages - 1) {
        pages.push('...');
      }
      pages.push(totalPages);
    }
    
    return pages;
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-1 text-sm';
      case 'md':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-4 py-3 text-base';
      default:
        return 'px-3 py-2 text-sm';
    }
  };
  
  const getVariantStyles = (isActive = false, isDisabled = false) => {
    const baseStyles = 'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';
    
    if (isDisabled) {
      return cn(baseStyles, 'opacity-50 cursor-not-allowed pointer-events-none');
    }
    
    switch (variant) {
      case 'outline':
        return cn(
          baseStyles,
          'border border-gray-300 rounded-md',
          isActive
            ? 'bg-blue-600 text-white border-blue-600'
            : 'text-gray-700 hover:bg-gray-50'
        );
      case 'minimal':
        return cn(
          baseStyles,
          isActive
            ? 'text-blue-600 font-semibold'
            : 'text-gray-700 hover:text-gray-900'
        );
      default:
        return cn(
          baseStyles,
          'rounded-md',
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        );
    }
  };
  
  const handlePageChange = (page: number | string) => {
    if (disabled || typeof page === 'string' || page === currentPage) return;
    
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };
  
  const visiblePages = getVisiblePages();
  
  return (
    <nav
      ref={ref}
      aria-label="Pagination"
      className={cn('flex items-center justify-center space-x-1', className)}
      {...props}
    >
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(1)}
          disabled={disabled || currentPage === 1}
          className={cn(
            'inline-flex items-center font-medium',
            getSizeStyles(),
            getVariantStyles(false, disabled || currentPage === 1)
          )}
          aria-label="First page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>
      )}
      
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={disabled || currentPage === 1}
          className={cn(
            'inline-flex items-center font-medium',
            getSizeStyles(),
            getVariantStyles(false, disabled || currentPage === 1)
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}
      
      {showPageNumbers && visiblePages.map((page, index) => (
        <button
          key={index}
          onClick={() => handlePageChange(page)}
          disabled={disabled || typeof page === 'string'}
          className={cn(
            'inline-flex items-center justify-center font-medium min-w-[2.5rem]',
            getSizeStyles(),
            getVariantStyles(
              page === currentPage,
              disabled || typeof page === 'string'
            )
          )}
          aria-label={typeof page === 'string' ? 'More pages' : `Page ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      
      {showPrevNext && (
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={disabled || currentPage === totalPages}
          className={cn(
            'inline-flex items-center font-medium',
            getSizeStyles(),
            getVariantStyles(false, disabled || currentPage === totalPages)
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}
      
      {showFirstLast && (
        <button
          onClick={() => handlePageChange(totalPages)}
          disabled={disabled || currentPage === totalPages}
          className={cn(
            'inline-flex items-center font-medium',
            getSizeStyles(),
            getVariantStyles(false, disabled || currentPage === totalPages)
          )}
          aria-label="Last page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      )}
    </nav>
  );
});

Pagination.displayName = 'Pagination';

// Mobile Menu Component
interface MobileMenuProps {
  children: React.ReactNode;
  trigger?: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  panelClassName?: string;
  position?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export const MobileMenu = forwardRef<HTMLDivElement, MobileMenuProps>((
  {
    children,
    trigger,
    className,
    overlayClassName,
    panelClassName,
    position = 'left',
    size = 'md',
    ...props
  },
  ref
) => {
  const { isMobileMenuOpen, setMobileMenuOpen } = useNavigation();
  
  const getSizeStyles = () => {
    if (position === 'top' || position === 'bottom') {
      switch (size) {
        case 'sm':
          return 'h-1/3';
        case 'md':
          return 'h-1/2';
        case 'lg':
          return 'h-2/3';
        case 'full':
          return 'h-full';
        default:
          return 'h-1/2';
      }
    } else {
      switch (size) {
        case 'sm':
          return 'w-64';
        case 'md':
          return 'w-80';
        case 'lg':
          return 'w-96';
        case 'full':
          return 'w-full';
        default:
          return 'w-80';
      }
    }
  };
  
  const getPositionStyles = () => {
    switch (position) {
      case 'right':
        return 'right-0 top-0 h-full';
      case 'top':
        return 'top-0 left-0 w-full';
      case 'bottom':
        return 'bottom-0 left-0 w-full';
      case 'left':
      default:
        return 'left-0 top-0 h-full';
    }
  };
  
  const getTransformStyles = () => {
    switch (position) {
      case 'right':
        return isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full';
      case 'top':
        return isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full';
      case 'bottom':
        return isMobileMenuOpen ? 'translate-y-0' : 'translate-y-full';
      case 'left':
      default:
        return isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full';
    }
  };
  
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, setMobileMenuOpen]);
  
  return (
    <div ref={ref} className={cn('relative', className)} {...props}>
      {trigger && (
        <button
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : trigger}
        </button>
      )}
      
      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className={cn(
            'fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300',
            overlayClassName
          )}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      {/* Panel */}
      <div
        className={cn(
          'fixed bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out',
          getSizeStyles(),
          getPositionStyles(),
          getTransformStyles(),
          panelClassName
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>
      </div>
    </div>
  );
});

MobileMenu.displayName = 'MobileMenu';

// Tab Navigation Component
interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
  content?: React.ReactNode;
}

interface TabNavigationProps {
  items: TabItem[];
  defaultActiveTab?: string;
  onTabChange?: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline' | 'enclosed';
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  tabListClassName?: string;
  tabPanelClassName?: string;
  showContent?: boolean;
}

export const TabNavigation = forwardRef<HTMLDivElement, TabNavigationProps>((
  {
    items,
    defaultActiveTab,
    onTabChange,
    variant = 'default',
    size = 'md',
    orientation = 'horizontal',
    className,
    tabListClassName,
    tabPanelClassName,
    showContent = true,
    ...props
  },
  ref
) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || items[0]?.id || '');
  
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'md':
        return 'px-4 py-2 text-base';
      case 'lg':
        return 'px-6 py-3 text-lg';
      default:
        return 'px-4 py-2 text-base';
    }
  };
  
  const getVariantStyles = (isActive: boolean) => {
    const baseStyles = 'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';
    
    switch (variant) {
      case 'pills':
        return cn(
          baseStyles,
          'rounded-full',
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        );
      case 'underline':
        return cn(
          baseStyles,
          'border-b-2 border-transparent',
          isActive
            ? 'border-blue-600 text-blue-600'
            : 'text-gray-700 hover:text-gray-900 hover:border-gray-300'
        );
      case 'enclosed':
        return cn(
          baseStyles,
          'border border-gray-300 -mb-px',
          isActive
            ? 'bg-white text-blue-600 border-blue-600 border-b-white'
            : 'text-gray-700 hover:text-gray-900 bg-gray-50'
        );
      default:
        return cn(
          baseStyles,
          'rounded-md',
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        );
    }
  };
  
  const getOrientationStyles = () => {
    switch (orientation) {
      case 'vertical':
        return 'flex-col space-y-1';
      case 'horizontal':
      default:
        return 'flex-row space-x-1';
    }
  };
  
  const activeTabContent = items.find(item => item.id === activeTab)?.content;
  
  return (
    <div
      ref={ref}
      className={cn(
        'w-full',
        orientation === 'vertical' && 'flex space-x-6',
        className
      )}
      {...props}
    >
      {/* Tab List */}
      <div
        role="tablist"
        className={cn(
          'flex',
          getOrientationStyles(),
          variant === 'underline' && orientation === 'horizontal' && 'border-b border-gray-200',
          variant === 'enclosed' && orientation === 'horizontal' && 'border-b border-gray-300',
          orientation === 'vertical' && 'flex-shrink-0',
          tabListClassName
        )}
      >
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={activeTab === item.id}
            aria-controls={`panel-${item.id}`}
            id={`tab-${item.id}`}
            onClick={() => !item.disabled && handleTabChange(item.id)}
            disabled={item.disabled}
            className={cn(
              'inline-flex items-center font-medium whitespace-nowrap',
              getSizeStyles(),
              getVariantStyles(activeTab === item.id),
              item.disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
            )}
          >
            {item.icon && (
              <span className={cn(
                'flex-shrink-0',
                item.label && 'mr-2'
              )}>
                {item.icon}
              </span>
            )}
            
            {item.label}
            
            {item.badge && (
              <span className={cn(
                'ml-2 inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs font-medium',
                activeTab === item.id
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800'
              )}>
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      
      {/* Tab Panels */}
      {showContent && activeTabContent && (
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          className={cn(
            'flex-1',
            orientation === 'horizontal' && 'mt-4',
            tabPanelClassName
          )}
        >
          {activeTabContent}
        </div>
      )}
    </div>
  );
});

TabNavigation.displayName = 'TabNavigation';

export type {
  NavigationProps,
  NavigationItemProps,
  NavigationGroupProps,
  BreadcrumbProps,
  BreadcrumbItem,
  PaginationProps,
  MobileMenuProps,
  TabNavigationProps,
  TabItem,
};

export {
  NavigationProvider,
  useNavigation,
};