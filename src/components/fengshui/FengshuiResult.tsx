'use client';

import { motion } from 'framer-motion';
import { Home, Compass, BookOpen, Palette, Leaf, AlertTriangle, Hash } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface FengshuiResultProps {
  data: {
    overallAnalysis: {
      title: string;
      content: string;
    };
    locationAdvice: {
      title: string;
      direction: { lucky: string[]; unlucky: string[]; reason: string };
      floorLevel: { recommendation: string; idealRange: string; reason: string; avoidFloors: string[] };
      terrain: { recommendation: string; goodFeatures: string[]; avoidFeatures: string[]; reason: string };
      nearWater: { recommendation: string; reason: string };
      nearMountain: { recommendation: string; reason: string };
    };
    roomArrangement: {
      title: string;
      bedroom: { idealDirection: string; bedPlacement: string; colors: string[]; avoid: string[]; reason: string };
      studyRoom: { idealDirection: string; deskPlacement: string; colors: string[]; studyTips: string[]; reason: string };
      livingRoom: { arrangement: string; colors: string[]; reason: string };
    };
    luckyItems: {
      title: string;
      plants: { recommended: string[]; placement: string; reason: string };
      decorations: { items: string[]; placement: string; reason: string };
      materials: { recommended: string[]; reason: string };
    };
    avoidItems: {
      title: string;
      items: Array<{ item: string; reason: string }>;
    };
    colorScheme: {
      title: string;
      mainColors: string[];
      accentColors: string[];
      avoidColors: string[];
      reason: string;
    };
    elementBalance: {
      title: string;
      needToAdd: Array<{ element: string; items: string[]; colors: string[]; placement: string }>;
      needToReduce: Array<{ element: string; avoid: string[] }>;
    };
    studyLuck: {
      title: string;
      deskDirection: string;
      seatingPosition: string;
      luckyItems: string[];
      tips: string[];
    };
    seasonalTips: {
      title: string;
      spring: string;
      summer: string;
      autumn: string;
      winter: string;
    };
    luckyNumbers: {
      title: string;
      numbers: number[];
      usage: string;
    };
  };
}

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

