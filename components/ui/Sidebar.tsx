import React, { useState, useEffect, createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Home,
  BookOpen,
  Users,
  Calendar,
  MessageSquare,
  Settings,
  User,
  Bell,
  Search,
  Plus,
  MoreHorizontal,
  LogOut,
  HelpCircle,
  Star,
  Award,
  Target,
  BarChart3,
  FileText,
  Video,
  Image,
  Download,
  Upload,
  Archive,
  Trash2,
  Edit,
  Eye,
  Lock,
  Unlock,
  Shield,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  Wifi,
  WifiOff,
  Battery,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Zap,
  Activity,
  TrendingUp,
  PieChart,
  BarChart,
  LineChart,
} from 'lucide-react';

// Sidebar Context
interface SidebarContextType {
  isCollapsed: boolean;
  isMobile: boolean;
  isOpen: boolean;
  toggleCollapsed: () => void;
  toggleMobile: () => void;
  closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

// Sidebar Provider Component
interface SidebarProviderProps {
  children: React.ReactNode;
  defaultCollapsed?: boolean;
}

export const SidebarProvider: React.FC<SidebarProviderProps> = ({
  children,
  defaultCollapsed = false,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  const toggleCollapsed = () => {
    if (!isMobile) {
      setIsCollapsed(prev => !prev);
    }
  };
  
  const toggleMobile = () => {
    if (isMobile) {
      setIsOpen(prev => !prev);
    }
  };
  
  const closeMobile = () => {
    if (isMobile) {
      setIsOpen(false);
    }
  };
  
  return (
    <SidebarContext.Provider value={{
      isCollapsed,
      isMobile,
      isOpen,
      toggleCollapsed,
      toggleMobile,
      closeMobile,
    }}>
      {children}
    </SidebarContext.Provider>
  );
};

// Base Sidebar Component
interface SidebarProps {
  children: React.ReactNode;
  className?: string;
  width?: 'sm' | 'md' | 'lg';
  position?: 'left' | 'right';
  variant?: 'default' | 'floating' | 'bordered';
  collapsible?: boolean;
  overlay?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  children,
  className,
  width = 'md',
  position = 'left',
  variant = 'default',
  collapsible = true,
  overlay = true,
}) => {
  const { isCollapsed, isMobile, isOpen, closeMobile } = useSidebar();
  
  const getWidthStyles = () => {
    if (isMobile) {
      return 'w-64';
    }
    
    if (isCollapsed && collapsible) {
      return 'w-16';
    }
    
    switch (width) {
      case 'sm':
        return 'w-56';
      case 'lg':
        return 'w-72';
      default:
        return 'w-64';
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'floating':
        return 'bg-white rounded-lg shadow-lg m-4 border border-gray-200';
      case 'bordered':
        return 'bg-white border-r border-gray-200';
      default:
        return 'bg-white border-r border-gray-200';
    }
  };
  
  const getPositionStyles = () => {
    if (isMobile) {
      return cn(
        'fixed inset-y-0 z-50 transform transition-transform duration-300 ease-in-out',
        position === 'left' ? 'left-0' : 'right-0',
        isOpen ? 'translate-x-0' : (position === 'left' ? '-translate-x-full' : 'translate-x-full')
      );
    }
    
    return cn(
      'relative transition-all duration-300 ease-in-out',
      position === 'left' ? 'order-first' : 'order-last'
    );
  };
  
  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && isOpen && overlay && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50"
          onClick={closeMobile}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        'flex flex-col h-full',
        getWidthStyles(),
        getVariantStyles(),
        getPositionStyles(),
        className
      )}>
        {children}
      </aside>
    </>
  );
};

// Sidebar Header Component
interface SidebarHeaderProps {
  children: React.ReactNode;
  className?: string;
  showToggle?: boolean;
  logo?: React.ReactNode;
  title?: string;
}

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  children,
  className,
  showToggle = true,
  logo,
  title,
}) => {
  const { isCollapsed, isMobile, toggleCollapsed, toggleMobile } = useSidebar();
  
  return (
    <div className={cn(
      'flex items-center justify-between p-4 border-b border-gray-200',
      className
    )}>
      <div className="flex items-center space-x-3 min-w-0 flex-1">
        {logo && (
          <div className="flex-shrink-0">
            {logo}
          </div>
        )}
        
        {title && !isCollapsed && (
          <h1 className="text-lg font-semibold text-gray-900 truncate">
            {title}
          </h1>
        )}
        
        {!logo && !title && (
          <div className={cn(
            'flex-1',
            isCollapsed && 'hidden'
          )}>
            {children}
          </div>
        )}
      </div>
      
      {showToggle && (
        <button
          onClick={isMobile ? toggleMobile : toggleCollapsed}
          className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
        >
          {isMobile ? (
            <X className="w-5 h-5" />
          ) : isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      )}
    </div>
  );
};

// Sidebar Content Component
interface SidebarContentProps {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
}

export const SidebarContent: React.FC<SidebarContentProps> = ({
  children,
  className,
  scrollable = true,
}) => {
  return (
    <div className={cn(
      'flex-1 p-4',
      scrollable && 'overflow-y-auto',
      className
    )}>
      {children}
    </div>
  );
};

// Sidebar Footer Component
interface SidebarFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const SidebarFooter: React.FC<SidebarFooterProps> = ({
  children,
  className,
}) => {
  return (
    <div className={cn(
      'p-4 border-t border-gray-200',
      className
    )}>
      {children}
    </div>
  );
};

// Navigation Menu Component
interface NavMenuProps {
  children: React.ReactNode;
  className?: string;
}

export const NavMenu: React.FC<NavMenuProps> = ({
  children,
  className,
}) => {
  return (
    <nav className={cn('space-y-1', className)}>
      {children}
    </nav>
  );
};

// Navigation Item Component
interface NavItemProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  href?: string;
  active?: boolean;
  disabled?: boolean;
  badge?: string | number;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'ghost' | 'subtle';
}

