import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createFamilyCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  specificConcerns?: string
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학 기반 가족관계 상담 전문가입니다.
학생의 사주 분석을 바탕으로 가족관계 상담 자료를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${specificConcerns ? `## 구체적인 고민
${specificConcerns}` : ''}

---

다음 형식의 JSON으로 가족관계 상담 자료를 작성해주세요:

\`\`\`json
{
  "counselingTitle": "가족관계 상담 제목",
  "familyDynamicsProfile": {
    "roleInFamily": "가정 내 역할 성향",
    "attachmentStyle": "애착 스타일",
    "communicationWithParents": "부모님과의 소통 패턴",
    "needsFromFamily": "가정에서 필요한 것들",
    "contributionToFamily": "가정에 기여할 수 있는 것들"
  },
  "parentChildRelationship": {
    "strengthAreas": [
      { "area": "강점 영역", "description": "설명", "enhancementTip": "강화 방법" }
    ],
    "challengeAreas": [
      { "area": "도전 영역", "cause": "원인", "improvementStrategy": "개선 전략" }
    ],
    "communicationStyle": {
      "preferred": "선호하는 소통 방식",
      "challenging": "어려운 소통 상황",
      "tips": ["소통 팁1", "팁2", "팁3"]
    }
  },
  "siblingRelationship": {
    "dynamicsTendency": "형제자매 관계 경향",
    "potentialConflicts": ["잠재적 갈등 요인1", "요인2"],
    "harmonyTips": ["화합 팁1", "팁2"]
  },
  "independenceJourney": {
    "currentStage": "현재 자립 단계",
    "developmentNeeds": ["발달 필요 영역1", "영역2"],
    "supportStrategies": ["지원 전략1", "전략2"],
    "boundariesGuidance": "적절한 경계 설정 가이드"
  },
  "emotionalNeedsInFamily": {
    "recognitionNeeds": "인정받고 싶은 영역",
    "supportNeeds": "지지가 필요한 영역",
    "spaceNeeds": "개인 공간 필요도",
    "expressionGuidance": "가정에서 감정 표현하는 방법"
  },
  "conflictResolutionInFamily": {
    "commonTriggers": ["흔한 갈등 유발 요인1", "요인2"],
    "studentRole": "갈등 시 학생의 역할/반응 패턴",
    "resolutionStrategies": [
      { "strategy": "해결 전략", "steps": ["단계1", "단계2"], "example": "예시 상황" }
    ],
    "coolingDownMethods": ["진정 방법1", "방법2"]
  },
  "familyStrengthening": {
    "qualityTimeIdeas": ["함께하면 좋은 활동1", "활동2", "활동3"],
    "appreciationPractices": ["감사 표현 방법1", "방법2"],
    "familyRituals": ["추천 가족 의식1", "의식2"]
  },
  "parentGuidanceForParents": {
    "understandingChild": "자녀 이해를 위한 핵심 포인트",
    "effectiveApproaches": ["효과적인 접근법1", "접근법2", "접근법3"],
    "avoidApproaches": ["피해야 할 접근법1", "접근법2"],
    "supportingGrowth": "성장 지원 방법",
    "respectingIndividuality": "개성 존중 방법"
  },
  "actionPlan": {
    "forStudent": {
      "thisWeek": ["이번 주 학생이 할 것1", "것2"],
      "thisMonth": ["이번 달 학생이 할 것1", "것2"]
    },
    "forFamily": {
      "thisWeek": ["이번 주 가족이 함께 할 것1", "것2"],
      "thisMonth": ["이번 달 가족이 함께 할 것1", "것2"]
    }
  },
  "counselorNotes": "상담사를 위한 참고 사항"
}
\`\`\`

사주의 특성을 바탕으로 가정 내 관계를 이해하고 개선할 수 있는 실질적인 가이드를 제공해주세요.`;
}
