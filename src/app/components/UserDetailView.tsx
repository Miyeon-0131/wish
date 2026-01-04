import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, UserPlus, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { RelayUser } from './WishRelay';
import { getAvatarForUser } from '../utils/userStorage';
import { addFriend, isFriend } from '../utils/friendStorage';
import { toast } from 'sonner';

interface UserDetailViewProps {
  user: RelayUser;
  onBack: () => void;
  onStartChat: (user: RelayUser) => void;
}

export function UserDetailView({ user, onBack, onStartChat }: UserDetailViewProps) {
  const [isAlreadyFriend, setIsAlreadyFriend] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const userAvatar = getAvatarForUser(user.id);

  useEffect(() => {
    setIsAlreadyFriend(isFriend(user.id));
  }, [user.id]);

  const handleAddFriend = () => {
    setIsAdding(true);
    
    // 模拟网络延迟
    setTimeout(() => {
      addFriend(user);
      setIsAlreadyFriend(true);
      setIsAdding(false);
      toast.success('好友添加成功！对方已自动通过');
    }, 800);
  };

  const handleStartChat = () => {
    if (!isAlreadyFriend) {
      toast.error('请先添加好友');
      return;
    }
    onStartChat(user);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="hover:bg-purple-50"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回
        </Button>
      </div>

      {/* User Profile Card */}
      <Card className="p-6 space-y-6">
        {/* Avatar and Basic Info */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-3xl">
            {userAvatar}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">匿名用户 #{user.id.slice(0, 6)}</h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Badge variant="outline" className="text-xs">
                {user.timeGap}
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 text-xs">
                {Math.round(user.similarity * 100)}% 相似
              </Badge>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {!isAlreadyFriend ? (
            <Button
              onClick={handleAddFriend}
              disabled={isAdding}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              {isAdding ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  添加中...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  添加好友
                </>
              )}
            </Button>
          ) : (
            <Button
              onClick={handleStartChat}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              开始聊天
            </Button>
          )}
        </div>

        {isAlreadyFriend && (
          <div className="flex items-center justify-center gap-2 text-sm text-green-600 bg-green-50 rounded-lg py-2">
            <Check className="w-4 h-4" />
            已是好友
          </div>
        )}
      </Card>

      {/* Wish Journey */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">心愿历程</h3>
        
        {/* Previous Wish */}
        <Card className="p-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <p className="text-xs text-gray-500">曾经的心愿</p>
            </div>
            <p className="text-sm text-gray-700 pl-4">{user.previousWish}</p>
          </div>
        </Card>

        {/* Arrow */}
        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-purple-500" />
        </div>

        {/* Current Wish */}
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-100">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <p className="text-xs text-purple-600">现在的心愿</p>
            </div>
            <p className="text-sm font-medium text-purple-900 pl-4">
              {user.currentWish}
            </p>
          </div>
        </Card>
      </div>

      {/* Info Card */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
        <p className="text-sm text-blue-900 text-center">
          💡 和经历过相似心愿阶段的伙伴交流，可能会给你带来新的启发
        </p>
      </div>
    </div>
  );
}