export const NavItem: React.FC<NavItemProps> = ({
  icon,
  children,
  href,
  active = false,
  disabled = false,
  badge,
  onClick,
  className,
  variant = 'default',
}) => {
  const { isCollapsed, closeMobile } = useSidebar();
  
  const handleClick = () => {
    if (!disabled) {
      onClick?.();
      closeMobile();
    }
  };
  
  const getVariantStyles = () => {
    if (disabled) {
      return 'text-gray-400 cursor-not-allowed';
    }
    
    if (active) {
      switch (variant) {
        case 'ghost':
          return 'text-blue-600 bg-blue-50';
        case 'subtle':
          return 'text-gray-900 bg-gray-100';
        default:
          return 'text-white bg-blue-600';
      }
    }
    
    switch (variant) {
      case 'ghost':
        return 'text-gray-600 hover:text-blue-600 hover:bg-blue-50';
      case 'subtle':
        return 'text-gray-600 hover:text-gray-900 hover:bg-gray-100';
      default:
        return 'text-gray-600 hover:text-gray-900 hover:bg-gray-100';
    }
  };
  
  const Component = href ? 'a' : 'button';
  const props = href ? { href } : { type: 'button' as const };
  
  return (
    <Component
      {...props}
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        'w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors group',
        getVariantStyles(),
        className
      )}
    >
      {icon && (
        <div className={cn(
          'flex-shrink-0 w-5 h-5',
          !isCollapsed && 'mr-3'
        )}>
          {icon}
        </div>
      )}
      
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left truncate">
            {children}
          </span>
          
          {badge && (
            <span className={cn(
              'ml-2 px-2 py-0.5 text-xs font-medium rounded-full',
              active
                ? 'bg-white bg-opacity-20 text-white'
                : 'bg-gray-200 text-gray-700'
            )}>
              {badge}
            </span>
          )}
        </>
      )}
    </Component>
  );
};

// Navigation Group Component
interface NavGroupProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

export const NavGroup: React.FC<NavGroupProps> = ({
  title,
  children,
  className,
  collapsible = false,
  defaultCollapsed = false,
}) => {
  const { isCollapsed: sidebarCollapsed } = useSidebar();
  const [isGroupCollapsed, setIsGroupCollapsed] = useState(defaultCollapsed);
  
  const toggleGroup = () => {
    if (collapsible) {
      setIsGroupCollapsed(prev => !prev);
    }
  };
  
  if (sidebarCollapsed) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }
  
  return (
    <div className={cn('space-y-1', className)}>
      <button
        onClick={toggleGroup}
        className={cn(
          'w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider',
          collapsible && 'hover:text-gray-700 transition-colors'
        )}
        disabled={!collapsible}
      >
        <span>{title}</span>
        
        {collapsible && (
          <div className="w-4 h-4">
            {isGroupCollapsed ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </div>
        )}
      </button>
      
      {(!collapsible || !isGroupCollapsed) && (
        <div className="space-y-1">
          {children}
        </div>
      )}
    </div>
  );
};

// Mobile Menu Button Component
interface MobileMenuButtonProps {
  className?: string;
  variant?: 'default' | 'ghost';
}

export const MobileMenuButton: React.FC<MobileMenuButtonProps> = ({
  className,
  variant = 'default',
}) => {
  const { isMobile, toggleMobile } = useSidebar();
  
  if (!isMobile) return null;
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'ghost':
        return 'text-gray-600 hover:text-gray-900 hover:bg-gray-100';
      default:
        return 'text-gray-600 hover:text-gray-900 hover:bg-gray-100';
    }
  };
  
  return (
    <button
      onClick={toggleMobile}
      className={cn(
        'p-2 rounded-md transition-colors',
        getVariantStyles(),
        className
      )}
    >
      <Menu className="w-6 h-6" />
    </button>
  );
};

