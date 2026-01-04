import { Card } from './ui/card';
import { ArrowRight, UserPlus } from 'lucide-react';
import { Badge } from './ui/badge';
import { getAvatarForUser } from '../utils/userStorage';

export interface RelayUser {
  id: string;
  previousWish: string;
  currentWish: string;
  timeGap: string;
  similarity: number;
}

interface WishRelayProps {
  relayUsers: RelayUser[];
  onUserClick?: (user: RelayUser) => void;
}

export function WishRelay({ relayUsers, onUserClick }: WishRelayProps) {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h3 className="font-semibold">心愿接力</h3>
        <p className="text-sm text-gray-600">
          这些用户曾经历与你相似的目标阶段
        </p>
      </div>

      <div className="space-y-3">
        {relayUsers.map((user) => {
          const userAvatar = getAvatarForUser(user.id);
          return (
            <Card 
              key={user.id} 
              className="p-4 hover:shadow-md transition-all cursor-pointer group relative"
              onClick={() => onUserClick?.(user)}
            >
              {/* 点击提示 */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-1 text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                  <UserPlus className="w-3 h-3" />
                  <span>查看详情</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                    {userAvatar}
                  </div>
                  <div className="flex-1">
                    <Badge variant="outline" className="text-xs">
                      {user.timeGap}
                    </Badge>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700">
                    {Math.round(user.similarity * 100)}% 相似
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">曾经的心愿</p>
                    <p className="text-sm">{user.previousWish}</p>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-5 h-5 text-purple-500" />
                  </div>

                  <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-100">
                    <p className="text-xs text-purple-600 mb-1">现在的心愿</p>
                    <p className="text-sm font-medium text-purple-900">
                      {user.currentWish}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="p-4 bg-blue-50 rounded-lg text-center">
        <p className="text-sm text-blue-900">
          💡 每个人都在持续成长，迷茫是旅程的一部分
        </p>
      </div>
    </div>
  );
}