import { Card } from './ui/card';
import { Sparkles } from 'lucide-react';

export function LoadingAnalysis() {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center animate-pulse">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold">AI 正在解析你的心愿...</h3>
          <p className="text-sm text-gray-500">识别目标类型和状态</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="space-y-2">
          <div className="h-3 bg-gradient-to-r from-purple-200 to-transparent rounded-full animate-pulse" />
          <div className="h-3 bg-gradient-to-r from-pink-200 to-transparent rounded-full animate-pulse delay-100" />
          <div className="h-3 bg-gradient-to-r from-blue-200 to-transparent rounded-full animate-pulse delay-200" />
        </div>

        <div className="text-center text-sm text-gray-500 pt-2">
          ✨ 正在匹配相似轨迹用户...
        </div>
      </div>
    </Card>
  );
}
