'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  RefreshCw,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { SajuPillar } from '@/components/saju/SajuPillar';
import { FiveElementChart } from '@/components/saju/FiveElementChart';
import { SajuInterpretCard } from '@/components/saju/SajuInterpretCard';
import { useSajuStore } from '@/stores/sajuStore';
import toast from 'react-hot-toast';

export default function SajuResultPage() {
  const router = useRouter();
  const {
    studentInfo,
    sajuResult,
    interpretation,
    setInterpretation,
    customizedInterpretation,
    setCustomizedInterpretation,
    acceptedSections,
    setAcceptedSections,
  } = useSajuStore();

  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState<string | null>(null);

  useEffect(() => {
    if (!sajuResult || !studentInfo) {
      router.push('/input');
      return;
    }

    if (!interpretation) {
      generateInterpretation();
    }
  }, [sajuResult, studentInfo]);

  const generateInterpretation = async () => {
    if (!sajuResult || !studentInfo) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/saju/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuResult,
          studentInfo,
        }),
      });

      if (!response.ok) throw new Error('해석 생성 실패');

      const data = await response.json();
      setInterpretation(data.data);
    } catch (error) {
      console.error('Error:', error);
      toast.error('사주 해석 생성 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async (sectionKey: string, feedback: string) => {
    if (!sajuResult || !studentInfo || !interpretation) return;

    setIsRegenerating(sectionKey);
    try {
      const response = await fetch('/api/saju/regenerate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuResult,
          studentInfo,
          sectionKey,
          feedback,
          currentContent: interpretation[sectionKey as keyof typeof interpretation],
        }),
      });

      if (!response.ok) throw new Error('재생성 실패');

      const data = await response.json();

      setCustomizedInterpretation({
        ...customizedInterpretation,
        [sectionKey]: data.data.content,
      });

      toast.success('해석이 수정되었습니다.');
    } catch (error) {
      console.error('Error:', error);
      toast.error('재생성 중 오류가 발생했습니다.');
    } finally {
      setIsRegenerating(null);
    }
  };

  const handleAccept = (sectionKey: string) => {
    if (!acceptedSections.includes(sectionKey)) {
      setAcceptedSections([...acceptedSections, sectionKey]);
      toast.success('이 섹션을 수락했습니다.');
    }
  };

  const allSectionsAccepted =
    interpretation &&
    ['personality', 'intellect', 'socialRelations', 'careerAptitude', 'healthTendency'].every(
      (key) => acceptedSections.includes(key)
    );

  if (!sajuResult || !studentInfo) {
    return null;
  }

  const currentInterpretation = interpretation
    ? {
        ...interpretation,
        ...customizedInterpretation,
      }
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/input" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" />
          <span>다시 입력하기</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6" />
              <h1 className="text-2xl font-bold">{studentInfo.name}님의 사주 분석</h1>
            </div>
            <p className="text-indigo-200">
              {studentInfo.birthYear}년 {studentInfo.birthMonth}월 {studentInfo.birthDay}일
              {studentInfo.birthHour !== undefined && ` ${studentInfo.birthHour}시`} 생
            </p>
          </div>

          <div className="p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">사주팔자</h2>
            <div className="grid grid-cols-4 gap-4 mb-8">
              <SajuPillar pillar={sajuResult.pillars.year} label="년주" position="year" />
              <SajuPillar pillar={sajuResult.pillars.month} label="월주" position="month" />
              <SajuPillar pillar={sajuResult.pillars.day} label="일주" position="day" />
              <SajuPillar
                pillar={sajuResult.pillars.hour || { stem: '?', branch: '?' }}
                label="시주"
                position="hour"
                isUnknown={!sajuResult.pillars.hour}
              />
            </div>

            <h2 className="text-lg font-bold text-gray-800 mb-4">오행 분포</h2>
            <FiveElementChart data={sajuResult.fiveElements} />
          </div>
        </motion.div>

        {isLoading ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">AI가 사주를 해석하고 있습니다</h3>
            <p className="text-gray-500">잠시만 기다려주세요...</p>
          </div>
        ) : currentInterpretation ? (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800">AI 해석 결과</h2>
            <p className="text-gray-600 text-sm">
              각 해석을 확인하고, 맞지 않는 부분이 있다면 피드백을 통해 수정할 수 있습니다.
            </p>

            <SajuInterpretCard
              title="핵심 성격"
              content={currentInterpretation.personality.content}
              sectionKey="personality"
              onRegenerate={handleRegenerate}
              onAccept={handleAccept}
              isRegenerating={isRegenerating === 'personality'}
              isAccepted={acceptedSections.includes('personality')}
            />

            <SajuInterpretCard
              title="학업 잠재력"
              content={currentInterpretation.intellect.content}
              sectionKey="intellect"
              onRegenerate={handleRegenerate}
              onAccept={handleAccept}
              isRegenerating={isRegenerating === 'intellect'}
              isAccepted={acceptedSections.includes('intellect')}
            />

            <SajuInterpretCard
              title="대인관계"
              content={currentInterpretation.socialRelations.content}
              sectionKey="socialRelations"
              onRegenerate={handleRegenerate}
              onAccept={handleAccept}
              isRegenerating={isRegenerating === 'socialRelations'}
              isAccepted={acceptedSections.includes('socialRelations')}
            />

            <SajuInterpretCard
              title="진로 방향"
              content={currentInterpretation.careerAptitude.content}
              sectionKey="careerAptitude"
              onRegenerate={handleRegenerate}
              onAccept={handleAccept}
              isRegenerating={isRegenerating === 'careerAptitude'}
              isAccepted={acceptedSections.includes('careerAptitude')}
            />

            <SajuInterpretCard
              title="건강 및 정서"
              content={currentInterpretation.healthTendency.content}
              sectionKey="healthTendency"
              onRegenerate={handleRegenerate}
              onAccept={handleAccept}
              isRegenerating={isRegenerating === 'healthTendency'}
              isAccepted={acceptedSections.includes('healthTendency')}
            />

            {allSectionsAccepted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="font-bold text-green-800">모든 해석이 완료되었습니다!</h3>
                </div>
                <p className="text-green-700 mb-4">
                  이제 맞춤형 상담을 받을 수 있습니다. 원하는 상담 유형을 선택해주세요.
                </p>
                <Link href="/counseling">
                  <Button className="bg-green-600 hover:bg-green-700">
                    상담 시작하기
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </motion.div>
            )}

            {!allSectionsAccepted && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
                <p className="text-indigo-700 text-sm">
                  모든 섹션을 수락하면 맞춤 상담을 시작할 수 있습니다.
                  현재 {acceptedSections.length}/5 섹션 수락됨
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <p className="text-gray-500 mb-4">해석을 생성할 수 없습니다.</p>
            <Button onClick={generateInterpretation}>
              <RefreshCw className="w-4 h-4 mr-2" />
              다시 시도
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
