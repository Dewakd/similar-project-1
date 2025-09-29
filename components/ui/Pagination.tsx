import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

// Basic Pagination Component
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: 'default' | 'outline' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showPageNumbers?: boolean;
  maxVisiblePages?: number;
  className?: string;
  disabled?: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  variant = 'default',
  size = 'md',
  showFirstLast = true,
  showPrevNext = true,
  showPageNumbers = true,
  maxVisiblePages = 7,
  className,
  disabled = false,
}) => {
  const sizeClasses = {
    sm: 'h-8 min-w-[2rem] text-sm',
    md: 'h-10 min-w-[2.5rem] text-sm',
    lg: 'h-12 min-w-[3rem] text-base',
  };
  
  const variantClasses = {
    default: {
      button: 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
      active: 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700',
      disabled: 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed',
    },
    outline: {
      button: 'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100',
      active: 'bg-blue-50 border-blue-600 text-blue-600 hover:bg-blue-100',
      disabled: 'bg-transparent border-gray-200 text-gray-400 cursor-not-allowed',
    },
    minimal: {
      button: 'bg-transparent text-gray-700 hover:bg-gray-100',
      active: 'bg-blue-100 text-blue-600',
      disabled: 'bg-transparent text-gray-400 cursor-not-allowed',
    },
  };
  
  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    
    const halfVisible = Math.floor(maxVisiblePages / 2);
    let start = Math.max(1, currentPage - halfVisible);
    let end = Math.min(totalPages, start + maxVisiblePages - 1);
    
    if (end - start + 1 < maxVisiblePages) {
      start = Math.max(1, end - maxVisiblePages + 1);
    }
    
    const pages = [];
    
    // Add first page and ellipsis if needed
    if (start > 1) {
      pages.push(1);
      if (start > 2) {
        pages.push('ellipsis-start');
      }
    }
    
    // Add visible pages
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    // Add ellipsis and last page if needed
    if (end < totalPages) {
      if (end < totalPages - 1) {
        pages.push('ellipsis-end');
      }
      pages.push(totalPages);
    }
    
    return pages;
  };
  
  const handlePageChange = (page: number) => {
    if (disabled || page < 1 || page > totalPages || page === currentPage) {
      return;
    }
    onPageChange(page);
  };
  
  const renderButton = (
    content: React.ReactNode,
    page: number | null,
    isActive = false,
    isDisabled = false
  ) => {
    const buttonDisabled = disabled || isDisabled || page === null;
    
    return (
      <button
        type="button"
        onClick={() => page && handlePageChange(page)}
        disabled={buttonDisabled}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          sizeClasses[size],
          {
            [variantClasses[variant].active]: isActive && !buttonDisabled,
            [variantClasses[variant].button]: !isActive && !buttonDisabled,
            [variantClasses[variant].disabled]: buttonDisabled,
          }
        )}
      >
        {content}
      </button>
    );
  };
  
  if (totalPages <= 1) {
    return null;
  }
  
  const visiblePages = getVisiblePages();
  
  return (
    <nav className={cn('flex items-center space-x-1', className)}>
      {/* First page button */}
      {showFirstLast && currentPage > 1 && (
        renderButton(
          'First',
          1,
          false,
          currentPage === 1
        )
      )}
      
      {/* Previous page button */}
      {showPrevNext && (
        renderButton(
          <ChevronLeft className="w-4 h-4" />,
          currentPage - 1,
          false,
          currentPage === 1
        )
      )}
      
      {/* Page numbers */}
      {showPageNumbers && visiblePages.map((page, index) => {
        if (typeof page === 'string') {
          return (
            <div
              key={page}
              className={cn(
                'inline-flex items-center justify-center',
                sizeClasses[size]
              )}
            >
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </div>
          );
        }
        
        return renderButton(
          page,
          page,
          page === currentPage
        );
      })}
      
      {/* Next page button */}
      {showPrevNext && (
        renderButton(
          <ChevronRight className="w-4 h-4" />,
          currentPage + 1,
          false,
          currentPage === totalPages
        )
      )}
      
      {/* Last page button */}
      {showFirstLast && currentPage < totalPages && (
        renderButton(
          'Last',
          totalPages,
          false,
          currentPage === totalPages
        )
      )}
    </nav>
  );
};

// Simple Pagination Component
interface SimplePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  disabled?: boolean;
  showPageInfo?: boolean;
}

const SimplePagination: React.FC<SimplePaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
  disabled = false,
  showPageInfo = true,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };
  
  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };
  
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <button
        type="button"
        onClick={handlePrevious}
        disabled={disabled || currentPage === 1}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4 mr-2" />
        Previous
      </button>
      
      {showPageInfo && (
        <span className="text-sm text-gray-700">
          Page {currentPage} of {totalPages}
        </span>
      )}
      
      <button
        type="button"
        onClick={handleNext}
        disabled={disabled || currentPage === totalPages}
        className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
        <ChevronRight className="w-4 h-4 ml-2" />
      </button>
    </div>
  );
};

