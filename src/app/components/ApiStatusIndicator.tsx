import { Badge } from './ui/badge';
import { Cpu, Sparkles } from 'lucide-react';
import { USE_REAL_API } from '../utils/deepseekAPI';

export function ApiStatusIndicator() {
  return (
    <Badge 
      variant="outline" 
      className={`gap-1.5 ${
        USE_REAL_API 
          ? 'bg-green-50 text-green-700 border-green-200' 
          : 'bg-gray-50 text-gray-600 border-gray-200'
      }`}
    >
      {USE_REAL_API ? (
        <>
          <Sparkles className="w-3 h-3" />
          <span className="text-xs">DeepSeek AI</span>
        </>
      ) : (
        <>
          <Cpu className="w-3 h-3" />
          <span className="text-xs">模拟模式</span>
        </>
      )}
    </Badge>
  );
}
