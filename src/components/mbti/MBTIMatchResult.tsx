'use client';

import { motion } from 'framer-motion';
import { Sparkles, Brain, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { MBTIResult } from '@/types/saju';

interface MBTIMatchResultProps {
  mbtiResult: MBTIResult;
}

const mbtiColors: Record<string, string> = {
  INTJ: 'from-purple-600 to-indigo-600',
  INTP: 'from-blue-600 to-cyan-600',
  ENTJ: 'from-rose-600 to-pink-600',
  ENTP: 'from-orange-500 to-amber-500',
  INFJ: 'from-teal-500 to-emerald-500',
  INFP: 'from-violet-500 to-purple-500',
  ENFJ: 'from-green-500 to-teal-500',
  ENFP: 'from-yellow-500 to-orange-500',
  ISTJ: 'from-slate-600 to-gray-600',
  ISFJ: 'from-sky-500 to-blue-500',
  ESTJ: 'from-red-600 to-rose-600',
  ESFJ: 'from-pink-500 to-rose-500',
  ISTP: 'from-zinc-600 to-slate-600',
  ISFP: 'from-emerald-500 to-green-500',
  ESTP: 'from-amber-600 to-yellow-600',
  ESFP: 'from-fuchsia-500 to-pink-500',
};

export function MBTIMatchResult({ mbtiResult }: MBTIMatchResultProps) {
  const { primaryMBTI, secondaryMBTI, mbtiDescription, sajuMBTIFusion, studentApplications, funFacts } = mbtiResult;

  return (
    <div className="space-y-6">
      {/* 메인 MBTI 결과 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn(
          'relative rounded-3xl p-8 text-white overflow-hidden',
          'bg-gradient-to-br',
          mbtiColors[primaryMBTI.type] || 'from-indigo-600 to-purple-600'
        )}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white blur-3xl" />
          <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-white blur-3xl" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm opacity-80">사주 기반 MBTI 매칭 결과</span>
          </div>

          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-6xl font-black tracking-wider">{primaryMBTI.type}</h2>
            <div className="pb-2">
              <div className="text-lg font-semibold">{primaryMBTI.koreanName}</div>
              <div className="text-sm opacity-80">{primaryMBTI.nickname}</div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm mb-1">
              <span>매칭 신뢰도</span>
              <span>{primaryMBTI.confidence}%</span>
            </div>
            <div className="h-2 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${primaryMBTI.confidence}%` }}
                transition={{ delay: 0.5, duration: 1 }}
                className="h-full bg-white rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {primaryMBTI.matchingReasons.map((reason, idx) => (
              <div key={idx} className="bg-white/20 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold mb-1">{reason.tendency}</div>
                <div className="text-xs opacity-80">{reason.dimension}</div>
                <div
                  className={cn(
                    'text-xs mt-1 px-2 py-0.5 rounded-full inline-block',
                    reason.strength === '강함' ? 'bg-white/40' : 'bg-white/20'
                  )}
                >
                  {reason.strength}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* 2차 MBTI */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-3">🔄 다음으로 가능한 유형</h3>
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'text-2xl font-bold px-4 py-2 rounded-xl text-white bg-gradient-to-br',
              mbtiColors[secondaryMBTI.type] || 'from-gray-500 to-gray-600'
            )}
          >
            {secondaryMBTI.type}
          </div>
          <div>
            <div className="font-medium text-gray-800">{secondaryMBTI.koreanName}</div>
            <div className="text-sm text-gray-500">신뢰도 {secondaryMBTI.confidence}%</div>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-3 bg-gray-50 p-3 rounded-lg">
          💡 {secondaryMBTI.differenceFromPrimary}
        </p>
      </motion.div>

      {/* 상세 설명 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-indigo-500" />
          {primaryMBTI.type} 상세 분석
        </h3>

        <p className="text-gray-700 mb-4">{mbtiDescription.overview}</p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-green-50 rounded-xl p-4">
            <h4 className="font-semibold text-green-800 mb-2">✨ 강점</h4>
            <div className="flex flex-wrap gap-2">
              {mbtiDescription.strengths.map((s, idx) => (
                <span key={idx} className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-amber-50 rounded-xl p-4">
            <h4 className="font-semibold text-amber-800 mb-2">⚡ 성장 포인트</h4>
            <div className="flex flex-wrap gap-2">
              {mbtiDescription.weaknesses.map((w, idx) => (
                <span key={idx} className="text-sm bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                  {w}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-xl p-4 mb-4">
          <h4 className="font-semibold text-purple-800 mb-2">🌟 같은 유형의 유명인</h4>
          <p className="text-sm text-purple-700">{mbtiDescription.famousPeople.join(', ')}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-blue-800 mb-2">💙 잘 맞는 유형</h4>
            <p className="text-sm text-blue-700">{mbtiDescription.compatibleTypes.join(', ')}</p>
          </div>
          <div className="bg-rose-50 rounded-xl p-4">
            <h4 className="font-semibold text-rose-800 mb-2">💔 노력이 필요한 유형</h4>
            <p className="text-sm text-rose-700">{mbtiDescription.challengingTypes.join(', ')}</p>
          </div>
        </div>
      </motion.div>

      {/* 사주 + MBTI 융합 분석 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-500" />
          사주 × MBTI 융합 인사이트
        </h3>

        <p className="text-gray-700 mb-4 leading-relaxed">{sajuMBTIFusion.uniqueBlend}</p>

        <div className="space-y-3">
          <div className="bg-white/70 rounded-xl p-4">
            <h4 className="font-semibold text-indigo-800 mb-1">🔮 숨겨진 잠재력</h4>
            <p className="text-sm text-gray-700">{sajuMBTIFusion.hiddenPotential}</p>
          </div>
          <div className="bg-white/70 rounded-xl p-4">
            <h4 className="font-semibold text-green-800 mb-1">🚀 성장 방향</h4>
            <p className="text-sm text-gray-700">{sajuMBTIFusion.growthPath}</p>
          </div>
          <div className="bg-white/70 rounded-xl p-4">
            <h4 className="font-semibold text-amber-800 mb-1">⚠️ 주의할 점</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              {sajuMBTIFusion.cautionPoints.map((point, idx) => (
                <li key={idx}>• {point}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* 학생 생활 적용 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-blue-500" />
          학교생활 적용 가이드
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-xl p-4">
            <h4 className="font-semibold text-blue-600 mb-2">📚 학습 스타일</h4>
            <p className="text-sm text-gray-600">{studentApplications.studyStyle}</p>
          </div>
          <div className="border rounded-xl p-4">
            <h4 className="font-semibold text-green-600 mb-2">👥 사회적 스타일</h4>
            <p className="text-sm text-gray-600">{studentApplications.socialStyle}</p>
          </div>
          <div className="border rounded-xl p-4">
            <h4 className="font-semibold text-purple-600 mb-2">🎯 진로 힌트</h4>
            <p className="text-sm text-gray-600">{studentApplications.careerHints}</p>
          </div>
          <div className="border rounded-xl p-4">
            <h4 className="font-semibold text-rose-600 mb-2">😰 스트레스 패턴</h4>
            <p className="text-sm text-gray-600">{studentApplications.stressPattern}</p>
          </div>
        </div>
      </motion.div>

      {/* 재미있는 사실 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-yellow-50 rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4">🎉 재미있는 사실</h3>
        <ul className="space-y-2">
          {funFacts.map((fact, idx) => (
            <li key={idx} className="flex items-start gap-2 text-gray-700">
              <span className="text-yellow-500">⭐</span>
              {fact}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
