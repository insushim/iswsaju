'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Home, Download } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { AIChatInterface } from '@/components/counseling/AIChatInterface';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function FamilyCounselingPage() {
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
          type: 'family',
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
          className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-3xl p-6 text-white mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <Home className="w-8 h-8" />
            <h1 className="text-2xl font-bold">가족 관계 상담</h1>
          </div>
          <p className="text-amber-100">
            {studentInfo.name}님의 가족 관계 패턴과 소통 개선 방법
          </p>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-amber-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">가족 관계 분석을 진행하고 있습니다</h3>
            <p className="text-gray-500">잠시만 기다려주세요...</p>
          </div>
        ) : counselingResult ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* 가족 내 역할 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  가족 내 역할
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {(counselingResult as Record<string, string>).familyRole}
                </p>
              </motion.div>

              {/* 부모와의 관계 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-amber-50 rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">👨‍👩‍👧</span>
                  부모님과의 관계
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {(counselingResult as Record<string, string>).parentRelationship}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4">
                    <h3 className="font-semibold text-blue-700 mb-2">아버지와의 관계</h3>
                    <p className="text-sm text-gray-600">
                      {(counselingResult as Record<string, string>).fatherRelationship}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4">
                    <h3 className="font-semibold text-pink-700 mb-2">어머니와의 관계</h3>
                    <p className="text-sm text-gray-600">
                      {(counselingResult as Record<string, string>).motherRelationship}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 소통 스타일 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💬</span>
                  가족 소통 스타일
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {(counselingResult as Record<string, string>).communicationStyle}
                </p>
              </motion.div>

              {/* 갈등 패턴 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-rose-50 rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-rose-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  가족 갈등 패턴
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {(counselingResult as Record<string, string>).conflictPattern}
                </p>
                <ul className="space-y-2">
                  {((counselingResult as Record<string, string[]>).conflictResolutions || []).map((resolution, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-rose-500">•</span>
                      {resolution}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 관계 개선 팁 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-lg p-6"
              >
                <h2 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  가족 관계 개선 팁
                </h2>
                <ul className="space-y-3">
                  {((counselingResult as Record<string, Array<{ tip: string; description: string }>>).improvementTips || []).map((item, idx) => (
                    <li key={idx} className="bg-white rounded-xl p-4">
                      <div className="font-semibold text-amber-700 mb-1">{item.tip}</div>
                      <div className="text-sm text-gray-600">{item.description}</div>
                    </li>
                  ))}
                </ul>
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
