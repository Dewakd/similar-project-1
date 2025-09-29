import React from 'react';
import { cn } from '@/lib/utils';
import { User, Users } from 'lucide-react';

// Basic Avatar Component
interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square' | 'rounded';
  fallback?: string;
  className?: string;
  onClick?: () => void;
  loading?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  size = 'md',
  shape = 'circle',
  fallback,
  className,
  onClick,
  loading = false,
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [imageLoading, setImageLoading] = React.useState(true);
  
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
  };
  
  const shapeClasses = {
    circle: 'rounded-full',
    square: 'rounded-none',
    rounded: 'rounded-lg',
  };
  
  const handleImageLoad = () => {
    setImageLoading(false);
  };
  
  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };
  
  const showFallback = !src || imageError || loading;
  const showImage = src && !imageError && !loading;
  
  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center bg-gray-100 overflow-hidden',
        sizeClasses[size],
        shapeClasses[shape],
        {
          'cursor-pointer hover:opacity-80 transition-opacity': onClick,
        },
        className
      )}
      onClick={onClick}
    >
      {/* Loading state */}
      {(loading || imageLoading) && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      
      {/* Image */}
      {showImage && (
        <img
          src={src}
          alt={alt}
          className={cn(
            'w-full h-full object-cover',
            {
              'opacity-0': imageLoading,
              'opacity-100': !imageLoading,
            }
          )}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
      
      {/* Fallback */}
      {showFallback && !loading && !imageLoading && (
        <div className="flex items-center justify-center w-full h-full bg-gray-300 text-gray-600">
          {fallback ? (
            <span className="font-medium uppercase">
              {fallback.slice(0, 2)}
            </span>
          ) : (
            <User className="w-1/2 h-1/2" />
          )}
        </div>
      )}
    </div>
  );
};

// Avatar with Status Indicator
interface AvatarWithStatusProps extends AvatarProps {
  status?: 'online' | 'offline' | 'away' | 'busy';
  showStatus?: boolean;
}

const AvatarWithStatus: React.FC<AvatarWithStatusProps> = ({
  status = 'offline',
  showStatus = true,
  ...avatarProps
}) => {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };
  
  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5',
  };
  
  return (
    <div className="relative inline-block">
      <Avatar {...avatarProps} />
      
      {showStatus && (
        <div
          className={cn(
            'absolute bottom-0 right-0 rounded-full border-2 border-white',
            statusColors[status],
            statusSizes[avatarProps.size || 'md']
          )}
        />
      )}
    </div>
  );
};

// Avatar Group Component
interface AvatarGroupProps {
  avatars: Array<{
    src?: string;
    alt?: string;
    fallback?: string;
  }>;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  max?: number;
  shape?: 'circle' | 'square' | 'rounded';
  className?: string;
  spacing?: 'tight' | 'normal' | 'loose';
  showCount?: boolean;
}

