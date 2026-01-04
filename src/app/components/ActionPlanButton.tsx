import { useState, useEffect } from 'react';
import { ListTodo } from 'lucide-react';
import { getPendingActionCount } from '../utils/actionPlanStorage';

interface ActionPlanButtonProps {
  onClick: () => void;
}

export function ActionPlanButton({ onClick }: ActionPlanButtonProps) {
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    // 初始加载
    updateCount();

    // 监听行动计划更新事件
    const handleUpdate = () => {
      updateCount();
    };

    window.addEventListener('action-plan-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('action-plan-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const updateCount = () => {
    const count = getPendingActionCount();
    setPendingCount(count);
  };

  return (
    <button
      onClick={onClick}
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-green-50 transition-all group"
      title="查看我的行动计划"
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
        <ListTodo className="w-4 h-4" />
      </div>
      {pendingCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
          {pendingCount > 9 ? '9+' : pendingCount}
        </span>
      )}
      <span className="text-sm font-medium text-gray-700 hidden sm:block">
        行动计划
      </span>
    </button>
  );
}
