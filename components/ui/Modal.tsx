import React, { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import { cn } from '@/lib/utils';
import {
  X,
  AlertTriangle,
  CheckCircle,
  Info,
  AlertCircle,
  Loader2,
  Maximize2,
  Minimize2,
  Move,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  Share2,
  Edit,
  Trash2,
  Settings,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  ExternalLink,
} from 'lucide-react';

// Modal Context
interface ModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  toggleModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

// Modal Provider Component
interface ModalProviderProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);
  const toggleModal = useCallback(() => setIsOpen(prev => !prev), []);
  
  return (
    <ModalContext.Provider value={{ isOpen, openModal, closeModal, toggleModal }}>
      {children}
    </ModalContext.Provider>
  );
};

// Base Modal Component
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  position?: 'center' | 'top' | 'bottom';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  preventScroll?: boolean;
  animation?: 'fade' | 'slide' | 'scale' | 'none';
  overlay?: boolean;
  overlayClassName?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className,
  size = 'md',
  position = 'center',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  preventScroll = true,
  animation = 'fade',
  overlay = true,
  overlayClassName,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  
  // Handle escape key
  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeOnEscape, isOpen, onClose]);
  
  // Handle body scroll
  useEffect(() => {
    if (!preventScroll) return;
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, preventScroll]);
  
  // Handle overlay click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose();
    }
  };
  
  const getSizeStyles = () => {
    switch (size) {
      case 'xs':
        return 'max-w-xs';
      case 'sm':
        return 'max-w-sm';
      case 'lg':
        return 'max-w-lg';
      case 'xl':
        return 'max-w-xl';
      case '2xl':
        return 'max-w-2xl';
      case 'full':
        return 'max-w-full h-full';
      default:
        return 'max-w-md';
    }
  };
  
  const getPositionStyles = () => {
    switch (position) {
      case 'top':
        return 'items-start pt-16';
      case 'bottom':
        return 'items-end pb-16';
      default:
        return 'items-center';
    }
  };
  
  const getAnimationStyles = () => {
    if (!isOpen) {
      switch (animation) {
        case 'slide':
          return 'translate-y-full opacity-0';
        case 'scale':
          return 'scale-95 opacity-0';
        case 'fade':
          return 'opacity-0';
        default:
          return '';
      }
    }
    
    switch (animation) {
      case 'slide':
        return 'translate-y-0 opacity-100';
      case 'scale':
        return 'scale-100 opacity-100';
      case 'fade':
        return 'opacity-100';
      default:
        return '';
    }
  };
  
  if (!isOpen) return null;
  
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex justify-center',
        getPositionStyles(),
        overlay && 'bg-black bg-opacity-50',
        overlayClassName
      )}
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className={cn(
          'relative bg-white rounded-lg shadow-xl transition-all duration-200 ease-out',
          getSizeStyles(),
          getAnimationStyles(),
          size !== 'full' && 'mx-4 my-8',
          className
        )}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        
        {children}
      </div>
    </div>
  );
};

// Modal Header Component
interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
  showBorder?: boolean;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  children,
  className,
  showBorder = true,
}) => {
  return (
    <div className={cn(
      'px-6 py-4',
      showBorder && 'border-b border-gray-200',
      className
    )}>
      {children}
    </div>
  );
};

// Modal Title Component
interface ModalTitleProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ModalTitle: React.FC<ModalTitleProps> = ({
  children,
  className,
  size = 'md',
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'text-lg';
      case 'lg':
        return 'text-2xl';
      default:
        return 'text-xl';
    }
  };
  
  return (
    <h2 className={cn(
      'font-semibold text-gray-900',
      getSizeStyles(),
      className
    )}>
      {children}
    </h2>
  );
};

// Modal Content Component
interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
  scrollable?: boolean;
  maxHeight?: string;
}

export const ModalContent: React.FC<ModalContentProps> = ({
  children,
  className,
  scrollable = false,
  maxHeight = '60vh',
}) => {
  return (
    <div className={cn(
      'px-6 py-4',
      scrollable && 'overflow-y-auto',
      className
    )} style={scrollable ? { maxHeight } : undefined}>
      {children}
    </div>
  );
};

