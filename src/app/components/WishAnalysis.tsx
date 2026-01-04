import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Brain, Target, TrendingUp } from 'lucide-react';

export interface AnalysisResult {
  type: string;
  status: string;
  achievement?: string;
  confidence: 'high' | 'medium' | 'low';
  emotion: string;
}

interface WishAnalysisProps {
  result: AnalysisResult;
}

const confidenceColors = {
  high: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-gray-100 text-gray-800'
};

const confidenceLabels = {
  high: '高置信度',
  medium: '中置信度',
  low: '低置信度'
};

const typeIcons = {
  '学习发展': Target,
  '心理状态': Brain,
  '生活方向': TrendingUp
};

export function WishAnalysis({ result }: WishAnalysisProps) {
  const Icon = typeIcons[result.type as keyof typeof typeIcons] || Target;

  return (
    <Card className="p-6 space-y-6 border-2 border-purple-100">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
            <Icon className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold">AI 心愿解析</h3>
            <p className="text-sm text-gray-500">智能识别你的目标轨迹</p>
          </div>
        </div>
        <Badge className={confidenceColors[result.confidence]}>
          {confidenceLabels[result.confidence]}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-sm text-gray-500">心愿类型</p>
          <p className="font-medium">{result.type}</p>
        </div>
        <div className="space-y-1">
          <p className="text-sm text-gray-500">目标状态</p>
          <p className="font-medium">{result.status}</p>
        </div>
      </div>

      {result.achievement && (
        <div className="space-y-1 p-4 bg-purple-50 rounded-lg">
          <p className="text-sm text-gray-600">隐性成就推断</p>
          <p className="font-medium text-purple-900">{result.achievement}</p>
        </div>
      )}

      <div className="space-y-1 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">情感基调</p>
        <p className="font-medium text-blue-900">{result.emotion}</p>
      </div>
    </Card>
  );
}
