import React, { useState, useRef, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Upload,
  File,
  Image,
  Video,
  FileText,
  Archive,
  Music,
  X,
  Check,
  AlertCircle,
  Download,
  Eye,
  Trash2,
  RotateCcw,
} from 'lucide-react';

// File types and validation
interface FileValidation {
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  maxFiles?: number;
  minFiles?: number;
}

interface UploadedFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  url?: string;
  preview?: string;
  progress?: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
  error?: string;
}

// Utility functions
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileIcon = (type: string) => {
  if (type.startsWith('image/')) return Image;
  if (type.startsWith('video/')) return Video;
  if (type.startsWith('audio/')) return Music;
  if (type.includes('pdf') || type.includes('document') || type.includes('text')) return FileText;
  if (type.includes('zip') || type.includes('rar') || type.includes('tar')) return Archive;
  return File;
};

const createFilePreview = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    } else {
      resolve('');
    }
  });
};

const validateFile = (file: File, validation: FileValidation): string | null => {
  if (validation.maxSize && file.size > validation.maxSize) {
    return `File size exceeds ${formatFileSize(validation.maxSize)}`;
  }
  
  if (validation.allowedTypes && !validation.allowedTypes.includes(file.type)) {
    return `File type ${file.type} is not allowed`;
  }
  
  return null;
};

// Base File Upload Component
interface FileUploadProps {
  onFilesChange?: (files: UploadedFile[]) => void;
  onUpload?: (files: File[]) => Promise<void>;
  validation?: FileValidation;
  multiple?: boolean;
  disabled?: boolean;
  className?: string;
  accept?: string;
  placeholder?: string;
  showPreview?: boolean;
  showProgress?: boolean;
  autoUpload?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({
  onFilesChange,
  onUpload,
  validation = {},
  multiple = false,
  disabled = false,
  className,
  accept,
  placeholder = 'Click to upload or drag and drop files here',
  showPreview = true,
  showProgress = true,
  autoUpload = false,
}) => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const generateFileId = () => Math.random().toString(36).substr(2, 9);
  
