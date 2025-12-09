import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createMentalCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  specificConcerns?: string
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학을 활용한 학생 심리 상담 전문가입니다.
학생의 사주 분석을 바탕으로 심리/정서 상담 자료를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${specificConcerns ? `## 구체적인 고민
${specificConcerns}` : ''}

---

다음 형식의 JSON으로 심리/정서 상담 자료를 작성해주세요:

\`\`\`json
{
  "counselingTitle": "심리 상담 제목",
  "emotionalProfile": {
    "dominantEmotions": ["주요 정서1", "정서2"],
    "emotionalPattern": "감정 패턴 설명",
    "emotionalStrength": "정서적 강점",
    "emotionalChallenge": "정서적 도전",
    "stressResponse": "스트레스 반응 유형"
  },
  "innerWorld": {
    "selfImageTendency": "자아상 경향",
    "selfEsteemFactors": {
      "boosters": ["자존감 높이는 요인1", "요인2"],
      "drainers": ["자존감 낮추는 요인1", "요인2"]
    },
    "innerDialogue": "내면의 대화 패턴",
    "coreBeliefs": ["핵심 신념1", "신념2"]
  },
  "emotionalNeeds": [
    {
      "need": "정서적 필요",
      "manifestation": "표출 방식",
      "fulfillmentMethod": "충족 방법"
    }
  ],
  "stressManagement": {
    "stressTriggers": [
      {
        "trigger": "스트레스 유발 요인",
        "physicalResponse": "신체 반응",
        "emotionalResponse": "정서 반응",
        "copingStrategy": "대처 전략"
      }
    ],
    "relaxationTechniques": [
      { "technique": "이완 기법", "howTo": "방법 설명", "bestTiming": "최적 타이밍" }
    ],
    "healthyOutlets": ["건강한 해소법1", "해소법2", "해소법3"]
  },
  "anxietyManagement": {
    "anxietyPatterns": "불안 패턴",
    "groundingTechniques": ["그라운딩 기법1", "기법2"],
    "cognitiveReframing": [
      { "negativeThought": "부정적 생각", "reframedThought": "재구성된 생각" }
    ]
  },
  "selfCareRecommendations": {
    "dailyRoutines": [
      { "routine": "일과", "benefit": "효과", "implementation": "실행 방법" }
    ],
    "weeklyActivities": ["주간 활동1", "활동2"],
    "mindfulnessPractices": ["마음챙김 연습1", "연습2"]
  },
  "resilienceBuilding": {
    "resilienceFactors": ["회복탄력성 요인1", "요인2"],
    "buildingStrategies": [
      { "strategy": "강화 전략", "practice": "실천 방법" }
    ],
    "copingMantras": ["대처 만트라1", "만트라2"]
  },
  "parentGuidance": {
    "emotionalClimate": "가정 내 정서적 환경 조언",
    "communicationDuringCrisis": "위기 시 소통 방법",
    "supportWithoutPressure": "압박 없이 지지하는 방법",
    "recognitionOfGrowth": "성장 인정하는 방법"
  },
  "positiveAffirmations": [
    "긍정 확언1", "긍정 확언2", "긍정 확언3", "긍정 확언4", "긍정 확언5"
  ],
  "actionPlan": {
    "morningRoutine": ["아침 루틴1", "루틴2"],
    "dailyCheckIn": "일일 감정 체크인 방법",
    "weeklyReflection": "주간 성찰 주제"
  },
  "counselorNotes": "상담사를 위한 심층 노트"
}
\`\`\`

사주의 특성을 바탕으로 학생의 심리적 건강을 지원할 수 있는 따뜻하고 실질적인 가이드를 제공해주세요.`;
}
