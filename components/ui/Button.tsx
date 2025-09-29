import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import {
  Loader,
  ChevronDown,
  Plus,
  Minus,
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  Upload,
  Download,
  Share,
  Copy,
  Edit,
  Delete,
  Save,
  Settings,
  Search,
  Filter,
  RefreshCw,
  Play,
  Pause,
  Stop,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  Heart,
  Star,
  Bookmark,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Bell,
  Mail,
  Phone,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Link,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Key,
  Shield,
  AlertTriangle,
  Info,
  HelpCircle,
  Lightbulb,
  Zap,
  Rocket,
  Target,
  Flag,
  Award,
  Trophy,
  Gift,
  Sparkles,
  Flame,
  Diamond,
  Crown,
  Medal,
  Users,
  User,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Home,
  Menu,
  MoreHorizontal,
  MoreVertical,
  Grid,
  List,
  Layout,
  Sidebar,
  Maximize,
  Minimize,
  Expand,
  Shrink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Move,
  Crop,
  Scissors,
  Palette,
  Brush,
  Pen,
  PenTool,
  Type,
  Image,
  Video,
  Music,
  File,
  FileText,
  Folder,
  FolderOpen,
  Archive,
  Package,
  Box,
  ShoppingCart,
  ShoppingBag,
  CreditCard,
  DollarSign,
  Percent,
  Calculator,
  BarChart,
  PieChart,
  TrendingUp,
  TrendingDown,
  Activity,
  Wifi,
  WifiOff,
  Bluetooth,
  Battery,
  BatteryLow,
  Power,
  PowerOff,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
  Camera,
  Mic,
  MicOff,
  Speaker,
  Radio,
  Tv,
  Gamepad2,
  Joystick,
  Keyboard,
  Mouse,
  Printer,
  Scanner,
  HardDrive,
  Cpu,
  MemoryStick,
  Usb,
  Bluetooth as BluetoothIcon,
} from 'lucide-react';

// Base Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'ghost' | 'link';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'rounded' | 'pill' | 'square' | 'circle';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  children?: React.ReactNode;
  className?: string;
  loadingText?: string;
  gradient?: boolean;
  shadow?: boolean;
  glow?: boolean;
  pulse?: boolean;
  bounce?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>((
  {
    variant = 'default',
    size = 'md',
    shape = 'rounded',
    loading = false,
    disabled = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    children,
    className,
    loadingText,
    gradient = false,
    shadow = false,
    glow = false,
    pulse = false,
    bounce = false,
    ...props
  },
  ref
) => {
  const getVariantStyles = () => {
    if (gradient) {
      switch (variant) {
        case 'primary':
          return 'bg-gradient-to-r from-blue-500 to-blue-600 text-white border-transparent hover:from-blue-600 hover:to-blue-700';
        case 'secondary':
          return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white border-transparent hover:from-gray-600 hover:to-gray-700';
        case 'success':
          return 'bg-gradient-to-r from-green-500 to-green-600 text-white border-transparent hover:from-green-600 hover:to-green-700';
        case 'warning':
          return 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white border-transparent hover:from-yellow-600 hover:to-yellow-700';
        case 'error':
          return 'bg-gradient-to-r from-red-500 to-red-600 text-white border-transparent hover:from-red-600 hover:to-red-700';
        case 'info':
          return 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white border-transparent hover:from-cyan-600 hover:to-cyan-700';
        default:
          return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white border-transparent hover:from-gray-600 hover:to-gray-700';
      }
    }
    
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 hover:border-blue-700 focus:ring-blue-500';
      case 'secondary':
        return 'bg-gray-600 text-white border-gray-600 hover:bg-gray-700 hover:border-gray-700 focus:ring-gray-500';
      case 'success':
        return 'bg-green-600 text-white border-green-600 hover:bg-green-700 hover:border-green-700 focus:ring-green-500';
      case 'warning':
        return 'bg-yellow-600 text-white border-yellow-600 hover:bg-yellow-700 hover:border-yellow-700 focus:ring-yellow-500';
      case 'error':
        return 'bg-red-600 text-white border-red-600 hover:bg-red-700 hover:border-red-700 focus:ring-red-500';
      case 'info':
        return 'bg-cyan-600 text-white border-cyan-600 hover:bg-cyan-700 hover:border-cyan-700 focus:ring-cyan-500';
      case 'outline':
        return 'bg-transparent text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:ring-gray-500';
      case 'ghost':
        return 'bg-transparent text-gray-700 border-transparent hover:bg-gray-100 focus:ring-gray-500';
      case 'link':
        return 'bg-transparent text-blue-600 border-transparent hover:text-blue-700 hover:underline focus:ring-blue-500';
      default:
        return 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:ring-gray-500';
    }
  };
  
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
  
  const getShapeStyles = () => {
    switch (shape) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-none';
      case 'circle':
        return 'rounded-full aspect-square p-0';
      default:
        return 'rounded-md';
    }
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
  
  const isDisabled = disabled || loading;
  
  return (
    <button
      ref={ref}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-medium border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
        getVariantStyles(),
        getSizeStyles(),
        getShapeStyles(),
        fullWidth && 'w-full',
        isDisabled && 'opacity-50 cursor-not-allowed',
        !isDisabled && 'hover:scale-105 active:scale-95',
        shadow && 'shadow-lg',
        glow && 'shadow-xl',
        pulse && 'animate-pulse',
        bounce && 'hover:animate-bounce',
        className
      )}
      {...props}
    >
      {loading && (
        <Loader className={cn(
          getIconSize(),
          'animate-spin',
          (children || loadingText) && 'mr-2'
        )} />
      )}
      
      {!loading && icon && iconPosition === 'left' && (
        <div className={cn(
          getIconSize(),
          children && 'mr-2'
        )}>
          {icon}
        </div>
      )}
      
      {loading ? (loadingText || children) : children}
      
      {!loading && icon && iconPosition === 'right' && (
        <div className={cn(
          getIconSize(),
          children && 'ml-2'
        )}>
          {icon}
        </div>
      )}
    </button>
  );
});