// User Profile Component
interface UserProfileProps {
  user: {
    name: string;
    email?: string;
    avatar?: string;
    role?: string;
  };
  actions?: Array<{
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'danger';
  }>;
  className?: string;
  showDropdown?: boolean;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  user,
  actions = [],
  className,
  showDropdown = true,
}) => {
  const { isCollapsed } = useSidebar();
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleDropdown = () => {
    if (showDropdown && !isCollapsed) {
      setIsOpen(prev => !prev);
    }
  };
  
  return (
    <div className={cn('relative', className)}>
      <button
        onClick={toggleDropdown}
        className={cn(
          'w-full flex items-center p-3 text-left hover:bg-gray-50 transition-colors rounded-md',
          isCollapsed && 'justify-center'
        )}
      >
        <div className="flex-shrink-0">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user.name}
            </p>
            
            {user.email && (
              <p className="text-xs text-gray-500 truncate">
                {user.email}
              </p>
            )}
            
            {user.role && (
              <p className="text-xs text-gray-500 truncate">
                {user.role}
              </p>
            )}
          </div>
        )}
        
        {!isCollapsed && showDropdown && actions.length > 0 && (
          <div className="ml-2">
            <ChevronDown className={cn(
              'w-4 h-4 text-gray-400 transition-transform',
              isOpen && 'transform rotate-180'
            )} />
          </div>
        )}
      </button>
      
      {/* Dropdown Menu */}
      {isOpen && !isCollapsed && actions.length > 0 && (
        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          <div className="py-1">
            {actions.map((action, index) => (
              <button
                key={index}
                onClick={() => {
                  action.onClick();
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center px-4 py-2 text-sm transition-colors text-left',
                  action.variant === 'danger'
                    ? 'text-red-600 hover:bg-red-50'
                    : 'text-gray-700 hover:bg-gray-50'
                )}
              >
                {action.icon && (
                  <div className="w-4 h-4 mr-3 flex-shrink-0">
                    {action.icon}
                  </div>
                )}
                
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Quick Actions Component
interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  badge?: string | number;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
}

interface QuickActionsProps {
  actions: QuickAction[];
  className?: string;
  title?: string;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  actions,
  className,
  title = 'Quick Actions',
}) => {
  const { isCollapsed } = useSidebar();
  
  const getActionColor = (color?: string) => {
    switch (color) {
      case 'green':
        return 'text-green-600 hover:bg-green-50';
      case 'yellow':
        return 'text-yellow-600 hover:bg-yellow-50';
      case 'red':
        return 'text-red-600 hover:bg-red-50';
      case 'purple':
        return 'text-purple-600 hover:bg-purple-50';
      case 'gray':
        return 'text-gray-600 hover:bg-gray-50';
      default:
        return 'text-blue-600 hover:bg-blue-50';
    }
  };
  
  return (
    <div className={cn('space-y-2', className)}>
      {!isCollapsed && title && (
        <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {title}
        </h3>
      )}
      
      <div className={cn(
        isCollapsed ? 'space-y-2' : 'grid grid-cols-2 gap-2'
      )}>
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className={cn(
              'relative p-3 rounded-md transition-colors text-left',
              getActionColor(action.color),
              isCollapsed && 'w-full flex justify-center'
            )}
          >
            {action.badge && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[1.25rem] h-5 flex items-center justify-center px-1">
                {action.badge}
              </div>
            )}
            
            <div className={cn(
              'flex items-center',
              isCollapsed ? 'justify-center' : 'space-x-2'
            )}>
              <div className="w-5 h-5 flex-shrink-0">
                {action.icon}
              </div>
              
              {!isCollapsed && (
                <span className="text-sm font-medium truncate">
                  {action.label}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// Search Component
interface SidebarSearchProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export const SidebarSearch: React.FC<SidebarSearchProps> = ({
  placeholder = 'Search...',
  onSearch,
  className,
}) => {
  const { isCollapsed } = useSidebar();
  const [query, setQuery] = useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(query);
  };
  
  if (isCollapsed) {
    return (
      <button className={cn(
        'w-full p-2 text-gray-400 hover:text-gray-600 transition-colors',
        className
      )}>
        <Search className="w-5 h-5" />
      </button>
    );
  }
  
  return (
    <form onSubmit={handleSearch} className={cn('relative', className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </form>
  );
};

export {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  NavMenu,
  NavItem,
  NavGroup,
  MobileMenuButton,
  UserProfile,
  QuickActions,
  SidebarSearch,
};

export type {
  SidebarProps,
  SidebarHeaderProps,
  SidebarContentProps,
  SidebarFooterProps,
  NavMenuProps,
  NavItemProps,
  NavGroupProps,
  MobileMenuButtonProps,
  UserProfileProps,
  QuickActionsProps,
  SidebarSearchProps,
  QuickAction,
};