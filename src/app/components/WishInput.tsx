import { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Sparkles } from 'lucide-react';

interface WishInputProps {
  onSubmit: (wish: string) => void;
}

export function WishInput({ onSubmit }: WishInputProps) {
  const [wish, setWish] = useState('');
  const [placeholder] = useState(() => {
    const placeholders = [
      "我已经考上理想大学了，但现在有点迷茫...",
      "我很想申请 UCLA，但不知道自己有没有可能...",
      "我想转专业，但不确定是否是正确的选择...",
      "考研还是工作，我真的不知道该怎么选...",
    ];
    return placeholders[Math.floor(Math.random() * placeholders.length)];
  });

  const handleSubmit = () => {
    if (wish.trim()) {
      onSubmit(wish);
      setWish('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="block text-center text-gray-600">
          用一句话描述你的当前状态
        </label>
        <Textarea
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder={placeholder}
          className="min-h-[120px] resize-none"
        />
      </div>
      <Button
        onClick={handleSubmit}
        disabled={!wish.trim()}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
      >
        <Sparkles className="w-4 h-4 mr-2" />
        开始解析我的心愿
      </Button>
    </div>
  );
}
