import { NextRequest, NextResponse } from 'next/server';
import { getGeminiModel } from '@/lib/gemini/client';
import { createPhysiognomyPrompt } from '@/lib/gemini/prompts';
import { SajuResult, StudentInfo } from '@/types/saju';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sajuResult, studentInfo } = body as {
      sajuResult: SajuResult;
      studentInfo: StudentInfo;
    };

    if (!sajuResult || !studentInfo) {
      return NextResponse.json(
        { error: '사주 정보와 학생 정보가 필요합니다.' },
        { status: 400 }
      );
    }

    const model = getGeminiModel();
    const prompt = createPhysiognomyPrompt(sajuResult, studentInfo);

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // JSON 파싱
    const jsonMatch = text.match(/```json\s*([\s\S]*?)\s*```/);
    let physiognomyData;

    if (jsonMatch) {
      try {
        physiognomyData = JSON.parse(jsonMatch[1]);
      } catch {
        // JSON 파싱 실패시 텍스트에서 직접 추출 시도
        const directJsonMatch = text.match(/\{[\s\S]*\}/);
        if (directJsonMatch) {
          physiognomyData = JSON.parse(directJsonMatch[0]);
        } else {
          throw new Error('JSON 파싱 실패');
        }
      }
    } else {
      const directJsonMatch = text.match(/\{[\s\S]*\}/);
      if (directJsonMatch) {
        physiognomyData = JSON.parse(directJsonMatch[0]);
      } else {
        throw new Error('응답에서 JSON을 찾을 수 없습니다.');
      }
    }

    return NextResponse.json({
      success: true,
      data: physiognomyData,
    });
  } catch (error) {
    console.error('Physiognomy API Error:', error);
    return NextResponse.json(
      { error: '관상 분석 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