export function FengshuiResult({ data }: FengshuiResultProps) {
  return (
    <div className="space-y-6">
      {/* 종합 분석 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl p-6 text-white"
      >
        <div className="flex items-center gap-3 mb-4">
          <Compass className="w-6 h-6" />
          <h2 className="text-xl font-bold">{data.overallAnalysis.title}</h2>
        </div>
        <p className="leading-relaxed">{data.overallAnalysis.content}</p>
      </motion.div>

      {/* 주거지 선택 가이드 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Home className="w-5 h-5 text-emerald-500" />
          {data.locationAdvice.title}
        </h3>

        <div className="space-y-4">
          {/* 방위 */}
          <div className="bg-blue-50 rounded-xl p-4">
            <h4 className="font-semibold text-blue-800 mb-3">🧭 방위</h4>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div>
                <span className="text-xs text-gray-500">길한 방위</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {data.locationAdvice.direction.lucky?.map((dir, idx) => (
                    <span key={idx} className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm">
                      {dir}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs text-gray-500">흉한 방위</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {data.locationAdvice.direction.unlucky?.map((dir, idx) => (
                    <span key={idx} className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm">
                      {dir}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">💡 {data.locationAdvice.direction.reason}</p>
          </div>

          {/* 층수 */}
          <div className="bg-amber-50 rounded-xl p-4">
            <h4 className="font-semibold text-amber-800 mb-3">🏢 층수 선택</h4>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div>
                <span className="text-xs text-gray-500">추천</span>
                <p className="font-medium text-gray-800">{data.locationAdvice.floorLevel.recommendation}</p>
                <p className="text-sm text-emerald-600">이상적 범위: {data.locationAdvice.floorLevel.idealRange}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">피해야 할 층</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {data.locationAdvice.floorLevel.avoidFloors?.map((floor, idx) => (
                    <span key={idx} className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm">
                      {floor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">💡 {data.locationAdvice.floorLevel.reason}</p>
          </div>

          {/* 지형 */}
          <div className="bg-green-50 rounded-xl p-4">
            <h4 className="font-semibold text-green-800 mb-3">🏞️ 지형 및 환경</h4>
            <p className="text-gray-700 mb-2">{data.locationAdvice.terrain.recommendation}</p>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div>
                <span className="text-xs text-gray-500">좋은 환경</span>
                <ul className="text-sm text-gray-700 mt-1">
                  {data.locationAdvice.terrain.goodFeatures?.map((f, idx) => (
                    <li key={idx}>✓ {f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="text-xs text-gray-500">피해야 할 환경</span>
                <ul className="text-sm text-gray-700 mt-1">
                  {data.locationAdvice.terrain.avoidFeatures?.map((f, idx) => (
                    <li key={idx}>✗ {f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 물/산 근처 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2">💧 물 근처</h4>
              <p className="text-sm text-gray-700">{data.locationAdvice.nearWater.recommendation}</p>
            </div>
            <div className="bg-stone-50 rounded-xl p-4">
              <h4 className="font-semibold text-stone-800 mb-2">⛰️ 산 근처</h4>
              <p className="text-sm text-gray-700">{data.locationAdvice.nearMountain.recommendation}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 방 배치 및 인테리어 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-xl">🛋️</span>
          {data.roomArrangement.title}
        </h3>

        <div className="space-y-4">
          {/* 침실 */}
          <div className="bg-indigo-50 rounded-xl p-4">
            <h4 className="font-semibold text-indigo-800 mb-3">🛏️ 침실</h4>
            <div className="grid md:grid-cols-2 gap-3 mb-2">
              <div>
                <span className="text-xs text-gray-500">침실 방향</span>
                <p className="font-medium text-gray-800">{data.roomArrangement.bedroom.idealDirection}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">침대 배치</span>
                <p className="font-medium text-gray-800">{data.roomArrangement.bedroom.bedPlacement}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs text-gray-500">추천 색상:</span>
              {data.roomArrangement.bedroom.colors?.map((c, idx) => (
                <span key={idx} className="bg-white text-indigo-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
            {data.roomArrangement.bedroom.avoid?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-gray-500">피할 것:</span>
                {data.roomArrangement.bedroom.avoid?.map((a, idx) => (
                  <span key={idx} className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-xs">{a}</span>
                ))}
              </div>
            )}
          </div>

          {/* 공부방 */}
          <div className="bg-emerald-50 rounded-xl p-4">
            <h4 className="font-semibold text-emerald-800 mb-3">📚 공부방/서재</h4>
            <div className="grid md:grid-cols-2 gap-3 mb-2">
              <div>
                <span className="text-xs text-gray-500">공부방 방향</span>
                <p className="font-medium text-gray-800">{data.roomArrangement.studyRoom.idealDirection}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">책상 배치</span>
                <p className="font-medium text-gray-800">{data.roomArrangement.studyRoom.deskPlacement}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs text-gray-500">추천 색상:</span>
              {data.roomArrangement.studyRoom.colors?.map((c, idx) => (
                <span key={idx} className="bg-white text-emerald-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
            {data.roomArrangement.studyRoom.studyTips?.length > 0 && (
              <ul className="text-sm text-gray-700">
                {data.roomArrangement.studyRoom.studyTips?.map((tip, idx) => (
                  <li key={idx}>💡 {tip}</li>
                ))}
              </ul>
            )}
          </div>

          {/* 거실 */}
          <div className="bg-orange-50 rounded-xl p-4">
            <h4 className="font-semibold text-orange-800 mb-2">🛋️ 거실</h4>
            <p className="text-gray-700 mb-2">{data.roomArrangement.livingRoom.arrangement}</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-gray-500">추천 색상:</span>
              {data.roomArrangement.livingRoom.colors?.map((c, idx) => (
                <span key={idx} className="bg-white text-orange-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 행운 아이템 & 피해야 할 것들 */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-green-50 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
            <Leaf className="w-5 h-5" />
            {data.luckyItems.title}
          </h3>

          <div className="space-y-3">
            <div className="bg-white rounded-xl p-3">
              <h4 className="font-semibold text-green-700 mb-2">🌿 추천 식물</h4>
              <div className="flex flex-wrap gap-1 mb-1">
                {data.luckyItems.plants.recommended?.map((p, idx) => (
                  <span key={idx} className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">{p}</span>
                ))}
              </div>
              <p className="text-xs text-gray-600">배치: {data.luckyItems.plants.placement}</p>
            </div>

            <div className="bg-white rounded-xl p-3">
              <h4 className="font-semibold text-amber-700 mb-2">🎨 장식품</h4>
              <div className="flex flex-wrap gap-1 mb-1">
                {data.luckyItems.decorations.items?.map((i, idx) => (
                  <span key={idx} className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-xs">{i}</span>
                ))}
              </div>
              <p className="text-xs text-gray-600">배치: {data.luckyItems.decorations.placement}</p>
            </div>

            <div className="bg-white rounded-xl p-3">
              <h4 className="font-semibold text-stone-700 mb-2">🪨 소재</h4>
              <div className="flex flex-wrap gap-1">
                {data.luckyItems.materials.recommended?.map((m, idx) => (
                  <span key={idx} className="bg-stone-100 text-stone-700 px-2 py-1 rounded-full text-xs">{m}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-red-50 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            {data.avoidItems.title}
          </h3>
          <div className="space-y-2">
            {data.avoidItems.items?.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-3">
                <p className="font-medium text-red-700">✗ {item.item}</p>
                <p className="text-xs text-gray-600 mt-1">{item.reason}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 학업운 향상 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          {data.studyLuck.title}
        </h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-semibold text-indigo-700 mb-2">📐 책상 방향</h4>
            <p className="text-gray-700">{data.studyLuck.deskDirection}</p>
          </div>
          <div className="bg-white rounded-xl p-4">
            <h4 className="font-semibold text-indigo-700 mb-2">🪑 앉는 위치</h4>
            <p className="text-gray-700">{data.studyLuck.seatingPosition}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 mb-4">
          <h4 className="font-semibold text-emerald-700 mb-2">🍀 학업운 향상 아이템</h4>
          <div className="flex flex-wrap gap-2">
            {data.studyLuck.luckyItems?.map((item, idx) => (
              <span key={idx} className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">{item}</span>
            ))}
          </div>
        </div>
        <ul className="space-y-1">
          {data.studyLuck.tips?.map((tip, idx) => (
            <li key={idx} className="text-sm text-gray-700">💡 {tip}</li>
          ))}
        </ul>
      </motion.div>

      {/* 컬러 스킴 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5 text-purple-500" />
          {data.colorScheme.title}
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="bg-indigo-50 rounded-xl p-4">
            <h4 className="font-semibold text-indigo-700 mb-2">주요 색상</h4>
            <div className="flex flex-wrap gap-1">
              {data.colorScheme.mainColors?.map((c, idx) => (
                <span key={idx} className="bg-white text-indigo-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
          </div>
          <div className="bg-pink-50 rounded-xl p-4">
            <h4 className="font-semibold text-pink-700 mb-2">포인트 색상</h4>
            <div className="flex flex-wrap gap-1">
              {data.colorScheme.accentColors?.map((c, idx) => (
                <span key={idx} className="bg-white text-pink-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
          </div>
          <div className="bg-red-50 rounded-xl p-4">
            <h4 className="font-semibold text-red-700 mb-2">피해야 할 색상</h4>
            <div className="flex flex-wrap gap-1">
              {data.colorScheme.avoidColors?.map((c, idx) => (
                <span key={idx} className="bg-white text-red-600 px-2 py-1 rounded-full text-xs">{c}</span>
              ))}
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600">💡 {data.colorScheme.reason}</p>
      </motion.div>

      {/* 계절별 팁 & 행운의 숫자 */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-gray-800 mb-4">{data.seasonalTips.title}</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(data.seasonalTips)
              .filter(([key]) => key !== 'title')
              .map(([key, value]) => (
                <div key={key} className="bg-gray-50 rounded-xl p-3 text-center">
                  <span className="text-xl block mb-1">{seasonIcons[key]}</span>
                  <div className="font-semibold text-gray-800 text-sm mb-1">{seasonNames[key]}</div>
                  <p className="text-xs text-gray-600">{value}</p>
                </div>
              ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-6"
        >
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Hash className="w-5 h-5 text-amber-500" />
            {data.luckyNumbers.title}
          </h3>
          <div className="flex justify-center gap-3 mb-4">
            {data.luckyNumbers.numbers?.map((num, idx) => (
              <div
                key={idx}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center text-xl font-bold shadow-lg"
              >
                {num}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-700 text-center">💡 {data.luckyNumbers.usage}</p>
        </motion.div>
      </div>
    </div>
  );
}
