import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createRelationshipCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  specificConcerns?: string
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학 기반 학생 관계 상담 전문가입니다.
학생의 사주 분석을 바탕으로 또래 관계, 친구 관계 상담 자료를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${specificConcerns ? `## 구체적인 고민
${specificConcerns}` : ''}

---

다음 형식의 JSON으로 관계 상담 자료를 작성해주세요:

\`\`\`json
{
  "counselingTitle": "친구관계 상담 제목",
  "socialProfile": {
    "socialType": "사교 유형 (리더형, 조력자형, 관찰자형 등)",
    "socialEnergy": "외향적/내향적/상황에 따라",
    "communicationStyle": "소통 스타일",
    "emotionalExpression": "감정 표현 방식",
    "conflictStyle": "갈등 대처 방식"
  },
  "strengthsInRelationships": [
    {
      "strength": "관계에서의 강점",
      "manifestation": "실제로 나타나는 방식",
      "utilizationTip": "활용 방법"
    }
  ],
  "challengesInRelationships": [
    {
      "challenge": "관계에서의 도전",
      "cause": "원인 (사주적 해석)",
      "improvementStrategy": "개선 전략"
    }
  ],
  "friendshipPatterns": {
    "idealFriendType": "잘 맞는 친구 유형",
    "challengingFriendType": "어려울 수 있는 친구 유형",
    "groupDynamics": "그룹 내 역할",
    "friendshipDepth": "깊은 관계 vs 넓은 관계 성향"
  },
  "communicationGuidance": {
    "effectiveCommunication": [
      {
        "situation": "상황",
        "recommendedApproach": "권장 접근법",
        "phraseExamples": ["예시 표현1", "표현2"]
      }
    ],
    "communicationPitfalls": [
      { "pitfall": "주의할 점", "alternativeApproach": "대안적 접근" }
    ]
  },
  "conflictResolution": {
    "conflictTriggers": ["갈등 유발 요인1", "요인2"],
    "resolutionStrategies": [
      { "strategy": "해결 전략", "steps": ["단계1", "단계2", "단계3"] }
    ],
    "reconciliationTips": ["화해 팁1", "팁2"]
  },
  "emotionalSupport": {
    "needsFromFriends": ["친구에게 필요한 것1", "것2"],
    "givingToFriends": ["친구에게 줄 수 있는 것1", "것2"],
    "emotionalRegulation": ["감정 조절 팁1", "팁2"]
  },
  "schoolLifeGuidance": {
    "classroomDynamics": "교실에서의 역할 가이드",
    "groupWorkTips": ["조별 활동 팁1", "팁2"],
    "teacherRelationship": "선생님과의 관계 조언"
  },
  "growthOpportunities": [
    {
      "area": "성장 가능 영역",
      "currentState": "현재 상태",
      "developmentPath": "발전 경로",
      "practiceActivities": ["연습 활동1", "활동2"]
    }
  ],
  "parentGuidance": {
    "observationPoints": ["관찰 포인트1", "포인트2"],
    "supportMethods": ["지원 방법1", "방법2"],
    "interventionTiming": "개입이 필요한 시점"
  },
  "actionPlan": {
    "dailyPractice": ["매일 연습할 것1", "것2"],
    "weeklyGoal": "이번 주 목표",
    "monthlyChallenge": "이번 달 도전"
  },
  "counselorNotes": "상담사를 위한 참고 사항"
}
\`\`\`

사주의 특성을 바탕으로 학생의 또래 관계를 이해하고 개선할 수 있는 실질적인 가이드를 제공해주세요.`;
}
