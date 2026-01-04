import { useState, useEffect } from 'react';
import { getUserProfile, type UserProfile } from '../utils/userStorage';

interface UserAvatarProps {
  onEditClick: () => void;
}

export function UserAvatar({ onEditClick }: UserAvatarProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showPulse, setShowPulse] = useState(false);

  useEffect(() => {
    // 加载用户信息
    const loadProfile = () => {
      const userProfile = getUserProfile();
      setProfile(userProfile);
      
      // 如果是首次访问，显示脉动提示
      if (!userProfile) {
        setShowPulse(true);
      }
    };
    
    loadProfile();
  }, []);

  // 监听全局用户资料更新
  useEffect(() => {
    const handleStorageChange = () => {
      const userProfile = getUserProfile();
      setProfile(userProfile);
      setShowPulse(false);
    };

    window.addEventListener('storage', handleStorageChange);
    // 自定义事件用于同一标签页内更新
    window.addEventListener('profile-updated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('profile-updated', handleStorageChange);
    };
  }, []);

  const displayAvatar = profile?.avatar || '🌟';
  const displayName = profile?.username || '心愿使者';
  const isCustomImage = displayAvatar.startsWith('data:image/');

  return (
    <button
      onClick={onEditClick}
      className={`
        flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-purple-50 transition-all group relative
        ${showPulse ? 'animate-pulse' : ''}
      `}
      title="点击设置个人资料"
    >
      {showPulse && (
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
      )}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-lg group-hover:scale-110 transition-transform overflow-hidden">
        {isCustomImage ? (
          <img src={displayAvatar} alt={displayName} className="w-full h-full object-cover" />
        ) : (
          displayAvatar
        )}
      </div>
      <span className="text-sm font-medium text-gray-700 max-w-[80px] truncate hidden sm:block">
        {displayName}
      </span>
    </button>
  );
}