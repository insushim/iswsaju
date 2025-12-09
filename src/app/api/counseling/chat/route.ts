import { NextRequest, NextResponse } from 'next/server';
import { generateWithGemini } from '@/lib/gemini/client';

export async function POST(request: NextRequest) {
  try {
    const {
      message,
      sajuContext,
      counselingContext,
      studentInfo,
      chatHistory,
    } = await request.json();

    if (!message || !sajuContext || !studentInfo) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    const historyText = chatHistory
      ? chatHistory.map((msg: { role: string; content: string }) =>
          `${msg.role === 'user' ? '학생' : '상담사'}: ${msg.content}`
        ).join('\n')
      : '';

    const prompt = `당신은 사주명리학을 활용한 학생 상담 전문가입니다.
학생의 사주 분석 결과와 상담 내용을 바탕으로 따뜻하고 실질적인 조언을 해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 특성
${JSON.stringify(sajuContext, null, 2)}

${counselingContext ? `## 현재 상담 맥락
${JSON.stringify(counselingContext, null, 2)}` : ''}

${historyText ? `## 이전 대화 기록
${historyText}` : ''}

## 학생의 현재 메시지
"${message}"

---

위 정보를 바탕으로 학생에게 도움이 되는 답변을 해주세요.
- 사주 특성을 반영하되 너무 전문적인 용어는 피해주세요
- 따뜻하고 공감하는 어투로 대화해주세요
- 구체적이고 실천 가능한 조언을 해주세요
- 답변은 2-3문단 정도로 적절한 길이로 작성해주세요`;

    const response = await generateWithGemini(prompt);

    return NextResponse.json({
      success: true,
      data: {
        message: response.trim(),
      },
    });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json(
      { success: false, error: '채팅 응답 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
