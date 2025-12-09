'use client';

import { motion } from 'framer-motion';
import { Sparkles, Palette, Scissors, AlertCircle, Sun } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface PhysiognomyResultProps {
  data: {
    overallAnalysis: {
      title: string;
      content: string;
    };
    idealFaceFeatures: {
      title: string;
      forehead: { feature: string; reason: string };
      eyebrows: { feature: string; reason: string };
      eyes: { feature: string; reason: string };
      nose: { feature: string; reason: string };
      mouth: { feature: string; reason: string };
      chin: { feature: string; reason: string };
      ears: { feature: string; reason: string };
    };
    stylingAdvice: {
      title: string;
      hairStyle: { recommendation: string; reason: string; avoidStyles: string[] };
      eyebrowShape: { recommendation: string; reason: string };
      makeup: { recommendation: string; luckyColors: string[]; reason: string };
      accessories: { glasses: string; earrings: string; reason: string };
    };
    luckyFeatures: {
      title: string;
      features: Array<{ area: string; description: string; benefit: string }>;
    };
    cautionFeatures: {
      title: string;
      features: Array<{ area: string; caution: string; solution: string }>;
    };
    seasonalAdvice: {
      title: string;
      spring: string;
      summer: string;
      autumn: string;
      winter: string;
    };
    colorTherapy: {
      title: string;
      luckyColors: string[];
      unluckyColors: string[];
      dailyColorTip: string;
    };
  };
}

const facePartIcons: Record<string, string> = {
  forehead: '👤',
  eyebrows: '🤨',
  eyes: '👁️',
  nose: '👃',
  mouth: '👄',
  chin: '🧔',
  ears: '👂',
};

const facePartNames: Record<string, string> = {
  forehead: '이마',
  eyebrows: '눈썹',
  eyes: '눈',
  nose: '코',
  mouth: '입',
  chin: '턱',
  ears: '귀',
};

const seasonIcons: Record<string, string> = {
  spring: '🌸',
  summer: '☀️',
  autumn: '🍂',
  winter: '❄️',
};

const seasonNames: Record<string, string> = {
  spring: '봄',
  summer: '여름',
  autumn: '가을',
  winter: '겨울',
};