Button.displayName = 'Button';

// Icon Button Component
interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
  tooltip?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>((
  {
    icon,
    size = 'md',
    shape = 'circle',
    ...props
  },
  ref
) => {
  return (
    <Button
      ref={ref}
      size={size}
      shape={shape}
      icon={icon}
      {...props}
    />
  );
});

IconButton.displayName = 'IconButton';

// Button Group Component
interface ButtonGroupProps {
  children: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'ghost';
  fullWidth?: boolean;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  orientation = 'horizontal',
  size,
  variant,
  fullWidth = false,
  className,
}) => {
  const childrenArray = React.Children.toArray(children);
  
  return (
    <div
      className={cn(
        'inline-flex',
        orientation === 'vertical' ? 'flex-col' : 'flex-row',
        fullWidth && 'w-full',
        className
      )}
      role="group"
    >
      {childrenArray.map((child, index) => {
        if (React.isValidElement(child)) {
          const isFirst = index === 0;
          const isLast = index === childrenArray.length - 1;
          
          return React.cloneElement(child, {
            ...child.props,
            size: size || child.props.size,
            variant: variant || child.props.variant,
            className: cn(
              child.props.className,
              orientation === 'horizontal' ? [
                !isFirst && !isLast && 'rounded-none border-l-0',
                isFirst && 'rounded-r-none',
                isLast && 'rounded-l-none border-l-0',
              ] : [
                !isFirst && !isLast && 'rounded-none border-t-0',
                isFirst && 'rounded-b-none',
                isLast && 'rounded-t-none border-t-0',
              ],
              fullWidth && 'flex-1'
            ),
            key: index,
          });
        }
        return child;
      })}
    </div>
  );
};

// Dropdown Button Component
interface DropdownButtonProps extends ButtonProps {
  items: Array<{
    label: string;
    value: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    onClick?: () => void;
  }>;
  onSelect?: (value: string) => void;
  placeholder?: string;
  dropdownClassName?: string;
}

