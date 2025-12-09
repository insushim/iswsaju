'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Compass, Download, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { FengshuiResult } from '@/components/fengshui/FengshuiResult';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function FengshuiPage() {
  const router = useRouter();
  const { studentInfo, sajuResult, interpretation } = useSajuStore();
  const [fengshuiData, setFengshuiData] = useState<Record<string, unknown> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!sajuResult || !studentInfo) {
      router.push('/input');
      return;
    }
    generateFengshui();
  }, [sajuResult, studentInfo]);

  const generateFengshui = async () => {
    if (!sajuResult || !studentInfo) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/fengshui', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuResult,
          studentInfo,
        }),
      });

      if (!response.ok) throw new Error('풍수 분석 실패');

      const data = await response.json();
      setFengshuiData(data.data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('풍수 분석 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!studentInfo || !sajuResult) {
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
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
            <Compass className="w-4 h-4" />
            <span className="text-sm font-medium">사주 기반 풍수지리</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {studentInfo.name}님의 풍수 가이드
          </h1>
          <p className="text-gray-600">
            사주를 바탕으로 분석한 이상적인 주거 환경과 공간 배치
          </p>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-emerald-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">풍수를 분석하고 있습니다</h3>
            <p className="text-gray-500">사주 정보를 기반으로 이상적인 주거 환경을 분석하고 있습니다...</p>
          </div>
        ) : fengshuiData ? (
          <div className="space-y-6">
            <FengshuiResult data={fengshuiData as Parameters<typeof FengshuiResult>[0]['data']} />

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={generateFengshui}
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
              className="bg-emerald-50 rounded-2xl p-6 text-center"
            >
              <p className="text-emerald-700 text-sm">
                💡 이 분석은 사주의 오행 분포와 용신을 기반으로 한 풍수지리 참고 자료입니다.
                <br />
                실제 주거 선택 시 다양한 현실적 요소들과 함께 고려해주세요!
              </p>
            </motion.div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <p className="text-gray-500 mb-4">풍수 분석을 불러올 수 없습니다.</p>
            <Button onClick={generateFengshui}>분석 시작</Button>
          </div>
        )}
      </div>
    </div>
  );
}