// Pagination with Page Size Selector
interface PaginationWithPageSizeProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  pageSizeOptions?: number[];
  className?: string;
  disabled?: boolean;
  showItemsInfo?: boolean;
}

const PaginationWithPageSize: React.FC<PaginationWithPageSizeProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  className,
  disabled = false,
  showItemsInfo = true,
}) => {
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  
  return (
    <div className={cn('flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0', className)}>
      <div className="flex items-center space-x-4">
        {/* Page size selector */}
        <div className="flex items-center space-x-2">
          <label htmlFor="pageSize" className="text-sm text-gray-700">
            Show:
          </label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            disabled={disabled}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-sm text-gray-700">per page</span>
        </div>
        
        {/* Items info */}
        {showItemsInfo && (
          <div className="text-sm text-gray-700">
            Showing {startItem} to {endItem} of {totalItems} results
          </div>
        )}
      </div>
      
      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        disabled={disabled}
        showFirstLast={false}
      />
    </div>
  );
};

// Load More Pagination Component
interface LoadMorePaginationProps {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
  loadedItems: number;
  totalItems?: number;
  className?: string;
  disabled?: boolean;
}

const LoadMorePagination: React.FC<LoadMorePaginationProps> = ({
  hasMore,
  loading,
  onLoadMore,
  loadedItems,
  totalItems,
  className,
  disabled = false,
}) => {
  if (!hasMore && totalItems && loadedItems >= totalItems) {
    return (
      <div className={cn('text-center py-4', className)}>
        <p className="text-sm text-gray-500">
          All {totalItems} items loaded
        </p>
      </div>
    );
  }
  
  return (
    <div className={cn('text-center py-4', className)}>
      {totalItems && (
        <p className="text-sm text-gray-500 mb-3">
          Showing {loadedItems} of {totalItems} items
        </p>
      )}
      
      <button
        type="button"
        onClick={onLoadMore}
        disabled={disabled || loading || !hasMore}
        className="inline-flex items-center px-6 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 mr-2 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            Loading...
          </>
        ) : (
          'Load More'
        )}
      </button>
    </div>
  );
};

// Infinite Scroll Pagination Hook
interface UseInfiniteScrollOptions {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
  threshold?: number;
}

const useInfiniteScroll = ({
  hasMore,
  loading,
  onLoadMore,
  threshold = 100,
}: UseInfiniteScrollOptions) => {
  const [isFetching, setIsFetching] = React.useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - threshold
      ) {
        if (hasMore && !loading && !isFetching) {
          setIsFetching(true);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loading, isFetching, threshold]);
  
  React.useEffect(() => {
    if (isFetching && hasMore && !loading) {
      onLoadMore();
      setIsFetching(false);
    }
  }, [isFetching, hasMore, loading, onLoadMore]);
  
  return { isFetching };
};

// Pagination Hook
interface UsePaginationOptions {
  totalItems: number;
  pageSize: number;
  initialPage?: number;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  startIndex: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
  setPageSize: (size: number) => void;
}

const usePagination = ({
  totalItems,
  pageSize: initialPageSize,
  initialPage = 1,
}: UsePaginationOptions): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = React.useState(initialPage);
  const [pageSize, setPageSizeState] = React.useState(initialPageSize);
  
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize - 1, totalItems - 1);
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;
  
  const goToPage = React.useCallback((page: number) => {
    const validPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(validPage);
  }, [totalPages]);
  
  const goToNextPage = React.useCallback(() => {
    if (hasNextPage) {
      setCurrentPage(prev => prev + 1);
    }
  }, [hasNextPage]);
  
  const goToPreviousPage = React.useCallback(() => {
    if (hasPreviousPage) {
      setCurrentPage(prev => prev - 1);
    }
  }, [hasPreviousPage]);
  
  const goToFirstPage = React.useCallback(() => {
    setCurrentPage(1);
  }, []);
  
  const goToLastPage = React.useCallback(() => {
    setCurrentPage(totalPages);
  }, [totalPages]);
  
  const setPageSize = React.useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1); // Reset to first page when changing page size
  }, []);
  
  // Reset to first page if current page exceeds total pages
  React.useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);
  
  return {
    currentPage,
    totalPages,
    pageSize,
    startIndex,
    endIndex,
    hasNextPage,
    hasPreviousPage,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    goToFirstPage,
    goToLastPage,
    setPageSize,
  };
};

export {
  Pagination,
  SimplePagination,
  PaginationWithPageSize,
  LoadMorePagination,
  useInfiniteScroll,
  usePagination,
};
export type {
  PaginationProps,
  SimplePaginationProps,
  PaginationWithPageSizeProps,
  LoadMorePaginationProps,
  UseInfiniteScrollOptions,
  UsePaginationOptions,
  UsePaginationReturn,
};