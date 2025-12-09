import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini, parseJsonFromResponse } from '@/lib/gemini/client';
import { createMBTIMatchPrompt } from '@/lib/gemini/prompts/mbtiMatch';

export async function POST(request: NextRequest) {
  try {
    const { sajuInterpretation, sajuResult } = await request.json();

    if (!sajuInterpretation || !sajuResult) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const prompt = createMBTIMatchPrompt(sajuInterpretation, sajuResult);
    const response = await generateWithGemini(prompt);

    const mbtiResult = parseJsonFromResponse(response);

    return NextResponse.json({
      success: true,
      data: mbtiResult,
    });
  } catch (error) {
    console.error('MBTI matching error:', error);
    return NextResponse.json(
      { success: false, error: 'MBTI 매칭 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