  const processFiles = useCallback(async (fileList: FileList) => {
    const newFiles: UploadedFile[] = [];
    
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const error = validateFile(file, validation);
      
      const uploadedFile: UploadedFile = {
        id: generateFileId(),
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        status: error ? 'error' : 'pending',
        error,
        progress: 0,
      };
      
      if (!error && file.type.startsWith('image/')) {
        try {
          uploadedFile.preview = await createFilePreview(file);
        } catch (e) {
          console.warn('Failed to create preview for', file.name);
        }
      }
      
      newFiles.push(uploadedFile);
    }
    
    // Check total file count
    const totalFiles = files.length + newFiles.length;
    if (validation.maxFiles && totalFiles > validation.maxFiles) {
      alert(`Maximum ${validation.maxFiles} files allowed`);
      return;
    }
    
    const updatedFiles = multiple ? [...files, ...newFiles] : newFiles;
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
    
    if (autoUpload && onUpload) {
      const validFiles = newFiles.filter(f => f.status === 'pending').map(f => f.file);
      if (validFiles.length > 0) {
        await handleUpload(validFiles);
      }
    }
  }, [files, validation, multiple, autoUpload, onUpload, onFilesChange]);
  
  const handleUpload = useCallback(async (filesToUpload?: File[]) => {
    if (!onUpload) return;
    
    const targetFiles = filesToUpload || files.filter(f => f.status === 'pending').map(f => f.file);
    if (targetFiles.length === 0) return;
    
    setIsUploading(true);
    
    // Update status to uploading
    setFiles(prev => prev.map(f => 
      targetFiles.includes(f.file) ? { ...f, status: 'uploading' as const, progress: 0 } : f
    ));
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setFiles(prev => prev.map(f => {
          if (targetFiles.includes(f.file) && f.status === 'uploading') {
            const newProgress = Math.min((f.progress || 0) + Math.random() * 30, 95);
            return { ...f, progress: newProgress };
          }
          return f;
        }));
      }, 500);
      
      await onUpload(targetFiles);
      
      clearInterval(progressInterval);
      
      // Mark as success
      setFiles(prev => prev.map(f => 
        targetFiles.includes(f.file) ? { ...f, status: 'success' as const, progress: 100 } : f
      ));
    } catch (error) {
      // Mark as error
      setFiles(prev => prev.map(f => 
        targetFiles.includes(f.file) ? { 
          ...f, 
          status: 'error' as const, 
          error: error instanceof Error ? error.message : 'Upload failed'
        } : f
      ));
    } finally {
      setIsUploading(false);
    }
  }, [files, onUpload]);
  
  const removeFile = useCallback((fileId: string) => {
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    onFilesChange?.(updatedFiles);
  }, [files, onFilesChange]);
  
  const retryUpload = useCallback((fileId: string) => {
    const file = files.find(f => f.id === fileId);
    if (file && onUpload) {
      handleUpload([file.file]);
    }
  }, [files, handleUpload, onUpload]);
  
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);
  
  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);
  
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      processFiles(droppedFiles);
    }
  }, [disabled, processFiles]);
  
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      processFiles(selectedFiles);
    }
    // Reset input value to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [processFiles]);
  
  const openFileDialog = useCallback(() => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [disabled]);
  
  return (
    <div className={cn('space-y-4', className)}>
      {/* Upload Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
        className={cn(
          'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
          {
            'border-blue-300 bg-blue-50': isDragOver && !disabled,
            'border-gray-300 hover:border-gray-400': !isDragOver && !disabled,
            'border-gray-200 bg-gray-50 cursor-not-allowed': disabled,
          }
        )}
      >
        <Upload className={cn('w-12 h-12 mx-auto mb-4', {
          'text-blue-500': isDragOver && !disabled,
          'text-gray-400': !isDragOver || disabled,
        })} />
        
        <p className={cn('text-lg font-medium mb-2', {
          'text-blue-600': isDragOver && !disabled,
          'text-gray-900': !isDragOver && !disabled,
          'text-gray-500': disabled,
        })}>
          {isDragOver ? 'Drop files here' : placeholder}
        </p>
        
        <p className="text-sm text-gray-500">
          {validation.allowedTypes && (
            <span>Supported: {validation.allowedTypes.join(', ')}</span>
          )}
          {validation.maxSize && (
            <span className="block">Max size: {formatFileSize(validation.maxSize)}</span>
          )}
          {validation.maxFiles && (
            <span className="block">Max files: {validation.maxFiles}</span>
          )}
        </p>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          onChange={handleFileSelect}
          disabled={disabled}
          className="hidden"
        />
      </div>
      
      {/* File List */}
      {files.length > 0 && showPreview && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-900">
              Files ({files.length})
            </h4>
            
            {!autoUpload && onUpload && (
              <button
                onClick={() => handleUpload()}
                disabled={isUploading || files.every(f => f.status !== 'pending')}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  {
                    'bg-blue-600 text-white hover:bg-blue-700': !isUploading && files.some(f => f.status === 'pending'),
                    'bg-gray-300 text-gray-500 cursor-not-allowed': isUploading || files.every(f => f.status !== 'pending'),
                  }
                )}
              >
                {isUploading ? 'Uploading...' : 'Upload Files'}
              </button>
            )}
          </div>
          
          <div className="space-y-2">
            {files.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                onRemove={removeFile}
                onRetry={retryUpload}
                showProgress={showProgress}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// File Item Component
interface FileItemProps {
  file: UploadedFile;
  onRemove: (fileId: string) => void;
  onRetry: (fileId: string) => void;
  showProgress?: boolean;
}

const FileItem: React.FC<FileItemProps> = ({
  file,
  onRemove,
  onRetry,
  showProgress = true,
}) => {
  const FileIcon = getFileIcon(file.type);
  
  const getStatusIcon = () => {
    switch (file.status) {
      case 'success':
        return <Check className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'uploading':
        return (
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        );
      default:
        return <FileIcon className="w-5 h-5 text-gray-400" />;
    }
  };
  
  const getStatusColor = () => {
    switch (file.status) {
      case 'success':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'uploading':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };
  
  return (
    <div className={cn('border rounded-lg p-4', getStatusColor())}>
      <div className="flex items-center space-x-3">
        {/* File Preview/Icon */}
        <div className="flex-shrink-0">
          {file.preview ? (
            <img
              src={file.preview}
              alt={file.name}
              className="w-12 h-12 object-cover rounded-md"
            />
          ) : (
            <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
              <FileIcon className="w-6 h-6 text-gray-400" />
            </div>
          )}
        </div>
        
        {/* File Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-900 truncate">
              {file.name}
            </p>
            <div className="flex items-center space-x-2">
              {getStatusIcon()}
              
              {/* Actions */}
              <div className="flex items-center space-x-1">
                {file.status === 'error' && (
                  <button
                    onClick={() => onRetry(file.id)}
                    className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Retry upload"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                
                {file.preview && (
                  <button
                    onClick={() => window.open(file.preview, '_blank')}
                    className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                    title="Preview"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                
                <button
                  onClick={() => onRemove(file.id)}
                  className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  title="Remove"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-gray-500">
              {formatFileSize(file.size)}
            </p>
            
            {file.status === 'error' && file.error && (
              <p className="text-xs text-red-600">{file.error}</p>
            )}
          </div>
          
          {/* Progress Bar */}
          {showProgress && file.status === 'uploading' && typeof file.progress === 'number' && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${file.progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {Math.round(file.progress)}% uploaded
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Image Upload Component
interface ImageUploadProps extends Omit<FileUploadProps, 'validation'> {
  maxSize?: number;
  aspectRatio?: number;
  cropEnabled?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  maxSize = 5 * 1024 * 1024, // 5MB
  aspectRatio,
  cropEnabled = false,
  ...props
}) => {
  const validation: FileValidation = {
    maxSize,
    allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    maxFiles: props.multiple ? 10 : 1,
  };
  
  return (
    <FileUpload
      {...props}
      validation={validation}
      accept="image/*"
      placeholder="Click to upload or drag and drop images here"
    />
  );
};

// Document Upload Component
interface DocumentUploadProps extends Omit<FileUploadProps, 'validation'> {
  maxSize?: number;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({
  maxSize = 10 * 1024 * 1024, // 10MB
  ...props
}) => {
  const validation: FileValidation = {
    maxSize,
    allowedTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/plain',
    ],
    maxFiles: props.multiple ? 20 : 1,
  };
  
  return (
    <FileUpload
      {...props}
      validation={validation}
      accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"
      placeholder="Click to upload or drag and drop documents here"
    />
  );
};

// Avatar Upload Component
interface AvatarUploadProps {
  currentAvatar?: string;
  onAvatarChange?: (file: File) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({
  currentAvatar,
  onAvatarChange,
  size = 'md',
  className,
  disabled = false,
}) => {
  const [preview, setPreview] = useState<string | null>(currentAvatar || null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  };
  
  const handleFileSelect = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2MB');
      return;
    }
    
    try {
      const previewUrl = await createFilePreview(file);
      setPreview(previewUrl);
      onAvatarChange?.(file);
    } catch (error) {
      console.error('Failed to create preview:', error);
    }
  }, [onAvatarChange]);
  
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [disabled, handleFileSelect]);
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);
  
  return (
    <div className={cn('relative', className)}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragOver(false);
        }}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={cn(
          'relative rounded-full border-2 border-dashed cursor-pointer transition-colors overflow-hidden',
          sizeClasses[size],
          {
            'border-blue-300 bg-blue-50': isDragOver && !disabled,
            'border-gray-300 hover:border-gray-400': !isDragOver && !disabled,
            'border-gray-200 cursor-not-allowed': disabled,
          }
        )}
      >
        {preview ? (
          <img
            src={preview}
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <Upload className={cn('w-6 h-6', {
              'text-blue-500': isDragOver && !disabled,
              'text-gray-400': !isDragOver || disabled,
            })} />
          </div>
        )}
        
        {/* Overlay */}
        <div className={cn(
          'absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity',
          {
            'opacity-0': disabled,
          }
        )}>
          <Upload className="w-6 h-6 text-white" />
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        disabled={disabled}
        className="hidden"
      />
    </div>
  );
};

export {
  FileUpload,
  ImageUpload,
  DocumentUpload,
  AvatarUpload,
  FileItem,
  formatFileSize,
  getFileIcon,
  createFilePreview,
  validateFile,
};
export type {
  FileUploadProps,
  ImageUploadProps,
  DocumentUploadProps,
  AvatarUploadProps,
  UploadedFile,
  FileValidation,
  FileItemProps,
};