export function PhysiognomyResult({ data }: PhysiognomyResultProps) {
  return (
    <div className="space-y-6">
      {/* 종합 분석 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-pink-500 to-rose-500 rounded-3xl p-6 text-white"
      >
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6" />
          <h2 className="text-xl font-bold">{data.overallAnalysis.title}</h2>
        </div>
        <p className="leading-relaxed">{data.overallAnalysis.content}</p>
      </motion.div>

      {/* 이상적인 관상 특징 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">✨</span>
          {data.idealFaceFeatures.title}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.entries(data.idealFaceFeatures)
            .filter(([key]) => key !== 'title')
            .map(([key, value], idx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                className="bg-gray-50 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{facePartIcons[key]}</span>
                  <span className="font-semibold text-gray-800">{facePartNames[key]}</span>
                </div>
                <p className="text-gray-700 text-sm mb-2">{(value as { feature: string }).feature}</p>
                <p className="text-xs text-gray-500 bg-white rounded-lg p-2">
                  💡 {(value as { reason: string }).reason}
                </p>
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* 스타일링 조언 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Scissors className="w-5 h-5 text-pink-500" />
          {data.stylingAdvice.title}
        </h3>

        <div className="space-y-4">
          {/* 헤어스타일 */}
          <div className="bg-purple-50 rounded-xl p-4">
            <h4 className="font-semibold text-purple-800 mb-2">💇 헤어스타일</h4>
            <p className="text-gray-700 mb-2">{data.stylingAdvice.hairStyle.recommendation}</p>
            <p className="text-sm text-gray-600 mb-2">💡 {data.stylingAdvice.hairStyle.reason}</p>
            {data.stylingAdvice.hairStyle.avoidStyles?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-gray-500">피해야 할 스타일:</span>
                {data.stylingAdvice.hairStyle.avoidStyles.map((style, idx) => (
                  <span key={idx} className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                    {style}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 눈썹 */}
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-blue-800 mb-2">🤨 눈썹 스타일</h4>
            <p className="text-gray-700 mb-2">{data.stylingAdvice.eyebrowShape.recommendation}</p>
            <p className="text-sm text-gray-600">💡 {data.stylingAdvice.eyebrowShape.reason}</p>
          </div>

          {/* 메이크업/피부관리 */}
          <div className="bg-pink-50 rounded-xl p-4">
            <h4 className="font-semibold text-pink-800 mb-2">💄 메이크업/피부관리</h4>
            <p className="text-gray-700 mb-2">{data.stylingAdvice.makeup.recommendation}</p>
            {data.stylingAdvice.makeup.luckyColors?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                <span className="text-xs text-gray-500">추천 색상:</span>
                {data.stylingAdvice.makeup.luckyColors.map((color, idx) => (
                  <span key={idx} className="text-xs bg-white text-pink-600 px-2 py-1 rounded-full border border-pink-200">
                    {color}
                  </span>
                ))}
              </div>
            )}
            <p className="text-sm text-gray-600">💡 {data.stylingAdvice.makeup.reason}</p>
          </div>

          {/* 액세서리 */}
          <div className="bg-amber-50 rounded-xl p-4">
            <h4 className="font-semibold text-amber-800 mb-2">👓 액세서리</h4>
            <p className="text-gray-700 mb-1">안경: {data.stylingAdvice.accessories.glasses}</p>
            {data.stylingAdvice.accessories.earrings && (
              <p className="text-gray-700 mb-2">귀걸이: {data.stylingAdvice.accessories.earrings}</p>
            )}
            <p className="text-sm text-gray-600">💡 {data.stylingAdvice.accessories.reason}</p>
          </div>
        </div>
      </motion.div>

      {/* 행운 포인트 & 주의 포인트 */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-green-50 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
            <span className="text-xl">🍀</span>
            {data.luckyFeatures.title}
          </h3>
          <div className="space-y-3">
            {data.luckyFeatures.features?.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl p-3">
                <div className="font-semibold text-green-700 mb-1">{feature.area}</div>
                <p className="text-sm text-gray-700 mb-1">{feature.description}</p>
                <p className="text-xs text-green-600">✨ {feature.benefit}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-amber-50 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            {data.cautionFeatures.title}
          </h3>
          <div className="space-y-3">
            {data.cautionFeatures.features?.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-xl p-3">
                <div className="font-semibold text-amber-700 mb-1">{feature.area}</div>
                <p className="text-sm text-gray-700 mb-1">⚠️ {feature.caution}</p>
                <p className="text-xs text-green-600">💡 해결: {feature.solution}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 계절별 관리 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Sun className="w-5 h-5 text-orange-500" />
          {data.seasonalAdvice.title}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(data.seasonalAdvice)
            .filter(([key]) => key !== 'title')
            .map(([key, value]) => (
              <div key={key} className="bg-gray-50 rounded-xl p-4 text-center">
                <span className="text-2xl block mb-2">{seasonIcons[key]}</span>
                <div className="font-semibold text-gray-800 mb-1">{seasonNames[key]}</div>
                <p className="text-xs text-gray-600">{value}</p>
              </div>
            ))}
        </div>
      </motion.div>

      {/* 컬러 테라피 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-indigo-500" />
          {data.colorTherapy.title}
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-semibold text-green-700 mb-2">✨ 행운의 색상</h4>
            <div className="flex flex-wrap gap-2">
              {data.colorTherapy.luckyColors?.map((color, idx) => (
                <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  {color}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-semibold text-red-700 mb-2">⚠️ 피해야 할 색상</h4>
            <div className="flex flex-wrap gap-2">
              {data.colorTherapy.unluckyColors?.map((color, idx) => (
                <span key={idx} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                  {color}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4">
          <p className="text-gray-700">💡 {data.colorTherapy.dailyColorTip}</p>
        </div>
      </motion.div>
    </div>
  );
}
