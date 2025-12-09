'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, School, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

interface BirthInfoFormProps {
  onSubmit: (data: BirthFormData) => Promise<void>;
  isLoading?: boolean;
}

export interface BirthFormData {
  name: string;
  year: number;
  month: number;
  day: number;
  hour?: number;
  minute?: number;
  birthTimeUnknown: boolean;
  isLunar: boolean;
  gender: 'male' | 'female';
  grade?: string;
  school?: string;
}

const grades = [
  '초등학교 1학년', '초등학교 2학년', '초등학교 3학년',
  '초등학교 4학년', '초등학교 5학년', '초등학교 6학년',
  '중학교 1학년', '중학교 2학년', '중학교 3학년',
  '고등학교 1학년', '고등학교 2학년', '고등학교 3학년',
  '대학생', '기타',
];

export function BirthInfoForm({ onSubmit, isLoading }: BirthInfoFormProps) {
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState<BirthFormData>({
    name: '',
    year: 2010,
    month: 1,
    day: 1,
    hour: 12,
    minute: 0,
    birthTimeUnknown: false,
    isLunar: false,
    gender: 'male',
    grade: '',
    school: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = '이름을 입력해주세요';
    }

    if (formData.year < 1950 || formData.year > currentYear) {
      newErrors.year = '유효한 연도를 입력해주세요';
    }

    if (formData.month < 1 || formData.month > 12) {
      newErrors.month = '유효한 월을 선택해주세요';
    }

    if (formData.day < 1 || formData.day > 31) {
      newErrors.day = '유효한 일을 선택해주세요';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await onSubmit(formData);
    }
  };

  const years = Array.from({ length: currentYear - 1949 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
    >
      {/* 기본 정보 */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-500" />
          기본 정보
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="이름"
            placeholder="학생 이름"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">성별</label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === 'male'}
                  onChange={() => setFormData({ ...formData, gender: 'male' })}
                  className="mr-2"
                />
                남자
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === 'female'}
                  onChange={() => setFormData({ ...formData, gender: 'female' })}
                  className="mr-2"
                />
                여자
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 생년월일 */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          생년월일
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <Select
            label="년"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
            error={errors.year}
          >
            {years.map((year) => (
              <option key={year} value={year}>{year}년</option>
            ))}
          </Select>

          <Select
            label="월"
            value={formData.month}
            onChange={(e) => setFormData({ ...formData, month: parseInt(e.target.value) })}
            error={errors.month}
          >
            {months.map((month) => (
              <option key={month} value={month}>{month}월</option>
            ))}
          </Select>

          <Select
            label="일"
            value={formData.day}
            onChange={(e) => setFormData({ ...formData, day: parseInt(e.target.value) })}
            error={errors.day}
          >
            {days.map((day) => (
              <option key={day} value={day}>{day}일</option>
            ))}
          </Select>
        </div>

        <label className="flex items-center text-sm text-gray-600">
          <input
            type="checkbox"
            checked={formData.isLunar}
            onChange={(e) => setFormData({ ...formData, isLunar: e.target.checked })}
            className="mr-2 rounded"
          />
          음력입니다
        </label>
      </div>

      {/* 태어난 시간 */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-500" />
          태어난 시간
        </h2>

        <label className="flex items-center text-sm text-gray-600 mb-4">
          <input
            type="checkbox"
            checked={formData.birthTimeUnknown}
            onChange={(e) => setFormData({ ...formData, birthTimeUnknown: e.target.checked })}
            className="mr-2 rounded"
          />
          태어난 시간을 모릅니다
        </label>

        {!formData.birthTimeUnknown && (
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="시"
              value={formData.hour}
              onChange={(e) => setFormData({ ...formData, hour: parseInt(e.target.value) })}
            >
              {hours.map((hour) => (
                <option key={hour} value={hour}>{hour}시</option>
              ))}
            </Select>

            <Select
              label="분"
              value={formData.minute}
              onChange={(e) => setFormData({ ...formData, minute: parseInt(e.target.value) })}
            >
              <option value={0}>0분</option>
              <option value={15}>15분</option>
              <option value={30}>30분</option>
              <option value={45}>45분</option>
            </Select>
          </div>
        )}
      </div>

      {/* 학교 정보 (선택) */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <School className="w-5 h-5 text-indigo-500" />
          학교 정보 (선택)
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <Select
            label="학년"
            value={formData.grade}
            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
          >
            <option value="">선택하세요</option>
            {grades.map((grade) => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </Select>

          <Input
            label="학교명"
            placeholder="학교명 (선택)"
            value={formData.school}
            onChange={(e) => setFormData({ ...formData, school: e.target.value })}
          />
        </div>
      </div>

      {/* 제출 버튼 */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            사주 분석 중...
          </>
        ) : (
          '사주 분석하기'
        )}
      </Button>
    </motion.form>
  );
}
