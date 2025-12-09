import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createAcademicCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  specificConcerns?: string
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학을 활용한 학습 상담 전문가입니다.
학생의 사주 분석 결과를 바탕으로 맞춤형 학업 상담 자료를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${specificConcerns ? `## 구체적인 고민
${specificConcerns}` : ''}

---

다음 형식의 JSON으로 학업 상담 자료를 작성해주세요:

\`\`\`json
{
  "counselingTitle": "학업 상담 제목",
  "studentProfile": {
    "learnerType": "학습자 유형",
    "cognitiveStrengths": ["인지적 강점1", "강점2", "강점3"],
    "cognitiveWeaknesses": ["개선 필요 영역1", "영역2"],
    "motivationFactors": ["동기 부여 요인1", "요인2", "요인3"],
    "stressFactors": ["스트레스 요인1", "요인2"]
  },
  "subjectAnalysis": {
    "strongSubjects": [
      { "subject": "과목명", "reason": "잘 맞는 이유", "advancementTips": "더 잘하기 위한 조언" }
    ],
    "challengingSubjects": [
      { "subject": "과목명", "reason": "어려운 이유", "improvementStrategy": "개선 전략" }
    ]
  },
  "studyStrategy": {
    "optimalStudyTime": "최적의 공부 시간대",
    "studyEnvironment": "적합한 학습 환경",
    "effectiveMethods": [
      { "method": "학습 방법", "description": "설명", "application": "적용 방법" }
    ],
    "avoidMethods": ["피해야 할 방법1", "방법2"]
  },
  "concentrationTips": {
    "focusDuration": "권장 집중 시간",
    "breakPattern": "휴식 패턴",
    "concentrationTechniques": ["집중력 향상 기법1", "기법2"]
  },
  "examStrategy": {
    "preparationStyle": "시험 준비 스타일",
    "examDayTips": ["시험 당일 팁1", "팁2"],
    "anxietyManagement": "시험 불안 관리 방법"
  },
  "goalSetting": {
    "shortTermGoals": [{ "goal": "단기 목표", "timeline": "기간", "actionSteps": ["실행 단계1"] }],
    "longTermGoals": [{ "goal": "장기 목표", "timeline": "기간", "milestones": ["중간 목표1"] }]
  },
  "parentGuidance": {
    "supportMethods": ["지원 방법1", "방법2"],
    "communicationTips": ["소통 팁1", "팁2"],
    "avoidBehaviors": ["피해야 할 행동1", "행동2"]
  },
  "actionPlan": {
    "immediate": ["즉시 실행할 것1", "것2"],
    "thisWeek": ["이번 주에 할 것1", "것2"],
    "thisMonth": ["이번 달에 할 것1", "것2"]
  },
  "counselorNotes": "상담사를 위한 참고 사항"
}
\`\`\``;
}
