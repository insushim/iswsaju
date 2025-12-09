'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { CounselingModeCard } from '@/components/counseling/CounselingModeCard';
import { useSajuStore } from '@/stores/sajuStore';

const counselingModes = [
  {
    id: 'academic',
    title: '학업 상담',
    description: '학습 스타일, 집중력, 시험 운 등 학업 관련 맞춤 조언',
    icon: '📚',
    color: 'from-blue-500 to-cyan-500',
    href: '/counseling/academic',
  },
  {
    id: 'career',
    title: '진로 상담',
    description: '적성, 재능, 미래 직업 방향에 대한 심층 분석',
    icon: '🎯',
    color: 'from-purple-500 to-pink-500',
    href: '/counseling/career',
  },
  {
    id: 'relationship',
    title: '교우 관계 상담',
    description: '친구 관계, 대인 관계 패턴 및 개선 방향',
    icon: '👥',
    color: 'from-green-500 to-teal-500',
    href: '/counseling/relationship',
  },
  {
    id: 'mental',
    title: '정서 상담',
    description: '감정 패턴, 스트레스 관리, 마음 건강 케어',
    icon: '💚',
    color: 'from-rose-500 to-orange-500',
    href: '/counseling/mental',
  },
  {
    id: 'family',
    title: '가족 관계 상담',
    description: '부모님과의 관계, 형제 관계 개선 방향',
    icon: '🏠',
    color: 'from-amber-500 to-yellow-500',
    href: '/counseling/family',
  },
  {
    id: 'comprehensive',
    title: '종합 상담',
    description: '모든 영역을 아우르는 종합적인 상담 리포트',
    icon: '✨',
    color: 'from-indigo-500 to-purple-500',
    href: '/counseling/comprehensive',
  },
  {
    id: 'physiognomy',
    title: '관상 스타일링',
    description: '사주에 맞는 이상적인 관상과 얼굴 스타일링 조언',
    icon: '👤',
    color: 'from-pink-500 to-rose-500',
    href: '/physiognomy',
  },
  {
    id: 'fengshui',
    title: '풍수지리',
    description: '층수, 방위, 인테리어 등 주거 환경 가이드',
    icon: '🏡',
    color: 'from-emerald-500 to-teal-500',
    href: '/fengshui',
  },
];

export default function CounselingPage() {
  const router = useRouter();
  const { studentInfo, sajuResult, interpretation, acceptedSections } = useSajuStore();

  useEffect(() => {
    if (!sajuResult || !studentInfo || !interpretation) {
      router.push('/input');
      return;
    }

    const requiredSections = ['personality', 'intellect', 'socialRelations', 'careerAptitude', 'healthTendency'];
    const allAccepted = requiredSections.every((key) => acceptedSections.includes(key));

    if (!allAccepted) {
      router.push('/saju-result');
    }
  }, [sajuResult, studentInfo, interpretation, acceptedSections]);

  if (!studentInfo || !sajuResult) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/saju-result" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>사주 결과로 돌아가기</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">맞춤형 AI 상담</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {studentInfo.name}님을 위한 상담
          </h1>
          <p className="text-gray-600">
            사주 분석 결과를 바탕으로 원하는 상담 유형을 선택해주세요
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {counselingModes.map((mode, idx) => (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <CounselingModeCard
                title={mode.title}
                description={mode.description}
                icon={mode.icon}
                color={mode.color}
                href={mode.href}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <Link
            href="/mbti-match"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            <span>🔮 MBTI 매칭 분석도 확인해보세요</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
