import React from 'react';
import { cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  ScatterChart,
  Scatter,
  ComposedChart,
  ReferenceLine,
} from 'recharts';

// Common Chart Props
interface BaseChartProps {
  data: any[];
  width?: number;
  height?: number;
  className?: string;
  loading?: boolean;
  error?: string;
  title?: string;
  subtitle?: string;
  showGrid?: boolean;
  showTooltip?: boolean;
  showLegend?: boolean;
  colors?: string[];
}

// Default colors for charts
const DEFAULT_COLORS = [
  '#3B82F6', // blue-500
  '#10B981', // emerald-500
  '#F59E0B', // amber-500
  '#EF4444', // red-500
  '#8B5CF6', // violet-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
  '#F97316', // orange-500
  '#EC4899', // pink-500
  '#6B7280', // gray-500
];

// Chart Container
interface ChartContainerProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  loading?: boolean;
  error?: string;
  height?: number;
}

const ChartContainer: React.FC<ChartContainerProps> = ({
  children,
  title,
  subtitle,
  className,
  loading = false,
  error,
  height = 300,
}) => {
  if (loading) {
    return (
      <div className={cn('bg-white rounded-lg border border-gray-200 p-6', className)}>
        {(title || subtitle) && (
          <div className="mb-4">
            {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
        )}
        <div className="flex items-center justify-center" style={{ height }}>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className={cn('bg-white rounded-lg border border-gray-200 p-6', className)}>
        {(title || subtitle) && (
          <div className="mb-4">
            {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
        )}
        <div className="flex items-center justify-center text-red-600" style={{ height }}>
          <p>{error}</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={cn('bg-white rounded-lg border border-gray-200 p-6', className)}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      )}
      <div style={{ height }}>
        {children}
      </div>
    </div>
  );
};

// Line Chart Component
interface LineChartProps extends BaseChartProps {
  xKey: string;
  lines: Array<{
    key: string;
    name?: string;
    color?: string;
    strokeWidth?: number;
    strokeDasharray?: string;
  }>;
  smooth?: boolean;
}

const CustomLineChart: React.FC<LineChartProps> = ({
  data,
  xKey,
  lines,
  width,
  height = 300,
  className,
  loading = false,
  error,
  title,
  subtitle,
  showGrid = true,
  showTooltip = true,
  showLegend = true,
  colors = DEFAULT_COLORS,
  smooth = false,
}) => {
  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      className={className}
      loading={loading}
      error={error}
      height={height}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />}
          <XAxis dataKey={xKey} stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
          )}
          {showLegend && <Legend />}
          {lines.map((line, index) => (
            <Line
              key={line.key}
              type={smooth ? 'monotone' : 'linear'}
              dataKey={line.key}
              name={line.name || line.key}
              stroke={line.color || colors[index % colors.length]}
              strokeWidth={line.strokeWidth || 2}
              strokeDasharray={line.strokeDasharray}
              dot={{ fill: line.color || colors[index % colors.length], strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: line.color || colors[index % colors.length], strokeWidth: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

// Area Chart Component
interface AreaChartProps extends BaseChartProps {
  xKey: string;
  areas: Array<{
    key: string;
    name?: string;
    color?: string;
    fillOpacity?: number;
  }>;
  stacked?: boolean;
}

const CustomAreaChart: React.FC<AreaChartProps> = ({
  data,
  xKey,
  areas,
  width,
  height = 300,
  className,
  loading = false,
  error,
  title,
  subtitle,
  showGrid = true,
  showTooltip = true,
  showLegend = true,
  colors = DEFAULT_COLORS,
  stacked = false,
}) => {
  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      className={className}
      loading={loading}
      error={error}
      height={height}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />}
          <XAxis dataKey={xKey} stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
          )}
          {showLegend && <Legend />}
          {areas.map((area, index) => (
            <Area
              key={area.key}
              type="monotone"
              dataKey={area.key}
              name={area.name || area.key}
              stackId={stacked ? '1' : undefined}
              stroke={area.color || colors[index % colors.length]}
              fill={area.color || colors[index % colors.length]}
              fillOpacity={area.fillOpacity || 0.6}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

// Bar Chart Component
interface BarChartProps extends BaseChartProps {
  xKey: string;
  bars: Array<{
    key: string;
    name?: string;
    color?: string;
  }>;
  horizontal?: boolean;
  stacked?: boolean;
}

const CustomBarChart: React.FC<BarChartProps> = ({
  data,
  xKey,
  bars,
  width,
  height = 300,
  className,
  loading = false,
  error,
  title,
  subtitle,
  showGrid = true,
  showTooltip = true,
  showLegend = true,
  colors = DEFAULT_COLORS,
  horizontal = false,
  stacked = false,
}) => {
  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      className={className}
      loading={loading}
      error={error}
      height={height}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout={horizontal ? 'horizontal' : 'vertical'}>
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />}
          {horizontal ? (
            <>
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis type="category" dataKey={xKey} stroke="#6b7280" fontSize={12} />
            </>
          ) : (
            <>
              <XAxis dataKey={xKey} stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
            </>
          )}
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
          )}
          {showLegend && <Legend />}
          {bars.map((bar, index) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              name={bar.name || bar.key}
              stackId={stacked ? '1' : undefined}
              fill={bar.color || colors[index % colors.length]}
              radius={[2, 2, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

// Pie Chart Component
interface PieChartProps extends BaseChartProps {
  dataKey: string;
  nameKey: string;
  innerRadius?: number;
  outerRadius?: number;
  showLabels?: boolean;
  labelPosition?: 'inside' | 'outside';
}

const CustomPieChart: React.FC<PieChartProps> = ({
  data,
  dataKey,
  nameKey,
  width,
  height = 300,
  className,
  loading = false,
  error,
  title,
  subtitle,
  showTooltip = true,
  showLegend = true,
  colors = DEFAULT_COLORS,
  innerRadius = 0,
  outerRadius = 80,
  showLabels = true,
  labelPosition = 'outside',
}) => {
  const renderLabel = (entry: any) => {
    if (!showLabels) return null;
    return `${entry[nameKey]}: ${entry[dataKey]}`;
  };
  
  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      className={className}
      loading={loading}
      error={error}
      height={height}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={labelPosition === 'outside'}
            label={labelPosition === 'outside' ? renderLabel : false}
            outerRadius={outerRadius}
            innerRadius={innerRadius}
            fill="#8884d8"
            dataKey={dataKey}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
          )}
          {showLegend && <Legend />}
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

// Donut Chart Component
interface DonutChartProps extends Omit<PieChartProps, 'innerRadius'> {
  centerContent?: React.ReactNode;
}

const DonutChart: React.FC<DonutChartProps> = ({
  centerContent,
  ...props
}) => {
  return (
    <div className="relative">
      <CustomPieChart {...props} innerRadius={60} />
      {centerContent && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            {centerContent}
          </div>
        </div>
      )}
    </div>
  );
};

// Radial Bar Chart Component
interface RadialBarChartProps extends BaseChartProps {
  dataKey: string;
  nameKey: string;
  innerRadius?: number;
  outerRadius?: number;
}

const CustomRadialBarChart: React.FC<RadialBarChartProps> = ({
  data,
  dataKey,
  nameKey,
  width,
  height = 300,
  className,
  loading = false,
  error,
  title,
  subtitle,
  showTooltip = true,
  showLegend = true,
  colors = DEFAULT_COLORS,
  innerRadius = 20,
  outerRadius = 80,
}) => {
  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      className={className}
      loading={loading}
      error={error}
      height={height}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart cx="50%" cy="50%" innerRadius={innerRadius} outerRadius={outerRadius} data={data}>
          <RadialBar
            dataKey={dataKey}
            cornerRadius={4}
            fill={colors[0]}
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
          )}
          {showLegend && <Legend />}
        </RadialBarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

// Progress Chart Component
interface ProgressChartProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  showValue?: boolean;
  className?: string;
  title?: string;
  subtitle?: string;
}

const ProgressChart: React.FC<ProgressChartProps> = ({
  value,
  max = 100,
  size = 'md',
  color = '#3B82F6',
  showValue = true,
  className,
  title,
  subtitle,
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const sizeClasses = {
    sm: { container: 'w-16 h-16', stroke: '4' },
    md: { container: 'w-24 h-24', stroke: '6' },
    lg: { container: 'w-32 h-32', stroke: '8' },
  };
  
  const { container, stroke } = sizeClasses[size];
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className={cn('flex flex-col items-center', className)}>
      {(title || subtitle) && (
        <div className="text-center mb-4">
          {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      )}
      
      <div className={cn('relative', container)}>
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth={stroke}
            fill="none"
          />
          
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-in-out"
          />
        </svg>
        
        {showValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-semibold text-gray-900">
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

// Metric Card Component
interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
    period?: string;
  };
  icon?: React.ReactNode;
  color?: string;
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  color = '#3B82F6',
  className,
}) => {
  return (
    <div className={cn('bg-white rounded-lg border border-gray-200 p-6', className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          
          {change && (
            <div className="flex items-center mt-2">
              <span
                className={cn('text-sm font-medium', {
                  'text-green-600': change.type === 'increase',
                  'text-red-600': change.type === 'decrease',
                })}
              >
                {change.type === 'increase' ? '+' : '-'}{Math.abs(change.value)}%
              </span>
              {change.period && (
                <span className="text-sm text-gray-500 ml-1">
                  {change.period}
                </span>
              )}
            </div>
          )}
        </div>
        
        {icon && (
          <div
            className="p-3 rounded-full"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};

// Chart Grid Component
interface ChartGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ChartGrid: React.FC<ChartGridProps> = ({
  children,
  columns = 2,
  gap = 'md',
  className,
}) => {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 lg:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };
  
  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };
  
  return (
    <div className={cn('grid', columnClasses[columns], gapClasses[gap], className)}>
      {children}
    </div>
  );
};

export {
  ChartContainer,
  CustomLineChart as LineChart,
  CustomAreaChart as AreaChart,
  CustomBarChart as BarChart,
  CustomPieChart as PieChart,
  DonutChart,
  CustomRadialBarChart as RadialBarChart,
  ProgressChart,
  MetricCard,
  ChartGrid,
  DEFAULT_COLORS,
};
export type {
  BaseChartProps,
  ChartContainerProps,
  LineChartProps,
  AreaChartProps,
  BarChartProps,
  PieChartProps,
  DonutChartProps,
  RadialBarChartProps,
  ProgressChartProps,
  MetricCardProps,
  ChartGridProps,
};