import { Card } from './ui/card';
import { Button } from './ui/button';
import { Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { saveActionPlans } from '../utils/actionPlanStorage';
import { toast } from 'sonner';

export interface Action {
  title: string;
  description: string;
  effort: 'low' | 'medium' | 'high';
}

interface ActionGuidanceProps {
  actions: Action[];
  currentWish?: string;
}

const effortLabels = {
  low: '低成本',
  medium: '中等投入',
  high: '需要投入'
};

const effortColors = {
  low: 'text-green-600 bg-green-50',
  medium: 'text-yellow-600 bg-yellow-50',
  high: 'text-orange-600 bg-orange-50'
};

export function ActionGuidance({ actions, currentWish }: ActionGuidanceProps) {
  const [selectedActions, setSelectedActions] = useState<Set<number>>(new Set());

  const toggleAction = (index: number) => {
    const newSelected = new Set(selectedActions);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedActions(newSelected);
  };

  const savePlans = () => {
    const selectedActionDetails = Array.from(selectedActions).map(index => actions[index]);
    saveActionPlans(currentWish || '未知心愿', selectedActionDetails);
    
    // 触发更新事件
    window.dispatchEvent(new Event('action-plan-updated'));
    
    // 显示成功提示并清空选择
    setSelectedActions(new Set());
    
    // 可以添加一个成功提示
    toast.success('✓ 行动计划已保存！在右上角可以查看你的行动计划。', {
      duration: 3000
    });
  };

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

      <div className="space-y-3">
        {actions.map((action, index) => (
          <Card
            key={index}
            className={`p-5 cursor-pointer transition-all ${
              selectedActions.has(index)
                ? 'border-2 border-purple-500 shadow-md'
                : 'hover:shadow-md'
            }`}
            onClick={() => toggleAction(index)}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{action.title}</h4>
                    {selectedActions.has(index) && (
                      <CheckCircle2 className="w-5 h-5 text-purple-600" />
                    )}
                  </div>
                  <span
                    className={`inline-block text-xs px-2 py-1 rounded-full ${
                      effortColors[action.effort]
                    }`}
                  >
                    {effortLabels[action.effort]}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {action.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {selectedActions.size > 0 && (
        <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <div className="text-center space-y-3">
            <p className="text-sm text-green-800">
              ✓ 已选择 {selectedActions.size} 个行动方向
            </p>
            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={savePlans}>
              保存我的行动计划
            </Button>
          </div>
        </Card>
      )}

      <div className="p-4 bg-blue-50 rounded-lg text-center space-y-2">
        <p className="text-sm text-blue-900">
          💡 这些建议不涉及评价，只提供可能的方向
        </p>
        <p className="text-xs text-blue-700">
          你可以选择适合自己的行动，也可以探索其他路径
        </p>
      </div>
    </div>
  );
}