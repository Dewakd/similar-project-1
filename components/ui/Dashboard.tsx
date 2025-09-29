import React, { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Calendar,
  Clock,
  Award,
  Target,
  Activity,
  Eye,
  Download,
  Share2,
  Filter,
  RefreshCw,
  MoreHorizontal,
  ChevronRight,
  ChevronDown,
  Plus,
  Settings,
  Bell,
  Search,
  Grid3X3,
  List,
  PieChart,
  LineChart,
  BarChart,
  Calendar as CalendarIcon,
  FileText,
  MessageSquare,
  Star,
  CheckCircle,
  AlertCircle,
  Info,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './Card';
import { StatCard } from './Card';

// Dashboard Container Component
interface DashboardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
}

export const Dashboard: React.FC<DashboardProps> = ({
  children,
  className,
  title,
  subtitle,
  actions,
  sidebar,
  header,
}) => {
  return (
    <div className={cn('min-h-screen bg-gray-50', className)}>
      {header && (
        <div className="bg-white border-b border-gray-200">
          {header}
        </div>
      )}
      
      <div className="flex">
        {sidebar && (
          <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
            {sidebar}
          </div>
        )}
        
        <div className="flex-1">
          {(title || subtitle || actions) && (
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  {title && (
                    <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                  )}
                  {subtitle && (
                    <p className="text-gray-600 mt-1">{subtitle}</p>
                  )}
                </div>
                
                {actions && (
                  <div className="flex items-center space-x-3">
                    {actions}
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Dashboard Grid Component
interface DashboardGridProps {
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'sm' | 'md' | 'lg';
  responsive?: boolean;
}

export const DashboardGrid: React.FC<DashboardGridProps> = ({
  children,
  className,
  cols = 3,
  gap = 'md',
  responsive = true,
}) => {
  const getGridCols = () => {
    if (!responsive) {
      return `grid-cols-${cols}`;
    }
    
    switch (cols) {
      case 1:
        return 'grid-cols-1';
      case 2:
        return 'grid-cols-1 md:grid-cols-2';
      case 3:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
      case 4:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
      case 6:
        return 'grid-cols-1 md:grid-cols-3 lg:grid-cols-6';
      case 12:
        return 'grid-cols-1 md:grid-cols-6 lg:grid-cols-12';
      default:
        return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
    }
  };
  
  const getGapSize = () => {
    switch (gap) {
      case 'sm':
        return 'gap-3';
      case 'lg':
        return 'gap-8';
      default:
        return 'gap-6';
    }
  };
  
  return (
    <div className={cn('grid', getGridCols(), getGapSize(), className)}>
      {children}
    </div>
  );
};

// Dashboard Widget Component
interface DashboardWidgetProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12;
  rowSpan?: 1 | 2 | 3 | 4;
  loading?: boolean;
  error?: string;
  actions?: React.ReactNode;
  refreshable?: boolean;
  onRefresh?: () => void;
}

export const DashboardWidget: React.FC<DashboardWidgetProps> = ({
  title,
  children,
  className,
  colSpan = 1,
  rowSpan = 1,
  loading = false,
  error,
  actions,
  refreshable = false,
  onRefresh,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const handleRefresh = async () => {
    if (onRefresh && !isRefreshing) {
      setIsRefreshing(true);
      await onRefresh();
      setIsRefreshing(false);
    }
  };
  
  const getColSpanClass = () => {
    switch (colSpan) {
      case 2:
        return 'col-span-1 md:col-span-2';
      case 3:
        return 'col-span-1 md:col-span-2 lg:col-span-3';
      case 4:
        return 'col-span-1 md:col-span-2 lg:col-span-4';
      case 6:
        return 'col-span-1 md:col-span-3 lg:col-span-6';
      case 12:
        return 'col-span-1 md:col-span-6 lg:col-span-12';
      default:
        return 'col-span-1';
    }
  };
  
  const getRowSpanClass = () => {
    switch (rowSpan) {
      case 2:
        return 'row-span-2';
      case 3:
        return 'row-span-3';
      case 4:
        return 'row-span-4';
      default:
        return 'row-span-1';
    }
  };
  
  return (
    <Card className={cn(
      'h-fit',
      getColSpanClass(),
      getRowSpanClass(),
      className
    )}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle size="sm">{title}</CardTitle>
          
          <div className="flex items-center space-x-2">
            {refreshable && (
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={cn('w-4 h-4', {
                  'animate-spin': isRefreshing
                })} />
              </button>
            )}
            
            {actions}
            
            <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-8 text-red-500">
            <div className="text-center">
              <AlertCircle className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">{error}</p>
            </div>
          </div>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  );
};

// Analytics Widget Component
interface AnalyticsWidgetProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period?: string;
  };
  chart?: React.ReactNode;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  className?: string;
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
}

export const AnalyticsWidget: React.FC<AnalyticsWidgetProps> = ({
  title,
  value,
  change,
  chart,
  icon,
  color = 'blue',
  className,
  trend,
  subtitle,
}) => {
  const getColorStyles = () => {
    switch (color) {
      case 'green':
        return 'bg-green-50 text-green-600 border-green-200';
      case 'yellow':
        return 'bg-yellow-50 text-yellow-600 border-yellow-200';
      case 'red':
        return 'bg-red-50 text-red-600 border-red-200';
      case 'purple':
        return 'bg-purple-50 text-purple-600 border-purple-200';
      case 'gray':
        return 'bg-gray-50 text-gray-600 border-gray-200';
      default:
        return 'bg-blue-50 text-blue-600 border-blue-200';
    }
  };
  
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };
  
  return (
    <Card className={cn('hover:shadow-md transition-shadow', className)}>
      <CardContent>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <p className="text-sm font-medium text-gray-600">{title}</p>
              {getTrendIcon()}
            </div>
            
            <div className="flex items-baseline space-x-2">
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              
              {change && (
                <div className={cn(
                  'flex items-center space-x-1 text-sm',
                  change.type === 'increase' ? 'text-green-600' : 'text-red-600'
                )}>
                  {change.type === 'increase' ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  <span>{Math.abs(change.value)}%</span>
                </div>
              )}
            </div>
            
            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            )}
            
            {change?.period && (
              <p className="text-xs text-gray-400 mt-1">
                vs {change.period}
              </p>
            )}
          </div>
          
          {icon && (
            <div className={cn('p-2 rounded-lg border', getColorStyles())}>
              {icon}
            </div>
          )}
        </div>
        
        {chart && (
          <div className="mt-4">
            {chart}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Quick Actions Widget Component
interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray';
  disabled?: boolean;
  badge?: string | number;
}

interface QuickActionsWidgetProps {
  title?: string;
  actions: QuickAction[];
  className?: string;
  layout?: 'grid' | 'list';
}

export const QuickActionsWidget: React.FC<QuickActionsWidgetProps> = ({
  title = 'Quick Actions',
  actions,
  className,
  layout = 'grid',
}) => {
  const getActionColorStyles = (color?: string) => {
    switch (color) {
      case 'green':
        return 'bg-green-50 text-green-600 hover:bg-green-100';
      case 'yellow':
        return 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100';
      case 'red':
        return 'bg-red-50 text-red-600 hover:bg-red-100';
      case 'purple':
        return 'bg-purple-50 text-purple-600 hover:bg-purple-100';
      case 'gray':
        return 'bg-gray-50 text-gray-600 hover:bg-gray-100';
      default:
        return 'bg-blue-50 text-blue-600 hover:bg-blue-100';
    }
  };
  
  return (
    <DashboardWidget title={title} className={className}>
      <div className={cn(
        layout === 'grid'
          ? 'grid grid-cols-2 gap-3'
          : 'space-y-2'
      )}>
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            disabled={action.disabled}
            className={cn(
              'relative p-4 rounded-lg transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed',
              getActionColorStyles(action.color),
              layout === 'list' && 'flex items-center space-x-3'
            )}
          >
            {action.badge && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[1.25rem] h-5 flex items-center justify-center px-1">
                {action.badge}
              </div>
            )}
            
            <div className={cn(
              layout === 'grid'
                ? 'flex flex-col items-center space-y-2 text-center'
                : 'flex items-center space-x-3'
            )}>
              <div className={cn(
                layout === 'grid' ? 'w-8 h-8' : 'w-6 h-6 flex-shrink-0'
              )}>
                {action.icon}
              </div>
              
              <span className={cn(
                'font-medium',
                layout === 'grid' ? 'text-sm' : 'text-base'
              )}>
                {action.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </DashboardWidget>
  );
};

// Recent Activity Widget Component
interface ActivityItem {
  id: string;
  type: 'course' | 'assignment' | 'message' | 'achievement' | 'system';
  title: string;
  description: string;
  timestamp: Date;
  user?: {
    name: string;
    avatar?: string;
  };
  metadata?: Record<string, any>;
}

interface RecentActivityWidgetProps {
  title?: string;
  activities: ActivityItem[];
  className?: string;
  maxItems?: number;
  showViewAll?: boolean;
  onViewAll?: () => void;
}

export const RecentActivityWidget: React.FC<RecentActivityWidgetProps> = ({
  title = 'Recent Activity',
  activities,
  className,
  maxItems = 5,
  showViewAll = true,
  onViewAll,
}) => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'course':
        return <BookOpen className="w-4 h-4 text-blue-500" />;
      case 'assignment':
        return <FileText className="w-4 h-4 text-green-500" />;
      case 'message':
        return <MessageSquare className="w-4 h-4 text-purple-500" />;
      case 'achievement':
        return <Award className="w-4 h-4 text-yellow-500" />;
      case 'system':
        return <Settings className="w-4 h-4 text-gray-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };
  
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };
  
  const displayedActivities = activities.slice(0, maxItems);
  
  return (
    <DashboardWidget title={title} className={className}>
      <div className="space-y-4">
        {displayedActivities.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Activity className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">No recent activity</p>
          </div>
        ) : (
          displayedActivities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                {activity.user?.avatar ? (
                  <img
                    src={activity.user.avatar}
                    alt={activity.user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    {getActivityIcon(activity.type)}
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {activity.title}
                  </h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                    {formatTimestamp(activity.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                  {activity.description}
                </p>
                
                {activity.user && (
                  <p className="text-xs text-gray-500 mt-1">
                    by {activity.user.name}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
        
        {showViewAll && activities.length > maxItems && (
          <button
            onClick={onViewAll}
            className="w-full text-center py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            View all activity
          </button>
        )}
      </div>
    </DashboardWidget>
  );
};

// Progress Overview Widget Component
interface ProgressItem {
  id: string;
  label: string;
  current: number;
  total: number;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}

interface ProgressOverviewWidgetProps {
  title?: string;
  items: ProgressItem[];
  className?: string;
  showPercentage?: boolean;
}

export const ProgressOverviewWidget: React.FC<ProgressOverviewWidgetProps> = ({
  title = 'Progress Overview',
  items,
  className,
  showPercentage = true,
}) => {
  const getProgressColor = (color?: string) => {
    switch (color) {
      case 'green':
        return 'bg-green-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'red':
        return 'bg-red-500';
      case 'purple':
        return 'bg-purple-500';
      default:
        return 'bg-blue-500';
    }
  };
  
  return (
    <DashboardWidget title={title} className={className}>
      <div className="space-y-4">
        {items.map((item) => {
          const percentage = Math.round((item.current / item.total) * 100);
          
          return (
            <div key={item.id}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {item.label}
                </span>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>{item.current}/{item.total}</span>
                  {showPercentage && (
                    <span className="text-gray-500">({percentage}%)</span>
                  )}
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    getProgressColor(item.color)
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </DashboardWidget>
  );
};

// Calendar Widget Component
interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  type: 'assignment' | 'exam' | 'lecture' | 'meeting' | 'deadline';
  color?: string;
}

interface CalendarWidgetProps {
  title?: string;
  events: CalendarEvent[];
  className?: string;
  maxEvents?: number;
  onEventClick?: (event: CalendarEvent) => void;
  onViewCalendar?: () => void;
}

export const CalendarWidget: React.FC<CalendarWidgetProps> = ({
  title = 'Upcoming Events',
  events,
  className,
  maxEvents = 5,
  onEventClick,
  onViewCalendar,
}) => {
  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'assignment':
        return 'bg-blue-100 text-blue-800';
      case 'exam':
        return 'bg-red-100 text-red-800';
      case 'lecture':
        return 'bg-green-100 text-green-800';
      case 'meeting':
        return 'bg-purple-100 text-purple-800';
      case 'deadline':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const formatEventDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
    }
  };
  
  const sortedEvents = events
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, maxEvents);
  
  return (
    <DashboardWidget title={title} className={className}>
      <div className="space-y-3">
        {sortedEvents.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <CalendarIcon className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm">No upcoming events</p>
          </div>
        ) : (
          sortedEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => onEventClick?.(event)}
            >
              <div className="flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-blue-500" style={{
                  backgroundColor: event.color || '#3B82F6'
                }} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {event.title}
                </h4>
                
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-gray-500">
                    {formatEventDate(event.date)}
                  </span>
                  
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    getEventTypeColor(event.type)
                  )}>
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </span>
                </div>
              </div>
              
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          ))
        )}
        
        {onViewCalendar && (
          <button
            onClick={onViewCalendar}
            className="w-full text-center py-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors border-t border-gray-100 mt-4 pt-4"
          >
            View full calendar
          </button>
        )}
      </div>
    </DashboardWidget>
  );
};

// Performance Metrics Widget Component
interface PerformanceMetric {
  id: string;
  label: string;
  value: number;
  target?: number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}

interface PerformanceMetricsWidgetProps {
  title?: string;
  metrics: PerformanceMetric[];
  className?: string;
  layout?: 'grid' | 'list';
}

export const PerformanceMetricsWidget: React.FC<PerformanceMetricsWidgetProps> = ({
  title = 'Performance Metrics',
  metrics,
  className,
  layout = 'list',
}) => {
  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };
  
  const getMetricColor = (color?: string) => {
    switch (color) {
      case 'green':
        return 'text-green-600';
      case 'yellow':
        return 'text-yellow-600';
      case 'red':
        return 'text-red-600';
      case 'purple':
        return 'text-purple-600';
      default:
        return 'text-blue-600';
    }
  };
  
  return (
    <DashboardWidget title={title} className={className}>
      <div className={cn(
        layout === 'grid'
          ? 'grid grid-cols-2 gap-4'
          : 'space-y-4'
      )}>
        {metrics.map((metric) => {
          const percentage = metric.target
            ? Math.round((metric.value / metric.target) * 100)
            : null;
          
          return (
            <div key={metric.id} className={cn(
              layout === 'grid' ? 'text-center' : 'flex items-center justify-between'
            )}>
              <div className={cn(
                layout === 'grid' ? 'space-y-2' : 'flex-1'
              )}>
                <div className={cn(
                  'flex items-center',
                  layout === 'grid' ? 'justify-center space-x-1' : 'space-x-2'
                )}>
                  <span className="text-sm font-medium text-gray-700">
                    {metric.label}
                  </span>
                  {getTrendIcon(metric.trend)}
                </div>
                
                <div className={cn(
                  'flex items-baseline',
                  layout === 'grid' ? 'justify-center space-x-1' : 'space-x-2'
                )}>
                  <span className={cn(
                    'text-xl font-bold',
                    getMetricColor(metric.color)
                  )}>
                    {metric.value}
                  </span>
                  
                  {metric.unit && (
                    <span className="text-sm text-gray-500">
                      {metric.unit}
                    </span>
                  )}
                  
                  {metric.target && (
                    <span className="text-sm text-gray-500">
                      / {metric.target}
                    </span>
                  )}
                </div>
                
                {percentage !== null && (
                  <div className={cn(
                    layout === 'grid' ? 'w-full' : 'w-24'
                  )}>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={cn(
                          'h-1.5 rounded-full transition-all',
                          {
                            'bg-green-500': percentage >= 100,
                            'bg-yellow-500': percentage >= 75 && percentage < 100,
                            'bg-red-500': percentage < 75,
                          }
                        )}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardWidget>
  );
};

export {
  DashboardGrid,
  DashboardWidget,
  AnalyticsWidget,
  QuickActionsWidget,
  RecentActivityWidget,
  ProgressOverviewWidget,
  CalendarWidget,
  PerformanceMetricsWidget,
};
export type {
  DashboardProps,
  DashboardGridProps,
  DashboardWidgetProps,
  AnalyticsWidgetProps,
  QuickActionsWidgetProps,
  RecentActivityWidgetProps,
  ProgressOverviewWidgetProps,
  CalendarWidgetProps,
  PerformanceMetricsWidgetProps,
  QuickAction,
  ActivityItem,
  ProgressItem,
  CalendarEvent,
  PerformanceMetric,
};