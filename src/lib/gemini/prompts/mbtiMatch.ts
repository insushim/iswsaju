import { SajuResult, SajuInterpretation } from '@/types/saju';

export function createMBTIMatchPrompt(
  sajuInterpretation: SajuInterpretation,
  sajuResult: SajuResult
): string {
  return `당신은 사주명리학과 MBTI 성격 유형 분석 전문가입니다.
아래 사주 분석 결과를 바탕으로 가장 유사한 MBTI 유형을 분석해주세요.

## 사주 분석 요약
${JSON.stringify(sajuInterpretation, null, 2)}

## 사주 원국 데이터
- 일간: ${sajuResult.dayMaster.stem.name} (${sajuResult.dayMaster.element}, ${sajuResult.dayMaster.yinYang})
- 오행 분포: 목${sajuResult.fiveElements.wood.toFixed(1)}/화${sajuResult.fiveElements.fire.toFixed(1)}/토${sajuResult.fiveElements.earth.toFixed(1)}/금${sajuResult.fiveElements.metal.toFixed(1)}/수${sajuResult.fiveElements.water.toFixed(1)}

---

다음 형식의 JSON으로 MBTI 매칭 결과를 작성해주세요:

\`\`\`json
{
  "primaryMBTI": {
    "type": "XXXX",
    "confidence": 85,
    "koreanName": "한글 명칭",
    "nickname": "별명",
    "matchingReasons": [
      { "dimension": "E/I", "sajuEvidence": "사주적 근거", "tendency": "E", "strength": "강함" },
      { "dimension": "S/N", "sajuEvidence": "사주적 근거", "tendency": "N", "strength": "중간" },
      { "dimension": "T/F", "sajuEvidence": "사주적 근거", "tendency": "T", "strength": "강함" },
      { "dimension": "J/P", "sajuEvidence": "사주적 근거", "tendency": "J", "strength": "약함" }
    ]
  },
  "secondaryMBTI": {
    "type": "YYYY",
    "confidence": 65,
    "koreanName": "한글 명칭",
    "differenceFromPrimary": "1차 유형과의 차이점"
  },
  "mbtiDescription": {
    "overview": "전체 설명 (200자)",
    "strengths": ["강점1", "강점2", "강점3"],
    "weaknesses": ["약점1", "약점2"],
    "famousPeople": ["유명인1", "유명인2", "유명인3"],
    "compatibleTypes": ["잘 맞는 유형1", "유형2"],
    "challengingTypes": ["어려운 유형1", "유형2"]
  },
  "sajuMBTIFusion": {
    "uniqueBlend": "사주+MBTI 융합 해석 (300자)",
    "hiddenPotential": "숨겨진 잠재력",
    "growthPath": "성장 방향",
    "cautionPoints": ["주의점1", "주의점2"]
  },
  "studentApplications": {
    "studyStyle": "학습 스타일 특성",
    "socialStyle": "사회적 관계 특성",
    "careerHints": "진로 힌트",
    "stressPattern": "스트레스 패턴"
  },
  "funFacts": ["재미있는 사실1", "사실2", "사실3"]
}
\`\`\`

사주의 오행, 음양, 십신의 특성을 MBTI의 4가지 차원과 연결하여 분석해주세요.
학생들이 흥미를 가질 수 있도록 친근하고 재미있게 작성해주세요.`;
}
