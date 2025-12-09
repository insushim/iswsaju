'use client';

import { motion } from 'framer-motion';
import { FiveElementCount, FiveElement } from '@/types/saju';

interface FiveElementChartProps {
  data: FiveElementCount;
}

const elementConfig: Record<FiveElement, { name: string; hanja: string; color: string; bgColor: string }> = {
  wood: { name: '목', hanja: '木', color: 'bg-green-500', bgColor: 'bg-green-100' },
  fire: { name: '화', hanja: '火', color: 'bg-red-500', bgColor: 'bg-red-100' },
  earth: { name: '토', hanja: '土', color: 'bg-yellow-500', bgColor: 'bg-yellow-100' },
  metal: { name: '금', hanja: '金', color: 'bg-gray-500', bgColor: 'bg-gray-100' },
  water: { name: '수', hanja: '水', color: 'bg-blue-500', bgColor: 'bg-blue-100' },
};

export function FiveElementChart({ data }: FiveElementChartProps) {
  const elements: FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];
  const maxValue = Math.max(data.wood, data.fire, data.earth, data.metal, data.water, 4);

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">오행 분포</h3>

      <div className="space-y-3">
        {elements.map((element, idx) => {
          const config = elementConfig[element];
          const value = data[element];
          const percentage = (value / maxValue) * 100;
          const isDominant = element === data.dominant;
          const isLacking = data.lacking.includes(element);

          return (
            <motion.div
              key={element}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3"
            >
              {/* 오행 라벨 */}
              <div className={`w-14 text-center py-1 rounded-lg ${config.bgColor}`}>
                <span className="text-sm font-bold">
                  {config.name}({config.hanja})
                </span>
              </div>

              {/* 막대 그래프 */}
              <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                  className={`h-full ${config.color} rounded-full flex items-center justify-end pr-2`}
                >
                  {percentage > 20 && (
                    <span className="text-xs text-white font-semibold">
                      {value.toFixed(1)}
                    </span>
                  )}
                </motion.div>
              </div>

              {/* 값 표시 */}
              <div className="w-16 text-right">
                <span className="text-sm font-medium text-gray-700">{value.toFixed(1)}</span>
                {isDominant && (
                  <span className="ml-1 text-xs text-green-600 font-semibold">최다</span>
                )}
                {isLacking && (
                  <span className="ml-1 text-xs text-red-600 font-semibold">부족</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 요약 */}
      <div className="mt-4 p-3 bg-gray-50 rounded-xl">
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="text-gray-600">
            가장 강한 오행: <strong className="text-green-600">{elementConfig[data.dominant].name}({elementConfig[data.dominant].hanja})</strong>
          </span>
          {data.lacking.length > 0 && (
            <span className="text-gray-600">
              | 부족한 오행: <strong className="text-red-600">
                {data.lacking.map(el => `${elementConfig[el].name}(${elementConfig[el].hanja})`).join(', ')}
              </strong>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
