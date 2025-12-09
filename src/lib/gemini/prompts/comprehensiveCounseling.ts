import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createComprehensiveCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  mbtiResult?: unknown
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학 기반 종합 학생 상담 전문가입니다.
모든 분석 자료를 종합하여 전체적인 학생 상담 보고서를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${mbtiResult ? `## MBTI 매칭 결과
${JSON.stringify(mbtiResult, null, 2)}` : ''}

---

다음 형식의 JSON으로 종합 상담 보고서를 작성해주세요:

\`\`\`json
{
  "reportTitle": "종합 상담 보고서 제목",
  "executiveSummary": {
    "oneLiner": "학생을 한 문장으로 표현",
    "keyInsights": ["핵심 인사이트1", "인사이트2", "인사이트3"],
    "overallAssessment": "전체 평가 (300자)"
  },
  "holisticProfile": {
    "personalitySnapshot": "성격 스냅샷 (150자)",
    "coreIdentity": "핵심 정체성",
    "lifeTheme": "삶의 주제",
    "uniqueGifts": ["독특한 재능1", "재능2", "재능3"],
    "growthAreas": ["성장 영역1", "영역2", "영역3"]
  },
  "dimensionalAnalysis": {
    "academic": {
      "score": 85,
      "summary": "학업 영역 요약",
      "keyPoints": ["핵심 포인트1", "포인트2"],
      "priority": "높음"
    },
    "career": {
      "score": 90,
      "summary": "진로 영역 요약",
      "keyPoints": ["핵심 포인트1", "포인트2"],
      "priority": "중간"
    },
    "social": {
      "score": 75,
      "summary": "사회성 영역 요약",
      "keyPoints": ["핵심 포인트1", "포인트2"],
      "priority": "높음"
    },
    "emotional": {
      "score": 80,
      "summary": "정서 영역 요약",
      "keyPoints": ["핵심 포인트1", "포인트2"],
      "priority": "중간"
    },
    "family": {
      "score": 85,
      "summary": "가정 영역 요약",
      "keyPoints": ["핵심 포인트1", "포인트2"],
      "priority": "낮음"
    }
  },
  "integratedInsights": {
    "uniquePattern": "이 학생만의 고유 패턴",
    "potentialUnlockKeys": ["잠재력 해제 열쇠1", "열쇠2", "열쇠3"]
  },
  "prioritizedRecommendations": [
    {
      "rank": 1,
      "area": "영역",
      "recommendation": "권장사항",
      "rationale": "근거",
      "urgency": "높음",
      "actionSteps": ["실행 단계1", "단계2"]
    },
    {
      "rank": 2,
      "area": "영역",
      "recommendation": "권장사항",
      "rationale": "근거",
      "urgency": "중간",
      "actionSteps": ["실행 단계1", "단계2"]
    },
    {
      "rank": 3,
      "area": "영역",
      "recommendation": "권장사항",
      "rationale": "근거",
      "urgency": "낮음",
      "actionSteps": ["실행 단계1", "단계2"]
    }
  ],
  "yearlyFocus": {
    "thisYear": {
      "theme": "올해의 테마",
      "goals": ["목표1", "목표2", "목표3"],
      "monthlyFocus": [
        {"month": "1-3월", "focus": "초점"},
        {"month": "4-6월", "focus": "초점"},
        {"month": "7-9월", "focus": "초점"},
        {"month": "10-12월", "focus": "초점"}
      ]
    }
  },
  "supportNetwork": {
    "parentRole": "부모 역할 가이드",
    "teacherRole": "교사 역할 가이드",
    "peerSupport": "또래 지지 가이드"
  },
  "celebrationPoints": {
    "strengths": ["축하할 강점1", "강점2", "강점3"],
    "achievements": ["인정할 성취1", "성취2"],
    "encouragement": "격려의 메시지"
  },
  "closingMessage": {
    "toStudent": "학생에게 전하는 메시지",
    "toParents": "부모님께 전하는 메시지",
    "toCounselor": "상담사 참고 사항"
  }
}
\`\`\`

이 보고서는 학생, 학부모, 교사 모두가 참고할 수 있는 종합적이고 균형 잡힌 내용으로 작성해주세요.`;
}