// Modal Footer Component
interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
  showBorder?: boolean;
  justify?: 'start' | 'center' | 'end' | 'between';
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  children,
  className,
  showBorder = true,
  justify = 'end',
}) => {
  const getJustifyStyles = () => {
    switch (justify) {
      case 'start':
        return 'justify-start';
      case 'center':
        return 'justify-center';
      case 'between':
        return 'justify-between';
      default:
        return 'justify-end';
    }
  };
  
  return (
    <div className={cn(
      'px-6 py-4 flex items-center space-x-3',
      getJustifyStyles(),
      showBorder && 'border-t border-gray-200',
      className
    )}>
      {children}
    </div>
  );
};

// Confirmation Modal Component
interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error' | 'success';
  loading?: boolean;
  className?: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'info',
  loading = false,
  className,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      default:
        return <Info className="w-6 h-6 text-blue-500" />;
    }
  };
  
  const getConfirmButtonStyles = () => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-600 hover:bg-yellow-700 text-white';
      case 'error':
        return 'bg-red-600 hover:bg-red-700 text-white';
      case 'success':
        return 'bg-green-600 hover:bg-green-700 text-white';
      default:
        return 'bg-blue-600 hover:bg-blue-700 text-white';
    }
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      className={className}
    >
      <ModalContent>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            {getIcon()}
          </div>
          
          <div className="flex-1">
            <ModalTitle size="sm" className="mb-2">
              {title}
            </ModalTitle>
            
            <p className="text-gray-600 text-sm">
              {message}
            </p>
          </div>
        </div>
      </ModalContent>
      
      <ModalFooter>
        <button
          onClick={onClose}
          disabled={loading}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {cancelText}
        </button>
        
        <button
          onClick={onConfirm}
          disabled={loading}
          className={cn(
            'px-4 py-2 text-sm font-medium rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2',
            getConfirmButtonStyles()
          )}
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{confirmText}</span>
        </button>
      </ModalFooter>
    </Modal>
  );
};

// Form Modal Component
interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  title: string;
  children: React.ReactNode;
  submitText?: string;
  cancelText?: string;
  loading?: boolean;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const FormModal: React.FC<FormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitText = 'Submit',
  cancelText = 'Cancel',
  loading = false,
  className,
  size = 'md',
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    onSubmit(data);
  };
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={size}
      className={className}
    >
      <form onSubmit={handleSubmit}>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
        </ModalHeader>
        
        <ModalContent scrollable>
          {children}
        </ModalContent>
        
        <ModalFooter>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {cancelText}
          </button>
          
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitText}</span>
          </button>
        </ModalFooter>
      </form>
    </Modal>
  );
};

// Image Modal Component
interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: Array<{
    id: string;
    src: string;
    alt: string;
    title?: string;
    description?: string;
  }>;
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  showNavigation?: boolean;
  showThumbnails?: boolean;
  className?: string;
}

