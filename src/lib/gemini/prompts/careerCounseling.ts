import { StudentInfo, SajuInterpretation } from '@/types/saju';

export function createCareerCounselingPrompt(
  sajuInterpretation: SajuInterpretation,
  customizedInterpretation: SajuInterpretation | null,
  studentInfo: StudentInfo,
  specificConcerns?: string
): string {
  const interpretation = customizedInterpretation || sajuInterpretation;

  return `당신은 사주명리학 기반 진로 상담 전문가입니다.
학생의 사주 분석과 관심사를 바탕으로 맞춤형 진로 상담 자료를 작성해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 학년: ${studentInfo.grade || '미입력'}
- 성별: ${studentInfo.gender === 'male' ? '남학생' : '여학생'}

## 사주 기반 분석 결과
${JSON.stringify(interpretation, null, 2)}

${specificConcerns ? `## 구체적인 고민
${specificConcerns}` : ''}

---

다음 형식의 JSON으로 진로 상담 자료를 작성해주세요:

\`\`\`json
{
  "counselingTitle": "진로 상담 제목",
  "careerProfile": {
    "coreValues": ["핵심 가치1", "가치2", "가치3"],
    "workStylePreference": "선호하는 업무 스타일",
    "environmentPreference": "선호하는 근무 환경",
    "teamPreference": "팀/개인 작업 선호도",
    "leadershipStyle": "리더십 성향"
  },
  "aptitudeAnalysis": {
    "primaryAptitudes": [
      {
        "aptitude": "적성 영역",
        "strength": "강함",
        "description": "설명",
        "relatedCareers": ["관련 직업1", "직업2"]
      }
    ],
    "hiddenPotentials": [
      { "potential": "잠재력 영역", "developmentTips": "개발 방법" }
    ]
  },
  "careerRecommendations": {
    "highlyRecommended": [
      {
        "career": "직업명",
        "field": "분야",
        "matchScore": 95,
        "reasons": ["이유1", "이유2"],
        "requiredSkills": ["필요 역량1", "역량2"],
        "educationPath": "추천 학과/진학 경로",
        "growthPotential": "성장 가능성"
      }
    ],
    "recommended": [
      {
        "career": "직업명",
        "field": "분야",
        "matchScore": 80,
        "reasons": ["이유1"],
        "notes": "참고사항"
      }
    ],
    "possibleWithEffort": [
      {
        "career": "직업명",
        "challenges": ["도전 요소1"],
        "developmentNeeded": ["필요한 노력1"]
      }
    ]
  },
  "futureIndustryMatch": {
    "emergingFields": [
      {
        "field": "미래 유망 분야",
        "matchReason": "적합 이유",
        "preparationTips": "준비 방법"
      }
    ],
    "technologyAffinity": "기술 친화도",
    "adaptabilityToChange": "변화 적응력"
  },
  "educationGuidance": {
    "recommendedTracks": [
      { "track": "인문계/자연계/예체능 등", "reason": "추천 이유" }
    ],
    "recommendedMajors": [
      {
        "major": "학과명",
        "universities": ["추천 대학1", "대학2"],
        "careerPath": "졸업 후 진로"
      }
    ],
    "certifications": ["추천 자격증1", "자격증2"],
    "extracurriculars": ["추천 비교과 활동1", "활동2"]
  },
  "careerRoadmap": {
    "currentStage": { "focus": "현재 집중해야 할 것", "actions": ["실행 항목1", "항목2"] },
    "highSchool": { "goals": ["목표1", "목표2"], "activities": ["활동1", "활동2"] },
    "university": { "focus": "대학 시기 집중 사항", "experiences": ["경험1", "경험2"] },
    "earlyCareer": { "entryPath": "입직 경로", "growthStrategy": "성장 전략" }
  },
  "parentGuidance": {
    "supportStrategies": ["지원 전략1", "전략2"],
    "conversationTopics": ["대화 주제1", "주제2"],
    "commonMistakes": ["피해야 할 실수1"]
  },
  "actionPlan": {
    "thisMonth": ["이번 달 할 일1", "할 일2"],
    "thisSemester": ["이번 학기 할 일1", "할 일2"],
    "thisYear": ["올해 할 일1", "할 일2"]
  },
  "counselorNotes": "상담사를 위한 심층 분석 노트"
}
\`\`\`

사주의 특성을 현대 직업 세계와 연결하여 구체적이고 실현 가능한 진로 가이드를 제공해주세요.`;
}
