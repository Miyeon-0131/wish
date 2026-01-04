import { Lightbulb, Sparkles, Target } from 'lucide-react';
import { Card } from './ui/card';

export function LoadingActions() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-yellow-100 mb-2">
          <Lightbulb className="w-6 h-6 text-yellow-600" />
        </div>
        <h3 className="font-semibold">行动建议</h3>
        <p className="text-sm text-gray-600">
          基于相似轨迹用户的真实经验
        </p>
      </div>

      {/* Loading Animation */}
      <Card className="p-8 space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            {/* Outer rotating circle */}
            <div className="w-24 h-24 rounded-full border-4 border-yellow-100 border-t-yellow-500 animate-spin" />
            
            {/* Inner icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center space-y-3">
          <p className="font-medium text-gray-900">
            AI 正在为你生成个性化行动建议……
          </p>
          <p className="text-sm text-gray-600">
            分析相似轨迹并提供可行方向
          </p>
        </div>

        {/* Animated dots */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </Card>

      {/* Placeholder Cards */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-5 animate-pulse">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-2">
                  <div className="h-5 bg-gray-200 rounded w-40" />
                  <div className="h-5 bg-gray-200 rounded w-20" />
                </div>
                <div className="w-5 h-5 bg-gray-200 rounded" />
              </div>
              <div className="h-4 bg-gray-200 rounded w-full" />
              <div className="h-4 bg-gray-200 rounded w-5/6" />
            </div>
          </Card>
        ))}
      </div>

      {/* Info hint */}
      <div className="p-4 bg-blue-50 rounded-lg text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Target className="w-4 h-4 text-blue-600" />
          <span className="text-sm text-blue-900">
            💡 这些建议不涉及评价，只提供可能的方向
          </span>
        </div>
      </div>
    </div>
  );
}