export const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex = 0,
  onIndexChange,
  showNavigation = true,
  showThumbnails = true,
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(currentIndex);
  
  useEffect(() => {
    setActiveIndex(currentIndex);
  }, [currentIndex]);
  
  const handlePrevious = () => {
    const newIndex = activeIndex > 0 ? activeIndex - 1 : images.length - 1;
    setActiveIndex(newIndex);
    onIndexChange?.(newIndex);
  };
  
  const handleNext = () => {
    const newIndex = activeIndex < images.length - 1 ? activeIndex + 1 : 0;
    setActiveIndex(newIndex);
    onIndexChange?.(newIndex);
  };
  
  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index);
    onIndexChange?.(index);
  };
  
  const currentImage = images[activeIndex];
  
  if (!currentImage) return null;
  
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="2xl"
      className={cn('bg-black', className)}
      overlayClassName="bg-black bg-opacity-90"
    >
      <div className="relative">
        {/* Main Image */}
        <div className="flex items-center justify-center p-4">
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-w-full max-h-[70vh] object-contain"
          />
        </div>
        
        {/* Navigation */}
        {showNavigation && images.length > 1 && (
          <>
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 text-white bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-white bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
        
        {/* Image Info */}
        {(currentImage.title || currentImage.description) && (
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-4">
            {currentImage.title && (
              <h3 className="text-lg font-semibold mb-1">
                {currentImage.title}
              </h3>
            )}
            
            {currentImage.description && (
              <p className="text-sm text-gray-300">
                {currentImage.description}
              </p>
            )}
            
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-gray-400">
                {activeIndex + 1} of {images.length}
              </span>
              
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-300 hover:text-white transition-colors">
                  <Download className="w-4 h-4" />
                </button>
                
                <button className="p-1 text-gray-300 hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Thumbnails */}
        {showThumbnails && images.length > 1 && (
          <div className="absolute bottom-20 left-0 right-0 flex justify-center">
            <div className="flex space-x-2 bg-black bg-opacity-50 rounded-lg p-2 max-w-xs overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => handleThumbnailClick(index)}
                  className={cn(
                    'flex-shrink-0 w-12 h-12 rounded border-2 overflow-hidden transition-all',
                    index === activeIndex
                      ? 'border-white'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

// Video Modal Component
interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  title?: string;
  description?: string;
  poster?: string;
  autoPlay?: boolean;
  controls?: boolean;
  className?: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  onClose,
  src,
  title,
  description,
  poster,
  autoPlay = false,
  controls = true,
  className,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      className={className}
    >
      <div className="relative">
        {title && (
          <ModalHeader>
            <ModalTitle>{title}</ModalTitle>
            {description && (
              <p className="text-gray-600 text-sm mt-1">{description}</p>
            )}
          </ModalHeader>
        )}
        
        <ModalContent>
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <video
              src={src}
              poster={poster}
              controls={controls}
              autoPlay={autoPlay}
              className="w-full h-full object-contain"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </ModalContent>
      </div>
    </Modal>
  );
};

// Drawer Modal Component (Side Modal)
interface DrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  title?: string;
  showCloseButton?: boolean;
}

export const DrawerModal: React.FC<DrawerModalProps> = ({
  isOpen,
  onClose,
  children,
  side = 'right',
  size = 'md',
  className,
  title,
  showCloseButton = true,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'w-80';
      case 'lg':
        return 'w-96';
      default:
        return 'w-80';
    }
  };
  
  const getPositionStyles = () => {
    if (!isOpen) {
      return side === 'left' ? '-translate-x-full' : 'translate-x-full';
    }
    return 'translate-x-0';
  };
  
  const getJustifyStyles = () => {
    return side === 'left' ? 'justify-start' : 'justify-end';
  };
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={cn('flex', getJustifyStyles())}>
        <div className={cn(
          'relative bg-white h-full shadow-xl transition-transform duration-300 ease-out flex flex-col',
          getSizeStyles(),
          getPositionStyles(),
          className
        )}>
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              {title && (
                <h2 className="text-lg font-semibold text-gray-900">
                  {title}
                </h2>
              )}
              
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
          
          <div className="flex-1 overflow-y-auto p-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Full Screen Modal Component
interface FullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
  showCloseButton?: boolean;
  toolbar?: React.ReactNode;
}

export const FullScreenModal: React.FC<FullScreenModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  className,
  showCloseButton = true,
  toolbar,
}) => {
  if (!isOpen) return null;
  
  return (
    <div className={cn(
      'fixed inset-0 z-50 bg-white flex flex-col',
      className
    )}>
      {/* Header */}
      {(title || showCloseButton || toolbar) && (
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-4">
            {title && (
              <h1 className="text-xl font-semibold text-gray-900">
                {title}
              </h1>
            )}
            
            {toolbar}
          </div>
          
          {showCloseButton && (
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
      
      {/* Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
};

// Components are already exported above

export type {
  ModalProps,
  ModalHeaderProps,
  ModalTitleProps,
  ModalContentProps,
  ModalFooterProps,
  ConfirmationModalProps,
  FormModalProps,
  ImageModalProps,
  VideoModalProps,
  DrawerModalProps,
  FullScreenModalProps,
};