const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  size = 'md',
  max = 5,
  shape = 'circle',
  className,
  spacing = 'normal',
  showCount = true,
}) => {
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = Math.max(0, avatars.length - max);
  
  const spacingClasses = {
    tight: '-space-x-1',
    normal: '-space-x-2',
    loose: '-space-x-1',
  };
  
  return (
    <div className={cn('flex items-center', spacingClasses[spacing], className)}>
      {visibleAvatars.map((avatar, index) => (
        <Avatar
          key={index}
          src={avatar.src}
          alt={avatar.alt}
          fallback={avatar.fallback}
          size={size}
          shape={shape}
          className="border-2 border-white"
        />
      ))}
      
      {remainingCount > 0 && showCount && (
        <div
          className={cn(
            'flex items-center justify-center bg-gray-200 text-gray-600 font-medium border-2 border-white',
            {
              'w-6 h-6 text-xs': size === 'xs',
              'w-8 h-8 text-sm': size === 'sm',
              'w-10 h-10 text-base': size === 'md',
              'w-12 h-12 text-lg': size === 'lg',
              'w-16 h-16 text-xl': size === 'xl',
            },
            {
              'rounded-full': shape === 'circle',
              'rounded-none': shape === 'square',
              'rounded-lg': shape === 'rounded',
            }
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

// Avatar Upload Component
interface AvatarUploadProps {
  src?: string;
  alt?: string;
  size?: 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square' | 'rounded';
  onUpload?: (file: File) => void;
  onRemove?: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  accept?: string;
}

const AvatarUpload: React.FC<AvatarUploadProps> = ({
  src,
  alt = 'Upload avatar',
  size = 'xl',
  shape = 'circle',
  onUpload,
  onRemove,
  loading = false,
  disabled = false,
  className,
  accept = 'image/*',
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const handleClick = () => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onUpload) {
      onUpload(file);
    }
  };
  
  const handleRemove = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (onRemove) {
      onRemove();
    }
  };
  
  return (
    <div className={cn('relative inline-block', className)}>
      <Avatar
        src={src}
        alt={alt}
        size={size}
        shape={shape}
        loading={loading}
        onClick={handleClick}
        className={cn(
          'cursor-pointer transition-all duration-200',
          {
            'hover:opacity-80': !disabled && !loading,
            'cursor-not-allowed opacity-50': disabled,
          }
        )}
      />
      
      {/* Upload overlay */}
      {!src && !loading && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-80 opacity-0 hover:opacity-100 transition-opacity cursor-pointer',
            {
              'rounded-full': shape === 'circle',
              'rounded-none': shape === 'square',
              'rounded-lg': shape === 'rounded',
            }
          )}
          onClick={handleClick}
        >
          <User className="w-1/3 h-1/3 text-gray-600" />
        </div>
      )}
      
      {/* Remove button */}
      {src && !loading && onRemove && (
        <button
          type="button"
          onClick={handleRemove}
          className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <span className="text-xs font-bold">&times;</span>
        </button>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled || loading}
      />
    </div>
  );
};

// User Avatar Component (with name and role)
interface UserAvatarProps {
  user: {
    name: string;
    email?: string;
    role?: string;
    avatar?: string;
  };
  size?: 'sm' | 'md' | 'lg';
  layout?: 'horizontal' | 'vertical';
  showEmail?: boolean;
  showRole?: boolean;
  className?: string;
  onClick?: () => void;
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  user,
  size = 'md',
  layout = 'horizontal',
  showEmail = false,
  showRole = false,
  className,
  onClick,
}) => {
  const avatarSizes = {
    sm: 'sm' as const,
    md: 'md' as const,
    lg: 'lg' as const,
  };
  
  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  const content = (
    <>
      <Avatar
        src={user.avatar}
        alt={user.name}
        fallback={getInitials(user.name)}
        size={avatarSizes[size]}
        onClick={onClick}
      />
      
      <div className={cn(
        'min-w-0',
        {
          'ml-3': layout === 'horizontal',
          'mt-2 text-center': layout === 'vertical',
        }
      )}>
        <p className={cn(
          'font-medium text-gray-900 truncate',
          textSizes[size]
        )}>
          {user.name}
        </p>
        
        {showEmail && user.email && (
          <p className="text-sm text-gray-500 truncate">
            {user.email}
          </p>
        )}
        
        {showRole && user.role && (
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            {user.role}
          </p>
        )}
      </div>
    </>
  );
  
  return (
    <div
      className={cn(
        'flex items-center',
        {
          'flex-row': layout === 'horizontal',
          'flex-col': layout === 'vertical',
          'cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors': onClick,
        },
        className
      )}
      onClick={onClick}
    >
      {content}
    </div>
  );
};

// Team Avatar Component
interface TeamAvatarProps {
  team: {
    name: string;
    members: Array<{
      name: string;
      avatar?: string;
    }>;
    color?: string;
  };
  size?: 'sm' | 'md' | 'lg';
  maxMembers?: number;
  className?: string;
  onClick?: () => void;
}

const TeamAvatar: React.FC<TeamAvatarProps> = ({
  team,
  size = 'md',
  maxMembers = 3,
  className,
  onClick,
}) => {
  const avatarSizes = {
    sm: 'xs' as const,
    md: 'sm' as const,
    lg: 'md' as const,
  };
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <div
      className={cn(
        'flex items-center space-x-3',
        {
          'cursor-pointer hover:bg-gray-50 rounded-lg p-2 -m-2 transition-colors': onClick,
        },
        className
      )}
      onClick={onClick}
    >
      {/* Team icon */}
      <div
        className={cn(
          'flex items-center justify-center rounded-lg text-white font-bold',
          {
            'w-8 h-8 text-sm': size === 'sm',
            'w-10 h-10 text-base': size === 'md',
            'w-12 h-12 text-lg': size === 'lg',
          }
        )}
        style={{ backgroundColor: team.color || '#6B7280' }}
      >
        {getInitials(team.name)}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">
          {team.name}
        </p>
        
        <div className="flex items-center space-x-1 mt-1">
          <Users className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-500">
            {team.members.length} member{team.members.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>
      
      {/* Member avatars */}
      <AvatarGroup
        avatars={team.members.map(member => ({
          src: member.avatar,
          alt: member.name,
          fallback: getInitials(member.name),
        }))}
        size={avatarSizes[size]}
        max={maxMembers}
        spacing="tight"
      />
    </div>
  );
};

export {
  Avatar,
  AvatarWithStatus,
  AvatarGroup,
  AvatarUpload,
  UserAvatar,
  TeamAvatar,
};
export type {
  AvatarProps,
  AvatarWithStatusProps,
  AvatarGroupProps,
  AvatarUploadProps,
  UserAvatarProps,
  TeamAvatarProps,
};