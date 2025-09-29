import React, { forwardRef, createContext, useContext, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  MoreVertical,
  Settings,
  User,
  Bell,
  Search,
  Home,
  BookOpen,
  Users,
  Calendar,
  BarChart3,
  FileText,
  Award,
  MessageSquare,
  HelpCircle,
  LogOut,
  Sun,
  Moon,
  Monitor,
  Palette,
  Globe,
  Zap,
  Shield,
  Lock,
  Key,
  Database,
  Server,
  Cloud,
  Download,
  Upload,
  RefreshCw,
  Activity,
  TrendingUp,
  PieChart,
  BarChart,
  LineChart,
  DollarSign,
  CreditCard,
  Wallet,
  ShoppingCart,
  Package,
  Truck,
  MapPin,
  Navigation,
  Compass,
  Target,
  Flag,
  Star,
  Heart,
  Bookmark,
  Tag,
  Filter,
  SortAsc,
  SortDesc,
  Grid,
  List,
  Layers,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Copy,
  Share,
  ExternalLink,
  Link,
  Unlink,
  Paperclip,
  Image,
  Video,
  Music,
  File,
  Folder,
  Archive,
  Inbox,
  Send,
  Mail,
  Phone,
  MessageCircle,
  Mic,
  Camera,
  Headphones,
  Speaker,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Repeat,
  Shuffle,
  Radio,
  Tv,
  Monitor as MonitorIcon,
  Smartphone,
  Tablet,
  Laptop,
  Desktop,
  Watch,
  Gamepad2,
  Joystick,
  Cpu,
  HardDrive,
  MemoryStick,
  Wifi,
  WifiOff,
  Bluetooth,
  Usb,
  Battery,
  BatteryLow,
  Power,
  PowerOff,
  Plug,
  Unplug,
  Cable,
  Router,
  Antenna,
  Satellite,
  Signal,
  Rss,
  QrCode,
  Barcode,
  ScanLine,
  Fingerprint,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  AlertTriangle,
  AlertCircle,
  AlertOctagon,
  Info,
  CheckCircle,
  XCircle,
  MinusCircle,
  PlusCircle,
  HelpCircle as HelpIcon,
  Clock,
  Timer,
  Stopwatch,
  AlarmClock,
  Hourglass,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  CalendarSearch,
  MapPinned,
  Map,
  Route,
  Car,
  Bus,
  Train,
  Plane,
  Ship,
  Bike,
  Walk,
  Footprints,
  Mountain,
  Trees,
  Waves,
  Sun as SunIcon,
  Moon as MoonIcon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Umbrella,
  Snowflake,
  Droplets,
  Wind,
  Thermometer,
  Gauge,
  Speedometer,
  Fuel,
  Zap as ZapIcon,
  Flame,
  Lightbulb,
  Flashlight,
  Candle,
  Lamp,
  LampCeiling,
  LampDesk,
  LampFloor,
  LampWallDown,
  LampWallUp,
} from 'lucide-react';

// Layout Context
interface LayoutContextValue {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  headerHeight: number;
  sidebarWidth: number;
  collapsedSidebarWidth: number;
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  fullscreen: boolean;
  setFullscreen: (fullscreen: boolean) => void;
}

const LayoutContext = createContext<LayoutContextValue | undefined>(undefined);

export const useLayout = () => {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
};

// Layout Provider Component
interface LayoutProviderProps {
  children: React.ReactNode;
  defaultSidebarOpen?: boolean;
  defaultSidebarCollapsed?: boolean;
  headerHeight?: number;
  sidebarWidth?: number;
  collapsedSidebarWidth?: number;
  defaultTheme?: 'light' | 'dark' | 'system';
  onSidebarToggle?: (open: boolean) => void;
  onThemeChange?: (theme: 'light' | 'dark' | 'system') => void;
}

