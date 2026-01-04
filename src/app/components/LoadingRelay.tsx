import { Users, Search, Heart } from 'lucide-react';
import { Card } from './ui/card';

export function LoadingRelay() {
  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <h3 className="font-semibold">心愿接力</h3>
        <p className="text-sm text-gray-600">
          这些用户曾经历与你相似的目标阶段
        </p>
      </div>

      {/* Loading Animation */}
      <Card className="p-8 space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            {/* Outer rotating circle */}
            <div className="w-24 h-24 rounded-full border-4 border-purple-100 border-t-purple-500 animate-spin" />
            
            {/* Inner icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                <Search className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center space-y-3">
          <p className="font-medium text-gray-900">
            正在为你寻找与你相似的人……
          </p>
          <p className="text-sm text-gray-600">
            正在匹配心愿轨迹和目标阶段
          </p>
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </Card>

      {/* Placeholder Cards */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gray-200" />
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-20" />
                </div>
                <div className="h-6 bg-gray-200 rounded w-16" />
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="h-3 bg-gray-200 rounded w-16 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>

                <div className="flex justify-center">
                  <div className="w-5 h-5 bg-gray-200 rounded" />
                </div>

                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="h-3 bg-gray-200 rounded w-20 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Info hint */}
      <div className="flex items-center justify-center gap-2 text-sm text-purple-600 bg-purple-50 rounded-lg py-3 px-4">
        <Heart className="w-4 h-4" />
        <span>我们正在为你匹配最相似的心愿轨迹</span>
      </div>
    </div>
  );
}
