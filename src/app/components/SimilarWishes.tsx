import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Users, TrendingUp, MapPin } from 'lucide-react';

export interface PathData {
  stage: string;
  percentage: number;
  count: number;
}

export interface NextAction {
  action: string;
  frequency: number;
}

interface SimilarWishesProps {
  pathData: PathData[];
  nextActions: NextAction[];
  totalUsers: number;
}

export function SimilarWishes({ pathData, nextActions, totalUsers }: SimilarWishesProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-semibold">同愿社区</h3>
        <p className="text-sm text-gray-600">
          与你有相似心愿的 <span className="font-semibold text-purple-600">{totalUsers}</span> 位用户
        </p>
      </div>

      {/* 阶段分布 */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-purple-600" />
          <h4 className="font-medium">目标阶段分布</h4>
        </div>
        <div className="space-y-4">
          {pathData.map((data, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">{data.stage}</span>
                <span className="font-medium text-purple-600">
                  {data.percentage}% ({data.count}人)
                </span>
              </div>
              <Progress value={data.percentage} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* 高频行动 */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h4 className="font-medium">高频下一步行动</h4>
        </div>
        <div className="space-y-3">
          {nextActions.map((action, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-sm font-semibold text-blue-600">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm">{action.action}</p>
                <p className="text-xs text-gray-500">
                  {action.frequency} 位用户选择了这个方向
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}