export const DropdownButton: React.FC<DropdownButtonProps> = ({
  items,
  onSelect,
  placeholder = 'Select option',
  children,
  dropdownClassName,
  ...buttonProps
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState<string | null>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleSelect = (item: typeof items[0]) => {
    if (item.disabled) return;
    
    setSelectedValue(item.value);
    setIsOpen(false);
    item.onClick?.();
    onSelect?.(item.value);
  };
  
  const selectedItem = items.find(item => item.value === selectedValue);
  
  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <Button
        {...buttonProps}
        onClick={() => setIsOpen(!isOpen)}
        icon={<ChevronDown className={cn('transition-transform', isOpen && 'rotate-180')} />}
        iconPosition="right"
      >
        {children || selectedItem?.label || placeholder}
      </Button>
      
      {isOpen && (
        <div className={cn(
          'absolute top-full left-0 mt-1 min-w-full bg-white border border-gray-200 rounded-md shadow-lg z-50',
          dropdownClassName
        )}>
          {items.map((item) => (
            <button
              key={item.value}
              onClick={() => handleSelect(item)}
              disabled={item.disabled}
              className={cn(
                'w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center transition-colors',
                item.disabled && 'opacity-50 cursor-not-allowed',
                selectedValue === item.value && 'bg-blue-50 text-blue-600'
              )}
            >
              {item.icon && (
                <div className="w-4 h-4 mr-2">
                  {item.icon}
                </div>
              )}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Split Button Component
interface SplitButtonProps extends ButtonProps {
  dropdownItems: Array<{
    label: string;
    value: string;
    icon?: React.ReactNode;
    disabled?: boolean;
    onClick?: () => void;
  }>;
  onDropdownSelect?: (value: string) => void;
  dropdownClassName?: string;
}

export const SplitButton: React.FC<SplitButtonProps> = ({
  dropdownItems,
  onDropdownSelect,
  dropdownClassName,
  children,
  ...buttonProps
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleDropdownSelect = (item: typeof dropdownItems[0]) => {
    if (item.disabled) return;
    
    setIsOpen(false);
    item.onClick?.();
    onDropdownSelect?.(item.value);
  };
  
  return (
    <div className="relative inline-flex" ref={dropdownRef}>
      <Button
        {...buttonProps}
        className={cn(
          'rounded-r-none border-r-0',
          buttonProps.className
        )}
      >
        {children}
      </Button>
      
      <Button
        variant={buttonProps.variant}
        size={buttonProps.size}
        disabled={buttonProps.disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-l-none px-2"
        icon={<ChevronDown className={cn('transition-transform', isOpen && 'rotate-180')} />}
      />
      
      {isOpen && (
        <div className={cn(
          'absolute top-full right-0 mt-1 min-w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50',
          dropdownClassName
        )}>
          {dropdownItems.map((item) => (
            <button
              key={item.value}
              onClick={() => handleDropdownSelect(item)}
              disabled={item.disabled}
              className={cn(
                'w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center transition-colors',
                item.disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              {item.icon && (
                <div className="w-4 h-4 mr-2">
                  {item.icon}
                </div>
              )}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Toggle Button Component
interface ToggleButtonProps extends ButtonProps {
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  defaultPressed?: boolean;
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>((
  {
    pressed: controlledPressed,
    onPressedChange,
    defaultPressed = false,
    variant = 'outline',
    ...props
  },
  ref
) => {
  const [internalPressed, setInternalPressed] = React.useState(defaultPressed);
  const pressed = controlledPressed !== undefined ? controlledPressed : internalPressed;
  
  const handleClick = () => {
    const newPressed = !pressed;
    if (controlledPressed === undefined) {
      setInternalPressed(newPressed);
    }
    onPressedChange?.(newPressed);
  };
  
  return (
    <Button
      ref={ref}
      variant={pressed ? 'primary' : variant}
      onClick={handleClick}
      className={cn(
        pressed && 'shadow-inner',
        props.className
      )}
      {...props}
    />
  );
});

ToggleButton.displayName = 'ToggleButton';

// Floating Action Button Component
interface FloatingActionButtonProps extends ButtonProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  offset?: number;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  position = 'bottom-right',
  offset = 24,
  size = 'lg',
  shape = 'circle',
  variant = 'primary',
  shadow = true,
  glow = true,
  className,
  ...props
}) => {
  const getPositionStyles = () => {
    switch (position) {
      case 'bottom-left':
        return { bottom: offset, left: offset };
      case 'top-right':
        return { top: offset, right: offset };
      case 'top-left':
        return { top: offset, left: offset };
      default:
        return { bottom: offset, right: offset };
    }
  };
  
  return (
    <Button
      size={size}
      shape={shape}
      variant={variant}
      shadow={shadow}
      glow={glow}
      className={cn(
        'fixed z-50',
        className
      )}
      style={getPositionStyles()}
      {...props}
    />
  );
};

export type {
  ButtonProps,
  IconButtonProps,
  ButtonGroupProps,
  DropdownButtonProps,
  SplitButtonProps,
  ToggleButtonProps,
  FloatingActionButtonProps,
};