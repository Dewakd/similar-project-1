import React from 'react';
import { cn } from '@/lib/utils';
import {
  X,
  Check,
  AlertCircle,
  Info,
  AlertTriangle,
  Star,
  Crown,
  Award,
  Shield,
  Zap,
  Heart,
  Bookmark,
  Clock,
  Calendar,
  User,
  Users,
  MessageSquare,
  Bell,
  Mail,
  Phone,
  MapPin,
  Globe,
  Link,
  Tag,
  Hash,
  Percent,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart,
  PieChart,
  Target,
  Flag,
  Flame,
  Sparkles,
  Diamond,
  Gem,
  Medal,
  Trophy,
  Gift,
  Lightbulb,
  Rocket,
  ThumbsUp,
  Eye,
  Download,
  Upload,
  Share,
  Copy,
  Edit,
  Settings,
  Lock,
  Unlock,
  Key,
  ShieldCheck,
  AlertOctagon,
  CheckCircle,
  XCircle,
  MinusCircle,
  PlusCircle,
  HelpCircle,
  RefreshCw,
  Loader,
  Pause,
  Play,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
} from 'lucide-react';

// Base Badge Component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'ghost';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill' | 'square';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  removable?: boolean;
  onRemove?: () => void;
  dot?: boolean;
  pulse?: boolean;
  glow?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  shape = 'rounded',
  className,
  onClick,
  disabled = false,
  icon,
  iconPosition = 'left',
  removable = false,
  onRemove,
  dot = false,
  pulse = false,
  glow = false,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'secondary':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'error':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'info':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'outline':
        return 'bg-transparent text-gray-700 border-gray-300';
      case 'ghost':
        return 'bg-transparent text-gray-600 border-transparent hover:bg-gray-100';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'px-1.5 py-0.5 text-xs';
      case 'sm':
        return 'px-2 py-0.5 text-xs';
      case 'md':
        return 'px-2.5 py-1 text-sm';
      case 'lg':
        return 'px-3 py-1.5 text-sm';
      default:
        return 'px-2 py-0.5 text-xs';
    }
  };
  
  const getShapeStyles = () => {
    switch (shape) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-none';
      default:
        return 'rounded-md';
    }
  };
  
  const getIconSize = () => {
    switch (size) {
      case 'xs':
        return 'w-3 h-3';
      case 'sm':
        return 'w-3 h-3';
      case 'md':
        return 'w-4 h-4';
      case 'lg':
        return 'w-4 h-4';
      default:
        return 'w-3 h-3';
    }
  };
  
  const Component = onClick ? 'button' : 'span';
  
  return (
    <Component
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center font-medium border transition-colors',
        getVariantStyles(),
        getSizeStyles(),
        getShapeStyles(),
        onClick && !disabled && 'cursor-pointer hover:opacity-80',
        disabled && 'opacity-50 cursor-not-allowed',
        pulse && 'animate-pulse',
        glow && 'shadow-lg',
        className
      )}
    >
      {dot && (
        <div className={cn(
          'w-2 h-2 rounded-full mr-1.5',
          variant === 'primary' && 'bg-blue-600',
          variant === 'secondary' && 'bg-gray-600',
          variant === 'success' && 'bg-green-600',
          variant === 'warning' && 'bg-yellow-600',
          variant === 'error' && 'bg-red-600',
          variant === 'info' && 'bg-cyan-600',
          variant === 'default' && 'bg-gray-600'
        )} />
      )}
      
      {icon && iconPosition === 'left' && (
        <div className={cn(
          getIconSize(),
          children && 'mr-1'
        )}>
          {icon}
        </div>
      )}
      
      {children}
      
      {icon && iconPosition === 'right' && (
        <div className={cn(
          getIconSize(),
          children && 'ml-1'
        )}>
          {icon}
        </div>
      )}
      
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className={cn(
            'ml-1 hover:bg-black hover:bg-opacity-10 rounded-full p-0.5 transition-colors',
            getIconSize()
          )}
        >
          <X className="w-full h-full" />
        </button>
      )}
    </Component>
  );
};

