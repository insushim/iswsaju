'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { getHeavenlyStem, getEarthlyBranch } from '@/lib/saju/calculator';
import { FiveElement } from '@/types/saju';

interface SajuPillarProps {
  pillar: {
    stem: string;
    branch: string;
  };
  label: string;
  position?: 'year' | 'month' | 'day' | 'hour';
  isUnknown?: boolean;
  isHighlighted?: boolean;
}

const elementColors: Record<FiveElement, { bg: string; text: string; border: string }> = {
  wood: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-300' },
  fire: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
  earth: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' },
  metal: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
  water: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
};

const elementNames: Record<FiveElement, string> = {
  wood: '목',
  fire: '화',
  earth: '토',
  metal: '금',
  water: '수',
};

const positionIndex: Record<string, number> = {
  year: 0,
  month: 1,
  day: 2,
  hour: 3,
};

export function SajuPillar({ pillar, label, position, isUnknown, isHighlighted }: SajuPillarProps) {
  const stemData = !isUnknown ? getHeavenlyStem(pillar.stem) : null;
  const branchData = !isUnknown ? getEarthlyBranch(pillar.branch) : null;

  const stemColor = stemData ? elementColors[stemData.element] : elementColors.earth;
  const branchColor = branchData ? elementColors[branchData.element] : elementColors.earth;
  const index = position ? positionIndex[position] : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        'flex flex-col items-center',
        isHighlighted && 'scale-110'
      )}
    >
      {/* 천간 */}
      <div
        className={cn(
          'w-16 h-16 md:w-20 md:h-20 rounded-xl flex flex-col items-center justify-center border-2 mb-2',
          stemColor.bg,
          stemColor.border,
          isHighlighted && 'ring-2 ring-indigo-500 ring-offset-2'
        )}
      >
        <span className={cn('text-2xl md:text-3xl font-bold', stemColor.text)}>
          {pillar.stem}
        </span>
        {stemData && (
          <span className={cn('text-xs', stemColor.text)}>
            {stemData.hanja} · {elementNames[stemData.element]}
          </span>
        )}
      </div>

      {/* 지지 */}
      <div
        className={cn(
          'w-16 h-16 md:w-20 md:h-20 rounded-xl flex flex-col items-center justify-center border-2',
          branchColor.bg,
          branchColor.border
        )}
      >
        <span className={cn('text-2xl md:text-3xl font-bold', branchColor.text)}>
          {pillar.branch}
        </span>
        {branchData && (
          <span className={cn('text-xs', branchColor.text)}>
            {branchData.hanja} · {branchData.animal}
          </span>
        )}
      </div>

      {/* 라벨 */}
      <span className={cn(
        'mt-2 text-sm font-medium',
        isHighlighted ? 'text-indigo-600' : 'text-gray-500'
      )}>
        {label}
        {isHighlighted && ' (나)'}
      </span>
    </motion.div>
  );
}
