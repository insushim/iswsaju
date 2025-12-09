'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface CounselingModeCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  color: string;
}

export function CounselingModeCard({
  title,
  description,
  icon,
  href,
  color,
}: CounselingModeCardProps) {
  return (
    <Link href={href}>
      <div
        className={cn(
          'bg-white rounded-2xl shadow-md p-6 border-2 border-transparent transition-all cursor-pointer',
          'hover:shadow-lg hover:-translate-y-1 hover:border-indigo-200'
        )}
      >
        {/* 아이콘 */}
        <div className={cn('w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br', color)}>
          <span className="text-2xl">{icon}</span>
        </div>

        {/* 제목 & 설명 */}
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>

        {/* 화살표 */}
        <div className="flex items-center text-indigo-600 text-sm font-medium">
          상담 시작하기
          <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </Link>
  );
}