// Status Badge Component
interface StatusBadgeProps {
  status: 'online' | 'offline' | 'away' | 'busy' | 'active' | 'inactive' | 'pending' | 'approved' | 'rejected' | 'completed' | 'in-progress' | 'cancelled' | 'draft' | 'published';
  children?: React.ReactNode;
  showIcon?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  shape?: 'rounded' | 'pill' | 'square';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  children,
  showIcon = true,
  size = 'sm',
  shape = 'pill',
  className,
}) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'online':
        return {
          variant: 'success' as const,
          icon: <Circle className="w-full h-full fill-current" />,
          label: 'Online',
        };
      case 'offline':
        return {
          variant: 'secondary' as const,
          icon: <Circle className="w-full h-full" />,
          label: 'Offline',
        };
      case 'away':
        return {
          variant: 'warning' as const,
          icon: <Clock className="w-full h-full" />,
          label: 'Away',
        };
      case 'busy':
        return {
          variant: 'error' as const,
          icon: <MinusCircle className="w-full h-full" />,
          label: 'Busy',
        };
      case 'active':
        return {
          variant: 'success' as const,
          icon: <CheckCircle className="w-full h-full" />,
          label: 'Active',
        };
      case 'inactive':
        return {
          variant: 'secondary' as const,
          icon: <XCircle className="w-full h-full" />,
          label: 'Inactive',
        };
      case 'pending':
        return {
          variant: 'warning' as const,
          icon: <Clock className="w-full h-full" />,
          label: 'Pending',
        };
      case 'approved':
        return {
          variant: 'success' as const,
          icon: <CheckCircle className="w-full h-full" />,
          label: 'Approved',
        };
      case 'rejected':
        return {
          variant: 'error' as const,
          icon: <XCircle className="w-full h-full" />,
          label: 'Rejected',
        };
      case 'completed':
        return {
          variant: 'success' as const,
          icon: <Check className="w-full h-full" />,
          label: 'Completed',
        };
      case 'in-progress':
        return {
          variant: 'primary' as const,
          icon: <RefreshCw className="w-full h-full" />,
          label: 'In Progress',
        };
      case 'cancelled':
        return {
          variant: 'error' as const,
          icon: <X className="w-full h-full" />,
          label: 'Cancelled',
        };
      case 'draft':
        return {
          variant: 'secondary' as const,
          icon: <Edit className="w-full h-full" />,
          label: 'Draft',
        };
      case 'published':
        return {
          variant: 'success' as const,
          icon: <Globe className="w-full h-full" />,
          label: 'Published',
        };
      default:
        return {
          variant: 'default' as const,
          icon: <Circle className="w-full h-full" />,
          label: status,
        };
    }
  };
  
  const config = getStatusConfig();
  
  return (
    <Badge
      variant={config.variant}
      size={size}
      shape={shape}
      icon={showIcon ? config.icon : undefined}
      dot={!showIcon}
      className={className}
    >
      {children || config.label}
    </Badge>
  );
};

// Priority Badge Component
interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'urgent' | 'critical';
  children?: React.ReactNode;
  showIcon?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({
  priority,
  children,
  showIcon = true,
  size = 'sm',
  className,
}) => {
  const getPriorityConfig = () => {
    switch (priority) {
      case 'low':
        return {
          variant: 'secondary' as const,
          icon: <TrendingDown className="w-full h-full" />,
          label: 'Low',
        };
      case 'medium':
        return {
          variant: 'info' as const,
          icon: <Activity className="w-full h-full" />,
          label: 'Medium',
        };
      case 'high':
        return {
          variant: 'warning' as const,
          icon: <TrendingUp className="w-full h-full" />,
          label: 'High',
        };
      case 'urgent':
        return {
          variant: 'error' as const,
          icon: <AlertTriangle className="w-full h-full" />,
          label: 'Urgent',
        };
      case 'critical':
        return {
          variant: 'error' as const,
          icon: <AlertOctagon className="w-full h-full" />,
          label: 'Critical',
          glow: true,
          pulse: true,
        };
      default:
        return {
          variant: 'default' as const,
          icon: <Activity className="w-full h-full" />,
          label: priority,
        };
    }
  };
  
  const config = getPriorityConfig();
  
  return (
    <Badge
      variant={config.variant}
      size={size}
      icon={showIcon ? config.icon : undefined}
      glow={config.glow}
      pulse={config.pulse}
      className={className}
    >
      {children || config.label}
    </Badge>
  );
};