export const LayoutProvider = ({
  children,
  defaultSidebarOpen = true,
  defaultSidebarCollapsed = false,
  headerHeight = 64,
  sidebarWidth = 256,
  collapsedSidebarWidth = 64,
  defaultTheme = 'system',
  onSidebarToggle,
  onThemeChange,
}: LayoutProviderProps) => {
  const [sidebarOpen, setSidebarOpenState] = useState(defaultSidebarOpen);
  const [sidebarCollapsed, setSidebarCollapsedState] = useState(defaultSidebarCollapsed);
  const [theme, setThemeState] = useState<'light' | 'dark' | 'system'>(defaultTheme);
  const [fullscreen, setFullscreen] = useState(false);
  
  const setSidebarOpen = (open: boolean) => {
    setSidebarOpenState(open);
    onSidebarToggle?.(open);
  };
  
  const setTheme = (newTheme: 'light' | 'dark' | 'system') => {
    setThemeState(newTheme);
    onThemeChange?.(newTheme);
  };
  
  // Handle system theme changes
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        document.documentElement.classList.toggle('dark', mediaQuery.matches);
      };
      
      handleChange();
      mediaQuery.addEventListener('change', handleChange);
      
      return () => mediaQuery.removeEventListener('change', handleChange);
    } else {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  }, [theme]);
  
  // Handle fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setFullscreen(!!document.fullscreenElement);
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  
  const contextValue: LayoutContextValue = {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed: setSidebarCollapsedState,
    headerHeight,
    sidebarWidth,
    collapsedSidebarWidth,
    theme,
    setTheme,
    fullscreen,
    setFullscreen,
  };
  
  return (
    <LayoutContext.Provider value={contextValue}>
      {children}
    </LayoutContext.Provider>
  );
};

// Main Layout Component
interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'sidebar' | 'dashboard' | 'minimal' | 'fullwidth';
  header?: React.ReactNode;
  sidebar?: React.ReactNode;
  footer?: React.ReactNode;
  aside?: React.ReactNode;
  stickyHeader?: boolean;
  stickyFooter?: boolean;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

export const Layout = forwardRef<HTMLDivElement, LayoutProps>((
  {
    children,
    className,
    variant = 'default',
    header,
    sidebar,
    footer,
    aside,
    stickyHeader = true,
    stickyFooter = false,
    maxWidth = 'full',
    ...props
  },
  ref
) => {
  const {
    sidebarOpen,
    sidebarCollapsed,
    headerHeight,
    sidebarWidth,
    collapsedSidebarWidth,
  } = useLayout();
  
  const getMaxWidthStyles = () => {
    switch (maxWidth) {
      case 'sm':
        return 'max-w-sm mx-auto';
      case 'md':
        return 'max-w-md mx-auto';
      case 'lg':
        return 'max-w-lg mx-auto';
      case 'xl':
        return 'max-w-xl mx-auto';
      case '2xl':
        return 'max-w-2xl mx-auto';
      case 'full':
      default:
        return 'w-full';
    }
  };
  
  const getVariantStyles = () => {
    const currentSidebarWidth = sidebarCollapsed ? collapsedSidebarWidth : sidebarWidth;
    
    switch (variant) {
      case 'sidebar':
        return {
          container: 'flex h-screen bg-gray-50',
          main: cn(
            'flex-1 flex flex-col transition-all duration-300',
            sidebarOpen ? `ml-${currentSidebarWidth}` : 'ml-0'
          ),
          content: 'flex-1 overflow-auto',
        };
      case 'dashboard':
        return {
          container: 'min-h-screen bg-gray-50',
          main: cn(
            'transition-all duration-300',
            sidebarOpen ? `ml-${currentSidebarWidth}` : 'ml-0'
          ),
          content: 'p-6',
        };
      case 'minimal':
        return {
          container: 'min-h-screen bg-white',
          main: 'w-full',
          content: 'p-4',
        };
      case 'fullwidth':
        return {
          container: 'min-h-screen',
          main: 'w-full',
          content: '',
        };
      default:
        return {
          container: 'min-h-screen bg-gray-50',
          main: 'w-full',
          content: 'container mx-auto px-4 py-6',
        };
    }
  };
  
  const styles = getVariantStyles();
  
  return (
    <div
      ref={ref}
      className={cn(styles.container, getMaxWidthStyles(), className)}
      {...props}
    >
      {/* Sidebar */}
      {sidebar && variant !== 'minimal' && variant !== 'fullwidth' && (
        <aside
          className={cn(
            'fixed left-0 top-0 z-40 h-full bg-white border-r border-gray-200 transition-transform duration-300',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full',
            sidebarCollapsed ? `w-${collapsedSidebarWidth}` : `w-${sidebarWidth}`
          )}
        >
          {sidebar}
        </aside>
      )}
      
      {/* Main Content Area */}
      <div className={styles.main}>
        {/* Header */}
        {header && (
          <header
            className={cn(
              'bg-white border-b border-gray-200 z-30',
              stickyHeader && 'sticky top-0'
            )}
            style={{ height: headerHeight }}
          >
            {header}
          </header>
        )}
        
        {/* Content */}
        <main className={cn('flex-1', styles.content)}>
          <div className="flex gap-6">
            <div className="flex-1">
              {children}
            </div>
            
            {/* Aside */}
            {aside && (
              <aside className="w-80 flex-shrink-0">
                {aside}
              </aside>
            )}
          </div>
        </main>
        
        {/* Footer */}
        {footer && (
          <footer
            className={cn(
              'bg-white border-t border-gray-200 mt-auto',
              stickyFooter && 'sticky bottom-0'
            )}
          >
            {footer}
          </footer>
        )}
      </div>
    </div>
  );
});

