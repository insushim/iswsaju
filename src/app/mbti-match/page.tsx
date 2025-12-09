'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Sparkles, Download, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { MBTIMatchResult } from '@/components/mbti/MBTIMatchResult';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function MBTIMatchPage() {
  const router = useRouter();
  const { studentInfo, sajuResult, interpretation, customizedInterpretation, mbtiResult, setMbtiResult } = useSajuStore();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!sajuResult || !studentInfo || !interpretation) {
      router.push('/input');
      return;
    }

    if (!mbtiResult) {
      generateMBTI();
    }
  }, [sajuResult, studentInfo, interpretation]);

  const generateMBTI = async () => {
    if (!sajuResult || !studentInfo || !interpretation) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/mbti/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuResult,
          studentInfo,
          interpretation: { ...interpretation, ...customizedInterpretation },
        }),
      });

      if (!response.ok) throw new Error('MBTI 매칭 실패');

      const data = await response.json();
      setMbtiResult(data.data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('MBTI 분석 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!studentInfo || !sajuResult || !interpretation) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/counseling" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>상담 선택으로 돌아가기</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">사주 기반 MBTI 분석</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {studentInfo.name}님의 MBTI 매칭
          </h1>
          <p className="text-gray-600">
            사주 분석 결과를 바탕으로 예측한 MBTI 유형입니다
          </p>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">MBTI를 분석하고 있습니다</h3>
            <p className="text-gray-500">사주 정보를 기반으로 MBTI 유형을 예측하고 있습니다...</p>
          </div>
        ) : mbtiResult ? (
          <div className="space-y-6">
            <MBTIMatchResult mbtiResult={mbtiResult} />

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={generateMBTI}
                className="flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                다시 분석하기
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.success('PDF 다운로드 기능은 곧 제공될 예정입니다.')}
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                결과 PDF 다운로드
              </Button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-indigo-50 rounded-2xl p-6 text-center"
            >
              <p className="text-indigo-700 text-sm">
                💡 이 분석은 사주의 오행 분포와 십신 관계를 기반으로 예측한 것입니다.
                <br />
                실제 MBTI 검사 결과와 다를 수 있으며, 재미로 참고해주세요!
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <p className="text-gray-500 mb-4">MBTI 분석을 불러올 수 없습니다.</p>
            <Button onClick={generateMBTI}>분석 시작</Button>
          </div>
        )}
      </div>
    </div>
  );
}