// Achievement Badge Component
interface AchievementBadgeProps {
  type: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
  children?: React.ReactNode;
  showIcon?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  type,
  children,
  showIcon = true,
  size = 'sm',
  className,
}) => {
  const getAchievementConfig = () => {
    switch (type) {
      case 'bronze':
        return {
          variant: 'warning' as const,
          icon: <Medal className="w-full h-full" />,
          label: 'Bronze',
          className: 'bg-amber-100 text-amber-800 border-amber-200',
        };
      case 'silver':
        return {
          variant: 'secondary' as const,
          icon: <Award className="w-full h-full" />,
          label: 'Silver',
          className: 'bg-slate-100 text-slate-800 border-slate-200',
        };
      case 'gold':
        return {
          variant: 'warning' as const,
          icon: <Trophy className="w-full h-full" />,
          label: 'Gold',
          className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          glow: true,
        };
      case 'platinum':
        return {
          variant: 'info' as const,
          icon: <Crown className="w-full h-full" />,
          label: 'Platinum',
          className: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          glow: true,
        };
      case 'diamond':
        return {
          variant: 'primary' as const,
          icon: <Diamond className="w-full h-full" />,
          label: 'Diamond',
          className: 'bg-purple-100 text-purple-800 border-purple-200',
          glow: true,
          pulse: true,
        };
      default:
        return {
          variant: 'default' as const,
          icon: <Star className="w-full h-full" />,
          label: type,
        };
    }
  };
  
  const config = getAchievementConfig();
  
  return (
    <Badge
      variant={config.variant}
      size={size}
      icon={showIcon ? config.icon : undefined}
      glow={config.glow}
      pulse={config.pulse}
      className={cn(config.className, className)}
    >
      {children || config.label}
    </Badge>
  );
};

// Notification Badge Component
interface NotificationBadgeProps {
  count: number;
  max?: number;
  showZero?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'error';
  className?: string;
  pulse?: boolean;
}

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count,
  max = 99,
  showZero = false,
  size = 'xs',
  variant = 'error',
  className,
  pulse = false,
}) => {
  if (count === 0 && !showZero) {
    return null;
  }
  
  const displayCount = count > max ? `${max}+` : count.toString();
  
  return (
    <Badge
      variant={variant}
      size={size}
      shape="pill"
      pulse={pulse}
      className={cn(
        'min-w-[1.25rem] h-5 flex items-center justify-center px-1',
        className
      )}
    >
      {displayCount}
    </Badge>
  );
};

