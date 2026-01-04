import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Check, ArrowLeft, Upload, X } from 'lucide-react';
import { getUserProfile, updateUserProfile, DEFAULT_AVATARS } from '../utils/userStorage';

interface UserProfileFormProps {
  onComplete: () => void;
}

export function UserProfileForm({ onComplete }: UserProfileFormProps) {
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🌟');
  const [customAvatar, setCustomAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const profile = getUserProfile();
    if (profile) {
      setUsername(profile.username);
      setSelectedAvatar(profile.avatar);
      // 检查是否是自定义上传的头像（base64格式）
      if (profile.avatar.startsWith('data:image/')) {
        setCustomAvatar(profile.avatar);
      }
    } else {
      setUsername('心愿使者');
      setSelectedAvatar('🌟');
    }
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件');
      return;
    }

    // 验证文件大小（限制为 2MB）
    if (file.size > 2 * 1024 * 1024) {
      alert('图片大小不能超过 2MB');
      return;
    }

    // 读取文件并转换为 base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setCustomAvatar(base64);
      setSelectedAvatar(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveCustomAvatar = () => {
    setCustomAvatar(null);
    setSelectedAvatar('🌟');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSave = () => {
    updateUserProfile({
      username: username.trim() || '心愿使者',
      avatar: selectedAvatar,
    });
    
    // 触发自定义事件通知头像组件更新
    window.dispatchEvent(new Event('profile-updated'));
    
    onComplete();
  };

  const isFirstTime = !getUserProfile();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 mb-2 overflow-hidden">
          {selectedAvatar.startsWith('data:image/') ? (
            <img src={selectedAvatar} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <span className="text-4xl">{selectedAvatar}</span>
          )}
        </div>
        <h2 className="text-2xl font-semibold text-gray-900">
          {isFirstTime ? '欢迎来到 WishRelay' : '编辑个人资料'}
        </h2>
        <p className="text-gray-600 max-w-md mx-auto">
          {isFirstTime ? '请先设置你的头像和昵称' : '更新你的头像和昵称'}
        </p>
      </div>

      {/* Profile Form */}
      <Card className="p-6 space-y-6">
        {/* Custom Avatar Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            上传自定义头像
          </label>
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={handleUploadClick}
              className="flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              选择图片
            </Button>
            {customAvatar && (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-300">
                  <img src={customAvatar} alt="Custom avatar" className="w-full h-full object-cover" />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveCustomAvatar}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1.5">
            支持 JPG、PNG、GIF 格式，大小不超过 2MB
          </p>
        </div>

        {/* Avatar Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            选择默认头像
          </label>
          <div className="grid grid-cols-5 gap-2">
            {DEFAULT_AVATARS.map((avatar) => (
              <button
                key={avatar}
                type="button"
                onClick={() => setSelectedAvatar(avatar)}
                className={`
                  aspect-square w-full rounded-lg flex items-center justify-center text-2xl
                  transition-all duration-200
                  ${selectedAvatar === avatar && !selectedAvatar.startsWith('data:image/')
                    ? 'bg-gradient-to-br from-purple-100 to-pink-100 ring-2 ring-purple-500 scale-105'
                    : 'bg-gray-100 hover:bg-gray-200'
                  }
                `}
              >
                {avatar}
              </button>
            ))}
          </div>
        </div>

        {/* Username Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            用户名
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="输入你的昵称"
            maxLength={20}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
          <p className="text-xs text-gray-500 mt-1.5">
            {username.length}/20 字符
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          {!isFirstTime && (
            <Button
              variant="outline"
              onClick={onComplete}
              className="flex-1"
              type="button"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              返回
            </Button>
          )}
          <Button
            onClick={handleSave}
            className={`bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white ${isFirstTime ? 'w-full' : 'flex-1'}`}
            type="button"
          >
            <Check className="w-4 h-4 mr-1" />
            {isFirstTime ? '开始使用 WishRelay' : '保存修改'}
          </Button>
        </div>
      </Card>

      {/* Info Card for first time users */}
      {isFirstTime && (
        <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
          <p className="text-sm text-purple-900 text-center">
            💡 设置完成后，你可以随时点击右上角头像修改个人资料
          </p>
        </div>
      )}
    </div>
  );
}