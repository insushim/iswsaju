import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini, parseJsonFromResponse } from '@/lib/gemini/client';
import { createSajuInterpretPrompt } from '@/lib/gemini/prompts/sajuInterpret';

export async function POST(request: NextRequest) {
  try {
    const { sajuResult, studentInfo } = await request.json();

    if (!sajuResult || !studentInfo) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const prompt = createSajuInterpretPrompt(sajuResult, studentInfo);
    const response = await generateWithGemini(prompt);

    const interpretation = parseJsonFromResponse(response);

    return NextResponse.json({
      success: true,
      data: interpretation,
    });
  } catch (error) {
    console.error('Saju interpretation error:', error);
    return NextResponse.json(
      { success: false, error: '사주 해석 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