// Tag Badge Component
interface TagBadgeProps {
  children: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'pink' | 'indigo' | 'gray';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

export const TagBadge: React.FC<TagBadgeProps> = ({
  children,
  color = 'blue',
  size = 'sm',
  removable = false,
  onRemove,
  onClick,
  className,
}) => {
  const getColorStyles = () => {
    switch (color) {
      case 'green':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'red':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'purple':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'pink':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'indigo':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'gray':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };
  
  return (
    <Badge
      size={size}
      shape="pill"
      onClick={onClick}
      removable={removable}
      onRemove={onRemove}
      icon={<Tag className="w-full h-full" />}
      className={cn(getColorStyles(), className)}
    >
      {children}
    </Badge>
  );
};

// Progress Badge Component
interface ProgressBadgeProps {
  value: number;
  max?: number;
  showPercentage?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  className?: string;
}

export const ProgressBadge: React.FC<ProgressBadgeProps> = ({
  value,
  max = 100,
  showPercentage = true,
  size = 'sm',
  variant = 'primary',
  className,
}) => {
  const percentage = Math.round((value / max) * 100);
  
  const getVariantByPercentage = () => {
    if (percentage >= 90) return 'success';
    if (percentage >= 70) return 'primary';
    if (percentage >= 50) return 'warning';
    return 'error';
  };
  
  const finalVariant = variant === 'default' ? getVariantByPercentage() : variant;
  
  return (
    <Badge
      variant={finalVariant}
      size={size}
      icon={<BarChart className="w-full h-full" />}
      className={className}
    >
      {showPercentage ? `${percentage}%` : `${value}/${max}`}
    </Badge>
  );
};

// Role Badge Component
interface RoleBadgeProps {
  role: 'admin' | 'moderator' | 'user' | 'guest' | 'premium' | 'vip' | 'student' | 'teacher' | 'instructor' | 'staff';
  children?: React.ReactNode;
  showIcon?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({
  role,
  children,
  showIcon = true,
  size = 'sm',
  className,
}) => {
  const getRoleConfig = () => {
    switch (role) {
      case 'admin':
        return {
          variant: 'error' as const,
          icon: <Shield className="w-full h-full" />,
          label: 'Admin',
        };
      case 'moderator':
        return {
          variant: 'warning' as const,
          icon: <ShieldCheck className="w-full h-full" />,
          label: 'Moderator',
        };
      case 'user':
        return {
          variant: 'secondary' as const,
          icon: <User className="w-full h-full" />,
          label: 'User',
        };
      case 'guest':
        return {
          variant: 'outline' as const,
          icon: <Eye className="w-full h-full" />,
          label: 'Guest',
        };
      case 'premium':
        return {
          variant: 'primary' as const,
          icon: <Star className="w-full h-full" />,
          label: 'Premium',
          glow: true,
        };
      case 'vip':
        return {
          variant: 'warning' as const,
          icon: <Crown className="w-full h-full" />,
          label: 'VIP',
          glow: true,
        };
      case 'student':
        return {
          variant: 'info' as const,
          icon: <User className="w-full h-full" />,
          label: 'Student',
        };
      case 'teacher':
        return {
          variant: 'success' as const,
          icon: <Users className="w-full h-full" />,
          label: 'Teacher',
        };
      case 'instructor':
        return {
          variant: 'primary' as const,
          icon: <Award className="w-full h-full" />,
          label: 'Instructor',
        };
      case 'staff':
        return {
          variant: 'secondary' as const,
          icon: <Settings className="w-full h-full" />,
          label: 'Staff',
        };
      default:
        return {
          variant: 'default' as const,
          icon: <User className="w-full h-full" />,
          label: role,
        };
    }
  };
  
  const config = getRoleConfig();
  
  return (
    <Badge
      variant={config.variant}
      size={size}
      icon={showIcon ? config.icon : undefined}
      glow={config.glow}
      className={className}
    >
      {children || config.label}
    </Badge>
  );
};

// Interactive Badge Component
interface InteractiveBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export const InteractiveBadge: React.FC<InteractiveBadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  icon,
  active = false,
  disabled = false,
  onClick,
  className,
}) => {
  const getActiveStyles = () => {
    if (!active) return '';
    
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 text-white border-blue-600';
      case 'secondary':
        return 'bg-gray-600 text-white border-gray-600';
      case 'success':
        return 'bg-green-600 text-white border-green-600';
      case 'warning':
        return 'bg-yellow-600 text-white border-yellow-600';
      case 'error':
        return 'bg-red-600 text-white border-red-600';
      case 'info':
        return 'bg-cyan-600 text-white border-cyan-600';
      default:
        return 'bg-gray-600 text-white border-gray-600';
    }
  };
  
  return (
    <Badge
      variant={active ? 'primary' : variant}
      size={size}
      icon={icon}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        active && getActiveStyles(),
        'transition-all duration-200',
        onClick && !disabled && 'hover:scale-105 active:scale-95',
        className
      )}
    >
      {children}
    </Badge>
  );
};

export type {
  BadgeProps,
  StatusBadgeProps,
  PriorityBadgeProps,
  AchievementBadgeProps,
  NotificationBadgeProps,
  TagBadgeProps,
  ProgressBadgeProps,
  RoleBadgeProps,
  InteractiveBadgeProps,
};