Layout.displayName = 'Layout';

// Header Component
interface HeaderProps {
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  logo?: React.ReactNode;
  actions?: React.ReactNode;
  navigation?: React.ReactNode;
  search?: React.ReactNode;
  user?: React.ReactNode;
  notifications?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'minimal' | 'centered' | 'split';
  showSidebarToggle?: boolean;
  showThemeToggle?: boolean;
  showFullscreenToggle?: boolean;
}

export const Header = forwardRef<HTMLElement, HeaderProps>((
  {
    children,
    title,
    subtitle,
    logo,
    actions,
    navigation,
    search,
    user,
    notifications,
    className,
    variant = 'default',
    showSidebarToggle = true,
    showThemeToggle = true,
    showFullscreenToggle = true,
    ...props
  },
  ref
) => {
  const {
    sidebarOpen,
    setSidebarOpen,
    theme,
    setTheme,
    fullscreen,
    setFullscreen,
  } = useLayout();
  
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Error toggling fullscreen:', error);
    }
  };
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'minimal':
        return 'px-4 py-3';
      case 'centered':
        return 'px-6 py-4 text-center';
      case 'split':
        return 'px-6 py-4';
      default:
        return 'px-6 py-4';
    }
  };
  
  return (
    <header
      ref={ref}
      className={cn(
        'flex items-center justify-between bg-white border-b border-gray-200',
        getVariantStyles(),
        className
      )}
      {...props}
    >
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {showSidebarToggle && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        
        {logo && (
          <div className="flex items-center">
            {logo}
          </div>
        )}
        
        {(title || subtitle) && (
          <div className="flex flex-col">
            {title && (
              <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
            )}
            {subtitle && (
              <p className="text-sm text-gray-600">{subtitle}</p>
            )}
          </div>
        )}
        
        {navigation && variant !== 'minimal' && (
          <nav className="hidden md:flex">
            {navigation}
          </nav>
        )}
      </div>
      
      {/* Center Section */}
      {variant === 'centered' && (
        <div className="flex-1 max-w-md mx-8">
          {search}
        </div>
      )}
      
      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {search && variant !== 'centered' && (
          <div className="hidden md:block">
            {search}
          </div>
        )}
        
        {showThemeToggle && (
          <button
            onClick={() => {
              const themes: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
              const currentIndex = themes.indexOf(theme);
              const nextTheme = themes[(currentIndex + 1) % themes.length];
              setTheme(nextTheme);
            }}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' && <Sun className="w-5 h-5" />}
            {theme === 'dark' && <Moon className="w-5 h-5" />}
            {theme === 'system' && <Monitor className="w-5 h-5" />}
          </button>
        )}
        
        {showFullscreenToggle && (
          <button
            onClick={toggleFullscreen}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            aria-label="Toggle fullscreen"
          >
            {fullscreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </button>
        )}
        
        {notifications && (
          <div className="relative">
            {notifications}
          </div>
        )}
        
        {actions && (
          <div className="flex items-center space-x-2">
            {actions}
          </div>
        )}
        
        {user && (
          <div className="relative">
            {user}
          </div>
        )}
      </div>
      
      {children && (
        <div className="flex items-center space-x-4">
          {children}
        </div>
      )}
    </header>
  );
});

Header.displayName = 'Header';

