'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Sparkles, Download, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AIChatInterface } from '@/components/counseling/AIChatInterface';
import { useSajuStore } from '@/stores/sajuStore';
import { cn } from '@/lib/utils/cn';
import toast from 'react-hot-toast';

export default function ComprehensiveCounselingPage() {
  const router = useRouter();
  const { studentInfo, sajuResult, interpretation, customizedInterpretation } = useSajuStore();
  const [counselingResult, setCounselingResult] = useState<Record<string, unknown> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedSections, setExpandedSections] = useState<string[]>(['summary']);

  useEffect(() => {
    if (!sajuResult || !studentInfo || !interpretation) {
      router.push('/input');
      return;
    }
    generateCounseling();
  }, [sajuResult, studentInfo, interpretation]);

  const generateCounseling = async () => {
    if (!sajuResult || !studentInfo || !interpretation) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/counseling/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'comprehensive',
          sajuResult,
          studentInfo,
          interpretation: { ...interpretation, ...customizedInterpretation },
        }),
      });

      if (!response.ok) throw new Error('상담 생성 실패');

      const data = await response.json();
      setCounselingResult(data.data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('상담 내용 생성 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  if (!studentInfo || !sajuResult || !interpretation) {
    return null;
  }

  const currentInterpretation = { ...interpretation, ...customizedInterpretation };

  const sections = [
    { id: 'summary', title: '종합 요약', icon: '📋' },
    { id: 'personality', title: '성격 분석', icon: '🧠' },
    { id: 'academic', title: '학업 분석', icon: '📚' },
    { id: 'career', title: '진로 분석', icon: '🎯' },
    { id: 'relationship', title: '대인 관계', icon: '👥' },
    { id: 'emotional', title: '정서 관리', icon: '💚' },
    { id: 'family', title: '가족 관계', icon: '🏠' },
    { id: 'yearly', title: '올해의 운세', icon: '🔮' },
    { id: 'advice', title: '종합 조언', icon: '💡' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/counseling" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>상담 선택으로 돌아가기</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-6 text-white mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8" />
            <h1 className="text-2xl font-bold">종합 상담 리포트</h1>
          </div>
          <p className="text-indigo-100">
            {studentInfo.name}님을 위한 완벽한 사주 기반 종합 분석
          </p>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">종합 분석을 진행하고 있습니다</h3>
            <p className="text-gray-500">잠시만 기다려주세요... (시간이 조금 더 걸릴 수 있습니다)</p>
          </div>
        ) : counselingResult ? (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {sections.map((section, idx) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className={cn(
                      'w-full p-4 flex items-center justify-between text-left transition-colors',
                      expandedSections.includes(section.id) ? 'bg-indigo-50' : 'hover:bg-gray-50'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{section.icon}</span>
                      <span className="font-bold text-gray-800">{section.title}</span>
                    </div>
                    {expandedSections.includes(section.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </button>

                  {expandedSections.includes(section.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      className="p-4 border-t"
                    >
                      {section.id === 'summary' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {(counselingResult as Record<string, string>).summary}
                          </p>
                          <div className="grid grid-cols-3 gap-4">
                            {((counselingResult as Record<string, Array<{ label: string; value: string }>>).keyPoints || []).map((point, i) => (
                              <div key={i} className="bg-indigo-50 rounded-xl p-4 text-center">
                                <div className="font-bold text-indigo-700">{point.value}</div>
                                <div className="text-sm text-gray-600">{point.label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.id === 'personality' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {(counselingResult as Record<string, string>).personality}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {((counselingResult as Record<string, string[]>).personalityTraits || []).map((trait, i) => (
                              <span key={i} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                                {trait}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.id === 'academic' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {(counselingResult as Record<string, string>).academic}
                          </p>
                          <ul className="space-y-2">
                            {((counselingResult as Record<string, string[]>).academicTips || []).map((tip, i) => (
                              <li key={i} className="flex items-start gap-2 text-gray-700">
                                <span className="text-blue-500">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {section.id === 'career' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {(counselingResult as Record<string, string>).career}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {((counselingResult as Record<string, string[]>).careerSuggestions || []).map((career, i) => (
                              <span key={i} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                {career}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.id === 'relationship' && (
                        <p className="text-gray-700 leading-relaxed">
                          {(counselingResult as Record<string, string>).relationship}
                        </p>
                      )}

                      {section.id === 'emotional' && (
                        <p className="text-gray-700 leading-relaxed">
                          {(counselingResult as Record<string, string>).emotional}
                        </p>
                      )}

                      {section.id === 'family' && (
                        <p className="text-gray-700 leading-relaxed">
                          {(counselingResult as Record<string, string>).family}
                        </p>
                      )}

                      {section.id === 'yearly' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            {(counselingResult as Record<string, string>).yearly}
                          </p>
                          <div className="grid grid-cols-4 gap-2">
                            {((counselingResult as Record<string, Array<{ season: string; luck: string }>>).seasonalLuck || []).map((season, i) => (
                              <div key={i} className="bg-amber-50 rounded-xl p-3 text-center">
                                <div className="font-semibold text-amber-800">{season.season}</div>
                                <div className="text-sm text-gray-600">{season.luck}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {section.id === 'advice' && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed font-medium">
                            {(counselingResult as Record<string, string>).finalAdvice}
                          </p>
                          <div className="bg-indigo-50 rounded-xl p-4 text-center">
                            <p className="text-indigo-700 italic text-lg">
                              "{(counselingResult as Record<string, string>).lifeMotto}"
                            </p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="space-y-6">
              {/* AI 채팅 */}
              <AIChatInterface
                sajuContext={currentInterpretation}
                counselingContext={counselingResult}
                studentInfo={studentInfo}
              />

              {/* 다운로드 버튼 */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => toast.success('PDF 다운로드 기능은 곧 제공될 예정입니다.')}
              >
                <Download className="w-4 h-4 mr-2" />
                종합 리포트 PDF 다운로드
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <p className="text-gray-500 mb-4">상담 내용을 불러올 수 없습니다.</p>
            <Button onClick={generateCounseling}>다시 시도</Button>
          </div>
        )}
      </div>
    </div>
  );
}
