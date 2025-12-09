'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { BirthInfoForm, BirthFormData } from '@/components/saju/BirthInfoForm';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function InputPage() {
  const router = useRouter();
  const { setStudentInfo, setSajuResult } = useSajuStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: BirthFormData) => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/saju/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: data.year,
          month: data.month,
          day: data.day,
          hour: data.birthTimeUnknown ? undefined : data.hour,
          gender: data.gender,
        }),
      });

      if (!response.ok) {
        throw new Error('사주 계산에 실패했습니다.');
      }

      const result = await response.json();

      setStudentInfo({
        name: data.name,
        birthYear: data.year,
        birthMonth: data.month,
        birthDay: data.day,
        birthHour: data.birthTimeUnknown ? undefined : data.hour,
        gender: data.gender,
        school: data.school,
        grade: data.grade ? parseInt(data.grade.replace(/[^0-9]/g, '')) || undefined : undefined,
      });

      setSajuResult(result.data);

      toast.success('사주 분석이 완료되었습니다!');
      router.push('/saju-result');
    } catch (error) {
      console.error('Error:', error);
      toast.error('사주 계산 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>홈으로</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6" />
              <h1 className="text-2xl font-bold">사주 정보 입력</h1>
            </div>
            <p className="text-indigo-200">
              정확한 분석을 위해 생년월일시를 입력해주세요
            </p>
          </div>

          <div className="p-6">
            <BirthInfoForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </motion.div>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <div className="bg-white rounded-2xl p-8 text-center max-w-sm mx-4">
              <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                사주를 분석하고 있습니다
              </h3>
              <p className="text-gray-500 text-sm">
                잠시만 기다려주세요...
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
