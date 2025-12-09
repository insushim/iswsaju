'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, BookOpen, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AIChatInterface } from '@/components/counseling/AIChatInterface';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function AcademicCounselingPage() {
  const router = useRouter();
  const { studentInfo, sajuResult, interpretation, customizedInterpretation } = useSajuStore();
  const [counselingResult, setCounselingResult] = useState<Record<string, unknown> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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
          type: 'academic',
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

  if (!studentInfo || !sajuResult || !interpretation) {
    return null;
  }

  const currentInterpretation = { ...interpretation, ...customizedInterpretation };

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
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-6 text-white mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8" />
            <h1 className="text-2xl font-bold">학업 상담</h1>
          </div>
          <p className="text-blue-100">
            {studentInfo.name}님의 사주를 바탕으로 한 맞춤형 학업 조언
          </p>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">상담 내용을 생성하고 있습니다</h3>
            <p className="text-gray-500">잠시만 기다려주세요...</p>
          </div>
        ) : counselingResult ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* 학습 스타일 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📖</span>
                  학습 스타일 분석
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {(counselingResult as Record<string, string>).learningStyle}
                </p>
              </motion.div>

              {/* 집중력 패턴 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎯</span>
                  집중력 패턴
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {(counselingResult as Record<string, string>).focusPattern}
                </p>
              </motion.div>

              {/* 강점 과목 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-blue-50 rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  강점 과목
                </h2>
                <div className="flex flex-wrap gap-2">
                  {((counselingResult as Record<string, string[]>).strengthSubjects || []).map((subject, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* 학습 전략 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  맞춤 학습 전략
                </h2>
                <ul className="space-y-2">
                  {((counselingResult as Record<string, string[]>).studyStrategies || []).map((strategy, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-blue-500">•</span>
                      {strategy}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 시험 운 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🔮</span>
                  시험 운세
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {(counselingResult as Record<string, string>).examLuck}
                </p>
              </motion.div>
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
                상담 결과 PDF 다운로드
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
