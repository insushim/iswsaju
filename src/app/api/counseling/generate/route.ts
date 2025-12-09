import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini, parseJsonFromResponse } from '@/lib/gemini/client';
import {
  createAcademicCounselingPrompt,
  createCareerCounselingPrompt,
  createRelationshipCounselingPrompt,
  createMentalCounselingPrompt,
  createFamilyCounselingPrompt,
  createComprehensiveCounselingPrompt,
} from '@/lib/gemini/prompts';

type CounselingType = 'academic' | 'career' | 'relationship' | 'mental' | 'family' | 'comprehensive';

const counselingPromptMap: Record<CounselingType, Function> = {
  academic: createAcademicCounselingPrompt,
  career: createCareerCounselingPrompt,
  relationship: createRelationshipCounselingPrompt,
  mental: createMentalCounselingPrompt,
  family: createFamilyCounselingPrompt,
  comprehensive: createComprehensiveCounselingPrompt,
};

export async function POST(request: NextRequest) {
  try {
    const {
      counselingType,
      sajuInterpretation,
      customizedInterpretation,
      studentInfo,
      specificConcerns,
      additionalData,
    } = await request.json();

    if (!counselingType || !sajuInterpretation || !studentInfo) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const promptCreator = counselingPromptMap[counselingType as CounselingType];
    if (!promptCreator) {
      return NextResponse.json(
        { success: false, error: '지원하지 않는 상담 유형입니다.' },
        { status: 400 }
      );
    }

    const prompt = promptCreator(
      sajuInterpretation,
      customizedInterpretation,
      studentInfo,
      specificConcerns || additionalData
    );

    const response = await generateWithGemini(prompt);
    const counselingResult = parseJsonFromResponse(response);

    return NextResponse.json({
      success: true,
      data: counselingResult,
    });
  } catch (error) {
    console.error('Counseling generation error:', error);
    return NextResponse.json(
      { success: false, error: '상담 자료 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
