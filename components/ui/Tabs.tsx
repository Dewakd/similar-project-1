import React from 'react';
import { cn } from '@/lib/utils';

// Tabs Context
interface TabsContextValue {
  activeTab: string;
  setActiveTab: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
  variant: 'default' | 'pills' | 'underline' | 'cards';
  size: 'sm' | 'md' | 'lg';
}

const TabsContext = React.createContext<TabsContextValue | undefined>(undefined);

const useTabs = () => {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error('useTabs must be used within a Tabs component');
  }
  return context;
};

// Main Tabs Component
interface TabsProps {
  children: React.ReactNode;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'default' | 'pills' | 'underline' | 'cards';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  children,
  defaultValue,
  value,
  onValueChange,
  orientation = 'horizontal',
  variant = 'default',
  size = 'md',
  className,
}) => {
  const [activeTab, setActiveTab] = React.useState(value || defaultValue || '');
  
  React.useEffect(() => {
    if (value !== undefined) {
      setActiveTab(value);
    }
  }, [value]);
  
  const handleTabChange = (newValue: string) => {
    if (value === undefined) {
      setActiveTab(newValue);
    }
    onValueChange?.(newValue);
  };
  
  return (
    <TabsContext.Provider
      value={{
        activeTab: value || activeTab,
        setActiveTab: handleTabChange,
        orientation,
        variant,
        size,
      }}
    >
      <div
        className={cn(
          {
            'flex flex-col': orientation === 'horizontal',
            'flex flex-row': orientation === 'vertical',
          },
          className
        )}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
};

// Tabs List Component
interface TabsListProps {
  children: React.ReactNode;
  className?: string;
}

const TabsList: React.FC<TabsListProps> = ({ children, className }) => {
  const { orientation, variant, size } = useTabs();
  
  return (
    <div
      className={cn(
        'flex',
        {
          // Orientation
          'flex-row': orientation === 'horizontal',
          'flex-col': orientation === 'vertical',
          
          // Variant styles
          'border-b border-gray-200': variant === 'default' && orientation === 'horizontal',
          'border-r border-gray-200': variant === 'default' && orientation === 'vertical',
          'bg-gray-100 p-1 rounded-lg': variant === 'pills',
          'border-b border-gray-200': variant === 'underline' && orientation === 'horizontal',
          'border-r border-gray-200': variant === 'underline' && orientation === 'vertical',
          'bg-white border border-gray-200 rounded-lg overflow-hidden': variant === 'cards',
          
          // Size spacing
          'gap-1': size === 'sm',
          'gap-2': size === 'md',
          'gap-3': size === 'lg',
        },
        className
      )}
      role="tablist"
      aria-orientation={orientation}
    >
      {children}
    </div>
  );
};

// Tab Trigger Component
interface TabsTriggerProps {
  children: React.ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

const TabsTrigger: React.FC<TabsTriggerProps> = ({
  children,
  value,
  disabled = false,
  className,
  icon,
  badge,
}) => {
  const { activeTab, setActiveTab, orientation, variant, size } = useTabs();
  const isActive = activeTab === value;
  
  const handleClick = () => {
    if (!disabled) {
      setActiveTab(value);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };
  
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={`tabpanel-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        {
          // Size
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-4 py-2 text-sm': size === 'md',
          'px-6 py-3 text-base': size === 'lg',
          
          // Variant styles - Default
          'text-gray-600 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-300': 
            variant === 'default' && !isActive,
          'text-blue-600 border-b-2 border-blue-600': 
            variant === 'default' && isActive,
          
          // Variant styles - Pills
          'text-gray-600 hover:text-gray-900 hover:bg-white rounded-md': 
            variant === 'pills' && !isActive,
          'text-blue-600 bg-white shadow-sm rounded-md': 
            variant === 'pills' && isActive,
          
          // Variant styles - Underline
          'text-gray-600 hover:text-gray-900 relative': 
            variant === 'underline' && !isActive,
          'text-blue-600 relative': 
            variant === 'underline' && isActive,
          
          // Variant styles - Cards
          'text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-r border-gray-200 last:border-r-0': 
            variant === 'cards' && !isActive && orientation === 'horizontal',
          'text-blue-600 bg-blue-50 border-r border-gray-200 last:border-r-0': 
            variant === 'cards' && isActive && orientation === 'horizontal',
          'text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-b border-gray-200 last:border-b-0': 
            variant === 'cards' && !isActive && orientation === 'vertical',
          'text-blue-600 bg-blue-50 border-b border-gray-200 last:border-b-0': 
            variant === 'cards' && isActive && orientation === 'vertical',
        },
        className
      )}
    >
      {icon && (
        <span className={cn(
          {
            'w-4 h-4': size === 'sm',
            'w-5 h-5': size === 'md',
            'w-6 h-6': size === 'lg',
          }
        )}>
          {icon}
        </span>
      )}
      
      {children}
      
      {badge && (
        <span className="ml-1">
          {badge}
        </span>
      )}
      
      {/* Underline variant active indicator */}
      {variant === 'underline' && isActive && (
        <span
          className={cn(
            'absolute bg-blue-600',
            {
              'bottom-0 left-0 right-0 h-0.5': orientation === 'horizontal',
              'top-0 bottom-0 right-0 w-0.5': orientation === 'vertical',
            }
          )}
        />
      )}
    </button>
  );
};

// Tab Content Component
interface TabsContentProps {
  children: React.ReactNode;
  value: string;
  className?: string;
  forceMount?: boolean;
}

const TabsContent: React.FC<TabsContentProps> = ({
  children,
  value,
  className,
  forceMount = false,
}) => {
  const { activeTab } = useTabs();
  const isActive = activeTab === value;
  
  if (!isActive && !forceMount) {
    return null;
  }
  
  return (
    <div
      role="tabpanel"
      id={`tabpanel-${value}`}
      aria-labelledby={`tab-${value}`}
      className={cn(
        'focus:outline-none',
        {
          'animate-in fade-in-50 duration-200': isActive,
          'hidden': !isActive && forceMount,
        },
        className
      )}
      tabIndex={0}
    >
      {children}
    </div>
  );
};

// Scrollable Tabs Component
interface ScrollableTabsProps extends TabsProps {
  scrollButtons?: boolean;
}

const ScrollableTabs: React.FC<ScrollableTabsProps> = ({
  scrollButtons = true,
  children,
  ...props
}) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);
  
  const checkScroll = React.useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  }, []);
  
  React.useEffect(() => {
    checkScroll();
    const handleResize = () => checkScroll();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [checkScroll]);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      const newScrollLeft = scrollRef.current.scrollLeft + 
        (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };
  
  return (
    <Tabs {...props}>
      <div className="relative">
        {scrollButtons && canScrollLeft && (
          <button
            type="button"
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-10 bg-white shadow-md px-2 flex items-center justify-center"
          >
            ←
          </button>
        )}
        
        <div
          ref={scrollRef}
          className="overflow-x-auto scrollbar-hide"
          onScroll={checkScroll}
        >
          {children}
        </div>
        
        {scrollButtons && canScrollRight && (
          <button
            type="button"
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-10 bg-white shadow-md px-2 flex items-center justify-center"
          >
            →
          </button>
        )}
      </div>
    </Tabs>
  );
};

// Animated Tabs Component
interface AnimatedTabsProps extends TabsProps {
  animationType?: 'slide' | 'fade' | 'scale';
}

const AnimatedTabs: React.FC<AnimatedTabsProps> = ({
  animationType = 'fade',
  children,
  ...props
}) => {
  const getAnimationClass = (isActive: boolean) => {
    if (!isActive) return 'hidden';
    
    switch (animationType) {
      case 'slide':
        return 'animate-in slide-in-from-right-5 duration-300';
      case 'scale':
        return 'animate-in zoom-in-95 duration-200';
      case 'fade':
      default:
        return 'animate-in fade-in duration-200';
    }
  };
  
  return (
    <Tabs {...props}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === TabsContent) {
          return React.cloneElement(child, {
            className: cn(
              getAnimationClass(child.props.value === props.value),
              child.props.className
            ),
          });
        }
        return child;
      })}
    </Tabs>
  );
};

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  ScrollableTabs,
  AnimatedTabs,
  useTabs,
};
export type {
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  ScrollableTabsProps,
  AnimatedTabsProps,
};