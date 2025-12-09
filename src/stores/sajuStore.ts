import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SajuResult, StudentInfo, SajuInterpretation, MBTIResult } from '@/types/saju';

interface SajuStore {
  // 학생 정보
  studentInfo: StudentInfo | null;
  setStudentInfo: (info: StudentInfo) => void;

  // 사주 계산 결과
  sajuResult: SajuResult | null;
  setSajuResult: (result: SajuResult) => void;

  // AI 해석 결과
  interpretation: SajuInterpretation | null;
  setInterpretation: (interp: SajuInterpretation) => void;

  // 사용자 커스터마이징된 해석
  customizedInterpretation: Partial<SajuInterpretation> | null;
  setCustomizedInterpretation: (interp: Partial<SajuInterpretation>) => void;

  // 확정된 섹션들
  acceptedSections: string[];
  setAcceptedSections: (sections: string[]) => void;
  setAcceptedSection: (section: string) => void;
  resetAcceptedSections: () => void;

  // MBTI 매칭 결과
  mbtiResult: MBTIResult | null;
  setMbtiResult: (result: MBTIResult) => void;

  // 전체 리셋
  reset: () => void;
}

export const useSajuStore = create<SajuStore>()(
  persist(
    (set) => ({
      studentInfo: null,
      setStudentInfo: (info) => set({ studentInfo: info }),

      sajuResult: null,
      setSajuResult: (result) => set({ sajuResult: result }),

      interpretation: null,
      setInterpretation: (interp) => set({ interpretation: interp }),

      customizedInterpretation: null,
      setCustomizedInterpretation: (interp) => set({ customizedInterpretation: interp }),

      acceptedSections: [],
      setAcceptedSections: (sections) => set({ acceptedSections: sections }),
      setAcceptedSection: (section) => set((state) => ({
        acceptedSections: state.acceptedSections.includes(section)
          ? state.acceptedSections
          : [...state.acceptedSections, section],
      })),
      resetAcceptedSections: () => set({ acceptedSections: [] }),

      mbtiResult: null,
      setMbtiResult: (result) => set({ mbtiResult: result }),

      reset: () => set({
        studentInfo: null,
        sajuResult: null,
        interpretation: null,
        customizedInterpretation: null,
        acceptedSections: [],
        mbtiResult: null,
      }),
    }),
    {
      name: 'saju-counsel-storage',
    }
  )
);
