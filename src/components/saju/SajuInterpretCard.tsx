'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Check, RefreshCw, MessageSquare, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';

interface SajuInterpretCardProps {
  title: string;
  content: string | Record<string, unknown>;
  sectionKey: string;
  onRegenerate: (sectionKey: string, feedback: string) => Promise<void>;
  onAccept: (sectionKey: string) => void;
  isRegenerating?: boolean;
  isAccepted?: boolean;
}

const sectionIcons: Record<string, string> = {
  corePersonality: '🧠',
  academicPotential: '📚',
  socialRelations: '👥',
  emotionalPattern: '💚',
  careerDirection: '🎯',
  summary: '📋',
  personality: '🧠',
  intellect: '📚',
  careerAptitude: '🎯',
  healthTendency: '💪',
  luckyFactors: '🍀',
  yearFortune: '⭐',
  parentAdvice: '👨‍👩‍👧',
};

export function SajuInterpretCard({
  title,
  content,
  sectionKey,
  onRegenerate,
  onAccept,
  isRegenerating = false,
  isAccepted = false,
}: SajuInterpretCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState('');

  const icon = sectionIcons[sectionKey] || '📌';

  const handleRegenerate = async () => {
    if (!feedback.trim()) return;
    await onRegenerate(sectionKey, feedback);
    setShowFeedback(false);
    setFeedback('');
  };

  const renderContent = () => {
    if (typeof content === 'string') {
      return <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{content}</p>;
    }

    if (typeof content === 'object' && content !== null) {
      const entries = Object.entries(content).filter(([key]) => key !== 'title');

      return (
        <div className="space-y-4">
          {entries.map(([key, value]) => {
            if (typeof value === 'string') {
              return (
                <div key={key}>
                  <p className="text-gray-700 leading-relaxed">{value}</p>
                </div>
              );
            }

            if (Array.isArray(value)) {
              return (
                <div key={key}>
                  <h4 className="text-sm font-semibold text-gray-600 mb-2 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {value.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-sm bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full"
                      >
                        {typeof item === 'object' ? JSON.stringify(item) : item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            }

            return null;
          })}
        </div>
      );
    }

    return null;
  };

  return (
    <motion.div
      layout
      className={cn(
        'bg-white rounded-2xl shadow-md overflow-hidden border-2 transition-colors',
        isAccepted ? 'border-green-300 bg-green-50/50' : 'border-transparent'
      )}
    >
      {/* 헤더 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div className="text-left">
            <h3 className="font-bold text-gray-800">{title}</h3>
            {isAccepted && (
              <span className="text-xs text-green-600 flex items-center gap-1">
                <Check className="w-3 h-3" /> 확정됨
              </span>
            )}
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {/* 내용 */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 border-t">
              {isRegenerating ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-indigo-600" />
                  <span className="ml-2 text-gray-600">새로운 해석을 생성하고 있습니다...</span>
                </div>
              ) : (
                renderContent()
              )}

              {/* 액션 버튼 */}
              {!isAccepted && !isRegenerating && (
                <div className="mt-6 pt-4 border-t">
                  {!showFeedback ? (
                    <div className="flex gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onAccept(sectionKey)}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        이게 맞아요
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFeedback(true)}
                      >
                        <MessageSquare className="w-4 h-4 mr-1" />
                        나와 다른 것 같아요
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-600">
                        어떤 부분이 다른가요? 피드백을 주시면 다시 해석해드릴게요.
                      </p>
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="예: 저는 내성적인 편이에요 / 수학을 잘 못해요 / 친구가 많은 편이에요"
                        className="w-full p-3 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        rows={3}
                      />
                      <div className="flex gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={handleRegenerate}
                          disabled={!feedback.trim()}
                        >
                          <RefreshCw className="w-4 h-4 mr-1" />
                          다시 해석하기
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setShowFeedback(false);
                            setFeedback('');
                          }}
                        >
                          취소
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