// Sidebar Component
interface SidebarProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'floating' | 'bordered' | 'minimal';
  position?: 'left' | 'right';
  collapsible?: boolean;
  overlay?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Sidebar = forwardRef<HTMLElement, SidebarProps>((
  {
    children,
    className,
    variant = 'default',
    position = 'left',
    collapsible = true,
    overlay = false,
    header,
    footer,
    ...props
  },
  ref
) => {
  const {
    sidebarOpen,
    setSidebarOpen,
    sidebarCollapsed,
    setSidebarCollapsed,
  } = useLayout();
  
  const getVariantStyles = () => {
    switch (variant) {
      case 'floating':
        return 'bg-white rounded-lg shadow-lg m-4';
      case 'bordered':
        return 'bg-white border-r border-gray-200';
      case 'minimal':
        return 'bg-gray-50';
      default:
        return 'bg-white border-r border-gray-200';
    }
  };
  
  const getPositionStyles = () => {
    switch (position) {
      case 'right':
        return 'right-0';
      case 'left':
      default:
        return 'left-0';
    }
  };
  
  return (
    <>
      {/* Overlay for mobile */}
      {overlay && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside
        ref={ref}
        className={cn(
          'fixed top-0 z-40 h-full flex flex-col transition-all duration-300',
          getVariantStyles(),
          getPositionStyles(),
          className
        )}
        {...props}
      >
        {/* Header */}
        {header && (
          <div className="flex-shrink-0 p-4 border-b border-gray-200">
            {header}
          </div>
        )}
        
        {/* Collapse Toggle */}
        {collapsible && (
          <div className="flex justify-end p-2 border-b border-gray-200">
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-1 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>
        )}
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>
        
        {/* Footer */}
        {footer && (
          <div className="flex-shrink-0 p-4 border-t border-gray-200">
            {footer}
          </div>
        )}
      </aside>
    </>
  );
});

Sidebar.displayName = 'Sidebar';

// Footer Component
interface FooterProps {
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'minimal' | 'centered' | 'split';
  copyright?: string;
  links?: Array<{ label: string; href: string; icon?: React.ReactNode }>;
  social?: Array<{ label: string; href: string; icon: React.ReactNode }>;
  logo?: React.ReactNode;
}

export const Footer = forwardRef<HTMLElement, FooterProps>((
  {
    children,
    className,
    variant = 'default',
    copyright,
    links,
    social,
    logo,
    ...props
  },
  ref
) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'minimal':
        return 'px-4 py-3 text-center';
      case 'centered':
        return 'px-6 py-8 text-center';
      case 'split':
        return 'px-6 py-8';
      default:
        return 'px-6 py-8';
    }
  };
  
  return (
    <footer
      ref={ref}
      className={cn(
        'bg-white border-t border-gray-200',
        getVariantStyles(),
        className
      )}
      {...props}
    >
      {variant === 'split' ? (
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            {logo && logo}
            {copyright && (
              <p className="text-sm text-gray-600">{copyright}</p>
            )}
          </div>
          
          <div className="flex items-center space-x-6">
            {links && (
              <nav className="flex space-x-4">
                {links.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    {link.icon && (
                      <span className="mr-1">{link.icon}</span>
                    )}
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
            
            {social && (
              <div className="flex space-x-2">
                {social.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                    aria-label={item.label}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {logo && (
            <div className="flex justify-center">
              {logo}
            </div>
          )}
          
          {links && (
            <nav className="flex justify-center space-x-6">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {link.icon && (
                    <span className="mr-1">{link.icon}</span>
                  )}
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          
          {social && (
            <div className="flex justify-center space-x-2">
              {social.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label={item.label}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          )}
          
          {copyright && (
            <p className="text-sm text-gray-600">{copyright}</p>
          )}
        </div>
      )}
      
      {children}
    </footer>
  );
});

Footer.displayName = 'Footer';

// Container Component
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  centered?: boolean;
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>((
  {
    children,
    className,
    size = 'xl',
    padding = 'md',
    centered = true,
    ...props
  },
  ref
) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'max-w-sm';
      case 'md':
        return 'max-w-md';
      case 'lg':
        return 'max-w-lg';
      case 'xl':
        return 'max-w-xl';
      case '2xl':
        return 'max-w-2xl';
      case 'full':
        return 'w-full';
      default:
        return 'max-w-xl';
    }
  };
  
  const getPaddingStyles = () => {
    switch (padding) {
      case 'none':
        return '';
      case 'sm':
        return 'px-2 py-1';
      case 'md':
        return 'px-4 py-2';
      case 'lg':
        return 'px-6 py-4';
      case 'xl':
        return 'px-8 py-6';
      default:
        return 'px-4 py-2';
    }
  };
  
  return (
    <div
      ref={ref}
      className={cn(
        getSizeStyles(),
        getPaddingStyles(),
        centered && 'mx-auto',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Container.displayName = 'Container';

// Grid Component
interface GridProps {
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    md?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    lg?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    xl?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  };
}

export const Grid = forwardRef<HTMLDivElement, GridProps>((
  {
    children,
    className,
    cols = 1,
    gap = 'md',
    responsive,
    ...props
  },
  ref
) => {
  const getColsStyles = () => {
    const colsMap = {
      1: 'grid-cols-1',
      2: 'grid-cols-2',
      3: 'grid-cols-3',
      4: 'grid-cols-4',
      5: 'grid-cols-5',
      6: 'grid-cols-6',
      7: 'grid-cols-7',
      8: 'grid-cols-8',
      9: 'grid-cols-9',
      10: 'grid-cols-10',
      11: 'grid-cols-11',
      12: 'grid-cols-12',
    };
    return colsMap[cols];
  };
  
  const getGapStyles = () => {
    switch (gap) {
      case 'none':
        return 'gap-0';
      case 'sm':
        return 'gap-2';
      case 'md':
        return 'gap-4';
      case 'lg':
        return 'gap-6';
      case 'xl':
        return 'gap-8';
      default:
        return 'gap-4';
    }
  };
  
  const getResponsiveStyles = () => {
    if (!responsive) return '';
    
    const styles = [];
    
    if (responsive.sm) {
      styles.push(`sm:grid-cols-${responsive.sm}`);
    }
    if (responsive.md) {
      styles.push(`md:grid-cols-${responsive.md}`);
    }
    if (responsive.lg) {
      styles.push(`lg:grid-cols-${responsive.lg}`);
    }
    if (responsive.xl) {
      styles.push(`xl:grid-cols-${responsive.xl}`);
    }
    
    return styles.join(' ');
  };
  
  return (
    <div
      ref={ref}
      className={cn(
        'grid',
        getColsStyles(),
        getGapStyles(),
        getResponsiveStyles(),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Grid.displayName = 'Grid';

// Flex Component
interface FlexProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse';
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
  justify?: 'start' | 'end' | 'center' | 'between' | 'around' | 'evenly';
  align?: 'start' | 'end' | 'center' | 'baseline' | 'stretch';
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Flex = forwardRef<HTMLDivElement, FlexProps>((
  {
    children,
    className,
    direction = 'row',
    wrap = 'nowrap',
    justify = 'start',
    align = 'start',
    gap = 'none',
    ...props
  },
  ref
) => {
  const getDirectionStyles = () => {
    switch (direction) {
      case 'col':
        return 'flex-col';
      case 'row-reverse':
        return 'flex-row-reverse';
      case 'col-reverse':
        return 'flex-col-reverse';
      case 'row':
      default:
        return 'flex-row';
    }
  };
  
  const getWrapStyles = () => {
    switch (wrap) {
      case 'wrap':
        return 'flex-wrap';
      case 'wrap-reverse':
        return 'flex-wrap-reverse';
      case 'nowrap':
      default:
        return 'flex-nowrap';
    }
  };
  
  const getJustifyStyles = () => {
    switch (justify) {
      case 'end':
        return 'justify-end';
      case 'center':
        return 'justify-center';
      case 'between':
        return 'justify-between';
      case 'around':
        return 'justify-around';
      case 'evenly':
        return 'justify-evenly';
      case 'start':
      default:
        return 'justify-start';
    }
  };
  
  const getAlignStyles = () => {
    switch (align) {
      case 'end':
        return 'items-end';
      case 'center':
        return 'items-center';
      case 'baseline':
        return 'items-baseline';
      case 'stretch':
        return 'items-stretch';
      case 'start':
      default:
        return 'items-start';
    }
  };
  
  const getGapStyles = () => {
    switch (gap) {
      case 'sm':
        return 'gap-2';
      case 'md':
        return 'gap-4';
      case 'lg':
        return 'gap-6';
      case 'xl':
        return 'gap-8';
      case 'none':
      default:
        return 'gap-0';
    }
  };
  
  return (
    <div
      ref={ref}
      className={cn(
        'flex',
        getDirectionStyles(),
        getWrapStyles(),
        getJustifyStyles(),
        getAlignStyles(),
        getGapStyles(),
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

Flex.displayName = 'Flex';

export type {
  LayoutProps,
  HeaderProps,
  SidebarProps,
  FooterProps,
  ContainerProps,
  GridProps,
  FlexProps,
};

// LayoutProvider and useLayout are already exported above