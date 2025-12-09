import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini, parseJsonFromResponse } from '@/lib/gemini/client';

export async function POST(request: NextRequest) {
  try {
    const { section, currentInterpretation, sajuResult, studentInfo, feedback } = await request.json();

    if (!section || !currentInterpretation || !sajuResult || !studentInfo || !feedback) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const prompt = `당신은 30년 경력의 명리학 대가입니다.
기존 사주 해석의 특정 부분을 사용자 피드백을 반영하여 다시 해석해주세요.

## 학생 정보
${JSON.stringify(studentInfo, null, 2)}

## 사주 원국 요약
- 일간: ${sajuResult.dayMaster.stem.name}
- 오행 분포: 목${sajuResult.fiveElements.wood}/화${sajuResult.fiveElements.fire}/토${sajuResult.fiveElements.earth}/금${sajuResult.fiveElements.metal}/수${sajuResult.fiveElements.water}

## 수정 요청 섹션: ${section}

## 기존 해석
${JSON.stringify(currentInterpretation, null, 2)}

## 사용자 피드백
"${feedback}"

---

사용자의 피드백을 반영하여 해당 섹션만 다시 해석해주세요.
기존 해석과 다른 관점에서 사주를 읽어주세요.
같은 JSON 형식으로 해당 섹션만 출력해주세요.

\`\`\`json
{
  "${section}": {
    // 새로운 해석 내용
  }
}
\`\`\``;

    const response = await generateWithGemini(prompt);
    const newInterpretation = parseJsonFromResponse(response);

    return NextResponse.json({
      success: true,
      data: newInterpretation,
    });
  } catch (error) {
    console.error('Regeneration error:', error);
    return NextResponse.json(
      { success: false, error: '재해석 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
