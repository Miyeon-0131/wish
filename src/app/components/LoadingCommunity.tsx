import { Users, TrendingUp, Activity } from 'lucide-react';
import { Card } from './ui/card';

export function LoadingCommunity() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-2">
          <Users className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="font-semibold">同愿社区</h3>
        <p className="text-sm text-gray-600">
          展示群体轨迹的共同模式与多样性
        </p>
      </div>

      {/* Loading Animation */}
      <Card className="p-8 space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            {/* Outer rotating circle */}
            <div className="w-24 h-24 rounded-full border-4 border-blue-100 border-t-blue-500 animate-spin" />
            
            {/* Inner icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center">
                <Activity className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center space-y-3">
          <p className="font-medium text-gray-900">
            正在分析群体轨迹数据……
          </p>
          <p className="text-sm text-gray-600">
            汇总相似心愿的共同模式与多样路径
          </p>
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </Card>

      {/* Placeholder Cards */}
      <div className="space-y-4">
        {/* Path Evolution Card Placeholder */}
        <Card className="p-4 animate-pulse">
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200" />
                  <div className="flex-1">
                    <div className="h-3 bg-gray-200 rounded w-full mb-1" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </div>
                  <div className="h-5 bg-gray-200 rounded w-12" />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Next Actions Grid Placeholder */}
        <Card className="p-4 animate-pulse">
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-40" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-lg">
                  <div className="h-3 bg-gray-200 rounded w-full mb-2" />
                  <div className="h-6 bg-gray-200 rounded w-12" />
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Total Users Placeholder */}
        <Card className="p-4 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="h-4 bg-gray-200 rounded w-32" />
            <div className="h-6 bg-gray-200 rounded w-16" />
          </div>
        </Card>
      </div>

      {/* Info hint */}
      <div className="flex items-center justify-center gap-2 text-sm text-blue-600 bg-blue-50 rounded-lg py-3 px-4">
        <TrendingUp className="w-4 h-4" />
        <span>汇总群体轨迹，展示共同模式与多样性</span>
      </div>
    </div>
  );
}
