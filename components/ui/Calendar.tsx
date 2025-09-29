import React, { useState, useCallback, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users } from 'lucide-react';

// Date utilities
const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const getDaysInMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

const getFirstDayOfMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

const formatDate = (date: Date, format: string = 'YYYY-MM-DD'): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day);
};

// Event interface
interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end?: Date;
  description?: string;
  location?: string;
  attendees?: string[];
  color?: string;
  type?: 'class' | 'assignment' | 'exam' | 'meeting' | 'other';
  allDay?: boolean;
}

// Base Calendar Props
interface BaseCalendarProps {
  className?: string;
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
  events?: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];
  highlightedDates?: Date[];
}

// Calendar Header Component
interface CalendarHeaderProps {
  currentDate: Date;
  onPrevious: () => void;
  onNext: () => void;
  onMonthSelect?: (month: number) => void;
  onYearSelect?: (year: number) => void;
  view: 'month' | 'week' | 'day';
  onViewChange?: (view: 'month' | 'week' | 'day') => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onPrevious,
  onNext,
  onMonthSelect,
  onYearSelect,
  view,
  onViewChange,
}) => {
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  
  const getHeaderTitle = () => {
    switch (view) {
      case 'day':
        return formatDate(currentDate, 'DD MMMM YYYY');
      case 'week':
        const weekStart = new Date(currentDate);
        weekStart.setDate(currentDate.getDate() - currentDate.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        return `${formatDate(weekStart, 'DD MMM')} - ${formatDate(weekEnd, 'DD MMM YYYY')}`;
      default:
        return `${MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
  };
  
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onPrevious}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <div className="relative">
          <button
            onClick={() => setShowMonthPicker(!showMonthPicker)}
            className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors"
          >
            {getHeaderTitle()}
          </button>
          
          {showMonthPicker && (
            <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-4">
              <div className="grid grid-cols-3 gap-2">
                {MONTHS.map((month, index) => (
                  <button
                    key={month}
                    onClick={() => {
                      onMonthSelect?.(index);
                      setShowMonthPicker(false);
                    }}
                    className={cn(
                      'px-3 py-2 text-sm rounded-md hover:bg-gray-100 transition-colors',
                      {
                        'bg-blue-100 text-blue-600': index === currentDate.getMonth(),
                      }
                    )}
                  >
                    {month.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <button
          onClick={onNext}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      
      {onViewChange && (
        <div className="flex items-center space-x-2">
          {(['month', 'week', 'day'] as const).map((viewOption) => (
            <button
              key={viewOption}
              onClick={() => onViewChange(viewOption)}
              className={cn(
                'px-3 py-2 text-sm font-medium rounded-md transition-colors',
                {
                  'bg-blue-100 text-blue-600': view === viewOption,
                  'text-gray-600 hover:text-gray-900 hover:bg-gray-100': view !== viewOption,
                }
              )}
            >
              {viewOption.charAt(0).toUpperCase() + viewOption.slice(1)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Month View Component
interface MonthViewProps extends BaseCalendarProps {
  currentDate: Date;
}

const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  selectedDate,
  onDateSelect,
  events = [],
  onEventClick,
  minDate,
  maxDate,
  disabledDates = [],
  highlightedDates = [],
  className,
}) => {
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);
  
  const days = useMemo(() => {
    const daysArray = [];
    
    // Previous month's trailing days
    for (let i = 0; i < firstDayOfMonth; i++) {
      const prevMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), -firstDayOfMonth + i + 1);
      daysArray.push({ date: prevMonthDate, isCurrentMonth: false });
    }
    
    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      daysArray.push({ date, isCurrentMonth: true });
    }
    
    // Next month's leading days
    const remainingDays = 42 - daysArray.length; // 6 weeks * 7 days
    for (let day = 1; day <= remainingDays; day++) {
      const nextMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, day);
      daysArray.push({ date: nextMonthDate, isCurrentMonth: false });
    }
    
    return daysArray;
  }, [currentDate, daysInMonth, firstDayOfMonth]);
  
  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(event.start, date));
  };
  
  const isDateDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return disabledDates.some(disabledDate => isSameDay(date, disabledDate));
  };
  
  const isDateHighlighted = (date: Date) => {
    return highlightedDates.some(highlightedDate => isSameDay(date, highlightedDate));
  };
  
  return (
    <div className={cn('bg-white rounded-lg border border-gray-200', className)}>
      {/* Days of week header */}
      <div className="grid grid-cols-7 border-b border-gray-200">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="p-3 text-center text-sm font-medium text-gray-500">
            {day}
          </div>
        ))}
      </div>
      
      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {days.map(({ date, isCurrentMonth }, index) => {
          const dayEvents = getEventsForDate(date);
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const isTodayDate = isToday(date);
          const isDisabled = isDateDisabled(date);
          const isHighlighted = isDateHighlighted(date);
          
          return (
            <div
              key={index}
              className={cn(
                'min-h-[120px] p-2 border-r border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors',
                {
                  'bg-gray-50': !isCurrentMonth,
                  'bg-blue-50': isSelected,
                  'bg-yellow-50': isHighlighted,
                  'cursor-not-allowed opacity-50': isDisabled,
                }
              )}
              onClick={() => {
                if (!isDisabled && onDateSelect) {
                  onDateSelect(date);
                }
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={cn(
                    'text-sm font-medium',
                    {
                      'text-gray-400': !isCurrentMonth,
                      'text-gray-900': isCurrentMonth,
                      'text-blue-600': isSelected,
                      'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center': isTodayDate,
                    }
                  )}
                >
                  {date.getDate()}
                </span>
              </div>
              
              {/* Events */}
              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick?.(event);
                    }}
                    className={cn(
                      'text-xs p-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity',
                      {
                        'bg-blue-100 text-blue-800': event.type === 'class',
                        'bg-green-100 text-green-800': event.type === 'assignment',
                        'bg-red-100 text-red-800': event.type === 'exam',
                        'bg-purple-100 text-purple-800': event.type === 'meeting',
                        'bg-gray-100 text-gray-800': !event.type || event.type === 'other',
                      }
                    )}
                    style={event.color ? { backgroundColor: `${event.color}20`, color: event.color } : {}}
                  >
                    {event.title}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-gray-500">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Week View Component
const WeekView: React.FC<MonthViewProps> = ({
  currentDate,
  selectedDate,
  onDateSelect,
  events = [],
  onEventClick,
  className,
}) => {
  const weekStart = useMemo(() => {
    const start = new Date(currentDate);
    start.setDate(currentDate.getDate() - currentDate.getDay());
    return start;
  }, [currentDate]);
  
  const weekDays = useMemo(() => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + i);
      days.push(day);
    }
    return days;
  }, [weekStart]);
  
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getEventsForDateAndHour = (date: Date, hour: number) => {
    return events.filter(event => {
      if (!isSameDay(event.start, date)) return false;
      const eventHour = event.start.getHours();
      return eventHour === hour;
    });
  };
  
  return (
    <div className={cn('bg-white rounded-lg border border-gray-200 overflow-hidden', className)}>
      {/* Week header */}
      <div className="grid grid-cols-8 border-b border-gray-200">
        <div className="p-3 border-r border-gray-200"></div>
        {weekDays.map((day) => (
          <div
            key={day.toISOString()}
            className={cn(
              'p-3 text-center border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors',
              {
                'bg-blue-50': selectedDate && isSameDay(day, selectedDate),
                'bg-yellow-50': isToday(day),
              }
            )}
            onClick={() => onDateSelect?.(day)}
          >
            <div className="text-sm font-medium text-gray-900">
              {DAYS_OF_WEEK[day.getDay()]}
            </div>
            <div
              className={cn(
                'text-lg font-semibold mt-1',
                {
                  'text-blue-600': selectedDate && isSameDay(day, selectedDate),
                  'text-yellow-600': isToday(day),
                  'text-gray-900': !selectedDate || !isSameDay(day, selectedDate),
                }
              )}
            >
              {day.getDate()}
            </div>
          </div>
        ))}
      </div>
      
      {/* Time slots */}
      <div className="max-h-96 overflow-y-auto">
        {hours.map((hour) => (
          <div key={hour} className="grid grid-cols-8 border-b border-gray-100">
            <div className="p-2 border-r border-gray-200 text-xs text-gray-500 text-right">
              {hour.toString().padStart(2, '0')}:00
            </div>
            {weekDays.map((day) => {
              const hourEvents = getEventsForDateAndHour(day, hour);
              return (
                <div
                  key={`${day.toISOString()}-${hour}`}
                  className="p-1 border-r border-gray-100 min-h-[60px] hover:bg-gray-50 transition-colors"
                >
                  {hourEvents.map((event) => (
                    <div
                      key={event.id}
                      onClick={() => onEventClick?.(event)}
                      className={cn(
                        'text-xs p-1 rounded mb-1 cursor-pointer hover:opacity-80 transition-opacity',
                        {
                          'bg-blue-100 text-blue-800': event.type === 'class',
                          'bg-green-100 text-green-800': event.type === 'assignment',
                          'bg-red-100 text-red-800': event.type === 'exam',
                          'bg-purple-100 text-purple-800': event.type === 'meeting',
                          'bg-gray-100 text-gray-800': !event.type || event.type === 'other',
                        }
                      )}
                      style={event.color ? { backgroundColor: `${event.color}20`, color: event.color } : {}}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

// Day View Component
const DayView: React.FC<MonthViewProps> = ({
  currentDate,
  events = [],
  onEventClick,
  className,
}) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getEventsForHour = (hour: number) => {
    return events.filter(event => {
      if (!isSameDay(event.start, currentDate)) return false;
      const eventHour = event.start.getHours();
      return eventHour === hour;
    });
  };
  
  return (
    <div className={cn('bg-white rounded-lg border border-gray-200', className)}>
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          {formatDate(currentDate, 'DD MMMM YYYY')}
        </h3>
        <p className="text-sm text-gray-600">
          {DAYS_OF_WEEK[currentDate.getDay()]}
        </p>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {hours.map((hour) => {
          const hourEvents = getEventsForHour(hour);
          return (
            <div key={hour} className="flex border-b border-gray-100">
              <div className="w-20 p-3 border-r border-gray-200 text-sm text-gray-500 text-right">
                {hour.toString().padStart(2, '0')}:00
              </div>
              <div className="flex-1 p-3 min-h-[80px] hover:bg-gray-50 transition-colors">
                {hourEvents.map((event) => (
                  <div
                    key={event.id}
                    onClick={() => onEventClick?.(event)}
                    className={cn(
                      'p-3 rounded-lg mb-2 cursor-pointer hover:opacity-80 transition-opacity',
                      {
                        'bg-blue-100 border-l-4 border-blue-500': event.type === 'class',
                        'bg-green-100 border-l-4 border-green-500': event.type === 'assignment',
                        'bg-red-100 border-l-4 border-red-500': event.type === 'exam',
                        'bg-purple-100 border-l-4 border-purple-500': event.type === 'meeting',
                        'bg-gray-100 border-l-4 border-gray-500': !event.type || event.type === 'other',
                      }
                    )}
                    style={event.color ? { backgroundColor: `${event.color}20`, borderLeftColor: event.color } : {}}
                  >
                    <div className="font-medium text-gray-900">{event.title}</div>
                    {event.description && (
                      <div className="text-sm text-gray-600 mt-1">{event.description}</div>
                    )}
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      {event.location && (
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </div>
                      )}
                      {event.attendees && event.attendees.length > 0 && (
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{event.attendees.length} attendees</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Main Calendar Component
interface CalendarProps extends BaseCalendarProps {
  view?: 'month' | 'week' | 'day';
  onViewChange?: (view: 'month' | 'week' | 'day') => void;
  showHeader?: boolean;
}

const Calendar: React.FC<CalendarProps> = ({
  className,
  selectedDate,
  onDateSelect,
  events = [],
  onEventClick,
  minDate,
  maxDate,
  disabledDates = [],
  highlightedDates = [],
  view = 'month',
  onViewChange,
  showHeader = true,
}) => {
  const [currentDate, setCurrentDate] = useState(selectedDate || new Date());
  const [currentView, setCurrentView] = useState(view);
  
  const handlePrevious = useCallback(() => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      switch (currentView) {
        case 'day':
          newDate.setDate(prev.getDate() - 1);
          break;
        case 'week':
          newDate.setDate(prev.getDate() - 7);
          break;
        default:
          newDate.setMonth(prev.getMonth() - 1);
      }
      return newDate;
    });
  }, [currentView]);
  
  const handleNext = useCallback(() => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      switch (currentView) {
        case 'day':
          newDate.setDate(prev.getDate() + 1);
          break;
        case 'week':
          newDate.setDate(prev.getDate() + 7);
          break;
        default:
          newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  }, [currentView]);
  
  const handleMonthSelect = useCallback((month: number) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(month);
      return newDate;
    });
  }, []);
  
  const handleViewChange = useCallback((newView: 'month' | 'week' | 'day') => {
    setCurrentView(newView);
    onViewChange?.(newView);
  }, [onViewChange]);
  
  const renderCalendarView = () => {
    const commonProps = {
      currentDate,
      selectedDate,
      onDateSelect,
      events,
      onEventClick,
      minDate,
      maxDate,
      disabledDates,
      highlightedDates,
    };
    
    switch (currentView) {
      case 'week':
        return <WeekView {...commonProps} />;
      case 'day':
        return <DayView {...commonProps} />;
      default:
        return <MonthView {...commonProps} />;
    }
  };
  
  return (
    <div className={cn('space-y-4', className)}>
      {showHeader && (
        <CalendarHeader
          currentDate={currentDate}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onMonthSelect={handleMonthSelect}
          view={currentView}
          onViewChange={handleViewChange}
        />
      )}
      {renderCalendarView()}
    </div>
  );
};

// Date Picker Component
interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  format?: string;
}

const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'Select date',
  className,
  disabled = false,
  minDate,
  maxDate,
  format = 'DD/MM/YYYY',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(value);
  
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    onChange?.(date);
    setIsOpen(false);
  };
  
  const displayValue = selectedDate ? formatDate(selectedDate, format) : placeholder;
  
  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'w-full px-3 py-2 text-left border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
          {
            'bg-gray-100 cursor-not-allowed': disabled,
            'bg-white hover:border-gray-400': !disabled,
            'text-gray-500': !selectedDate,
            'text-gray-900': selectedDate,
          }
        )}
      >
        <div className="flex items-center justify-between">
          <span>{displayValue}</span>
          <CalendarIcon className="w-4 h-4 text-gray-400" />
        </div>
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg">
          <Calendar
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            minDate={minDate}
            maxDate={maxDate}
            showHeader={true}
            className="w-80"
          />
        </div>
      )}
    </div>
  );
};

// Event Card Component
interface EventCardProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  className?: string;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  onClick,
  className,
}) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };
  
  return (
    <div
      onClick={() => onClick?.(event)}
      className={cn(
        'p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow',
        {
          'border-blue-200 bg-blue-50': event.type === 'class',
          'border-green-200 bg-green-50': event.type === 'assignment',
          'border-red-200 bg-red-50': event.type === 'exam',
          'border-purple-200 bg-purple-50': event.type === 'meeting',
          'border-gray-200 bg-gray-50': !event.type || event.type === 'other',
        },
        className
      )}
      style={event.color ? { borderColor: `${event.color}40`, backgroundColor: `${event.color}10` } : {}}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{event.title}</h4>
          {event.description && (
            <p className="text-sm text-gray-600 mt-1">{event.description}</p>
          )}
        </div>
        
        <div
          className={cn(
            'px-2 py-1 text-xs font-medium rounded-full',
            {
              'bg-blue-100 text-blue-800': event.type === 'class',
              'bg-green-100 text-green-800': event.type === 'assignment',
              'bg-red-100 text-red-800': event.type === 'exam',
              'bg-purple-100 text-purple-800': event.type === 'meeting',
              'bg-gray-100 text-gray-800': !event.type || event.type === 'other',
            }
          )}
        >
          {event.type || 'Event'}
        </div>
      </div>
      
      <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <Clock className="w-4 h-4" />
          <span>
            {formatTime(event.start)}
            {event.end && ` - ${formatTime(event.end)}`}
          </span>
        </div>
        
        {event.location && (
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{event.location}</span>
          </div>
        )}
        
        {event.attendees && event.attendees.length > 0 && (
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{event.attendees.length}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export {
  Calendar,
  DatePicker,
  EventCard,
  MonthView,
  WeekView,
  DayView,
  CalendarHeader,
};
export type {
  CalendarEvent,
  BaseCalendarProps,
  CalendarProps,
  DatePickerProps,
  EventCardProps,
};