import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { ListTodo, CheckCircle2, Circle, Trash2, ArrowLeft } from 'lucide-react';
import {
  getActionPlans,
  toggleActionPlanCompletion,
  deleteActionPlan,
  type ActionPlanItem,
} from '../utils/actionPlanStorage';

const effortLabels = {
  low: '低成本',
  medium: '中等投入',
  high: '需要投入',
};

const effortColors = {
  low: 'text-green-600 bg-green-50',
  medium: 'text-yellow-600 bg-yellow-50',
  high: 'text-orange-600 bg-orange-50',
};

interface ActionPlanViewProps {
  onBack: () => void;
}

export function ActionPlanView({ onBack }: ActionPlanViewProps) {
  const [plans, setPlans] = useState<ActionPlanItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = () => {
    const allPlans = getActionPlans();
    setPlans(allPlans);
  };

  const handleToggleComplete = (planId: string) => {
    toggleActionPlanCompletion(planId);
    loadPlans();
    // 触发更新事件
    window.dispatchEvent(new Event('action-plan-updated'));
  };

  const handleDelete = (planId: string) => {
    if (window.confirm('确定要删除这个行动计划吗？')) {
      deleteActionPlan(planId);
      loadPlans();
      // 触发更新事件
      window.dispatchEvent(new Event('action-plan-updated'));
    }
  };

  const filteredPlans = plans.filter((plan) => {
    if (filter === 'pending') return !plan.completed;
    if (filter === 'completed') return plan.completed;
    return true;
  });

  const pendingCount = plans.filter((p) => !p.completed).length;
  const completedCount = plans.filter((p) => p.completed).length;

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return '今天';
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays} 天前`;
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4 py-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 mb-2">
          <ListTodo className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900">我的行动计划</h2>
        <p className="text-gray-600">管理和追踪你选择的行动方向</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="text-2xl font-bold text-blue-700">{pendingCount}</div>
          <div className="text-sm text-blue-600">进行中</div>
        </Card>
        <Card className="p-4 text-center bg-gradient-to-br from-green-50 to-green-100">
          <div className="text-2xl font-bold text-green-700">{completedCount}</div>
          <div className="text-sm text-green-600">已完成</div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === 'all'
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          全部 ({plans.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === 'pending'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          进行中 ({pendingCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === 'completed'
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          已完成 ({completedCount})
        </button>
      </div>

      {/* Action Plans List */}
      {filteredPlans.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <ListTodo className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="font-medium text-gray-900 mb-2">
            {filter === 'all' && '还没有保存任何行动计划'}
            {filter === 'pending' && '没有进行中的行动计划'}
            {filter === 'completed' && '还没有完成任何行动计划'}
          </h3>
          <p className="text-sm text-gray-600">
            在行动建议中选择并保存你想要执行的行动
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`p-5 transition-all ${
                plan.completed ? 'opacity-60 bg-gray-50' : ''
              }`}
            >
              <div className="space-y-3">
                {/* Plan Header */}
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggleComplete(plan.id)}
                    className="mt-1 flex-shrink-0"
                  >
                    {plan.completed ? (
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-400 hover:text-purple-500 transition-colors" />
                    )}
                  </button>

                  <div className="flex-1 space-y-2">
                    {/* Action Title */}
                    <div className="flex items-start justify-between gap-2">
                      <h4
                        className={`font-medium ${
                          plan.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}
                      >
                        {plan.action.title}
                      </h4>
                      <button
                        onClick={() => handleDelete(plan.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors flex-shrink-0"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Effort Badge */}
                    <span
                      className={`inline-block text-xs px-2 py-1 rounded-full ${
                        effortColors[plan.action.effort]
                      }`}
                    >
                      {effortLabels[plan.action.effort]}
                    </span>

                    {/* Action Description */}
                    <p
                      className={`text-sm leading-relaxed ${
                        plan.completed ? 'text-gray-500' : 'text-gray-600'
                      }`}
                    >
                      {plan.action.description}
                    </p>

                    {/* Wish Context */}
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-xs text-gray-500">
                        相关心愿：
                        <span className="text-gray-700 ml-1">{plan.wish}</span>
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        保存于 {formatDate(plan.savedAt)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Back Button */}
      <Button
        variant="outline"
        onClick={onBack}
        className="w-full"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        返回主页
      </Button>

      {/* Tips */}
      <div className="p-4 bg-blue-50 rounded-lg text-center space-y-2">
        <p className="text-sm text-blue-900">
          💡 点击圆圈可以标记行动为已完成
        </p>
        <p className="text-xs text-blue-700">
          定期回顾你的行动计划，调整适合自己的节奏
        </p>
      </div>
    </div>
  );
}
