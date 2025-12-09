import { SajuResult, StudentInfo } from '@/types/saju';

export function createPhysiognomyPrompt(sajuResult: SajuResult, studentInfo: StudentInfo): string {
  const currentYear = new Date().getFullYear();
  const age = currentYear - studentInfo.birthYear + 1;

  return `당신은 30년 경력의 관상학 대가이자 동양 미학 전문가입니다.
사주 원국을 바탕으로 이 사람에게 좋은 관상학적 특징과 얼굴 스타일링 조언을 해주세요.

## 학생 정보
- 이름: ${studentInfo.name}
- 나이: ${age}세 (${studentInfo.birthYear}년생)
- 성별: ${studentInfo.gender === 'male' ? '남' : '여'}

## 사주 원국
- 년주: ${sajuResult.pillars.year.stem}${sajuResult.pillars.year.branch}
- 월주: ${sajuResult.pillars.month.stem}${sajuResult.pillars.month.branch}
- 일주: ${sajuResult.pillars.day.stem}${sajuResult.pillars.day.branch}
${sajuResult.pillars.hour ? `- 시주: ${sajuResult.pillars.hour.stem}${sajuResult.pillars.hour.branch}` : '- 시주: 미상'}

## 오행 분포
- 목(木): ${sajuResult.fiveElements.wood.toFixed(1)}
- 화(火): ${sajuResult.fiveElements.fire.toFixed(1)}
- 토(土): ${sajuResult.fiveElements.earth.toFixed(1)}
- 금(金): ${sajuResult.fiveElements.metal.toFixed(1)}
- 수(水): ${sajuResult.fiveElements.water.toFixed(1)}
- 가장 강한 오행: ${sajuResult.fiveElements.dominant}
- 부족한 오행: ${sajuResult.fiveElements.lacking.join(', ') || '없음'}

## 일간 분석
- 일간: ${sajuResult.dayMaster.stem.name}(${sajuResult.dayMaster.stem.hanja})
- 오행: ${sajuResult.dayMaster.element}
- 음양: ${sajuResult.dayMaster.yinYang}
- 일간 강약: ${sajuResult.dayMaster.strength}

---

다음 형식으로 관상학적 조언을 JSON으로 출력해주세요:

\`\`\`json
{
  "overallAnalysis": {
    "title": "관상 종합 분석",
    "content": "사주를 바탕으로 한 전체적인 관상 분석 (200자 내외)"
  },
  "idealFaceFeatures": {
    "title": "이상적인 관상 특징",
    "forehead": {
      "feature": "이마 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "eyebrows": {
      "feature": "눈썹 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "eyes": {
      "feature": "눈 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "nose": {
      "feature": "코 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "mouth": {
      "feature": "입 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "chin": {
      "feature": "턱 관련 좋은 특징",
      "reason": "사주적 근거"
    },
    "ears": {
      "feature": "귀 관련 좋은 특징",
      "reason": "사주적 근거"
    }
  },
  "stylingAdvice": {
    "title": "얼굴 스타일링 조언",
    "hairStyle": {
      "recommendation": "추천 헤어스타일",
      "reason": "사주적 근거",
      "avoidStyles": ["피해야 할 스타일들"]
    },
    "eyebrowShape": {
      "recommendation": "추천 눈썹 모양",
      "reason": "사주적 근거"
    },
    "makeup": {
      "recommendation": "메이크업 조언 (남성의 경우 피부관리 조언)",
      "luckyColors": ["추천 색상들"],
      "reason": "사주적 근거"
    },
    "accessories": {
      "glasses": "안경 추천 스타일",
      "earrings": "귀걸이 추천 (해당시)",
      "reason": "사주적 근거"
    }
  },
  "luckyFeatures": {
    "title": "행운을 부르는 관상 포인트",
    "features": [
      {
        "area": "관상 부위",
        "description": "이 부위를 어떻게 가꾸면 좋은지",
        "benefit": "얻을 수 있는 운"
      }
    ]
  },
  "cautionFeatures": {
    "title": "주의해야 할 관상 포인트",
    "features": [
      {
        "area": "관상 부위",
        "caution": "주의할 점",
        "solution": "보완 방법"
      }
    ]
  },
  "seasonalAdvice": {
    "title": "계절별 관상 관리",
    "spring": "봄철 관리 팁",
    "summer": "여름철 관리 팁",
    "autumn": "가을철 관리 팁",
    "winter": "겨울철 관리 팁"
  },
  "colorTherapy": {
    "title": "오행 기반 컬러 테라피",
    "luckyColors": ["행운의 색상들"],
    "unluckyColors": ["피해야 할 색상들"],
    "dailyColorTip": "일상에서 색상 활용 팁"
  }
}
\`\`\`

중요:
1. 사주의 오행 균형을 기반으로 부족한 오행을 보완하는 관상 조언을 해주세요
2. 일간의 특성을 고려한 스타일링을 추천해주세요
3. 학생의 나이와 성별에 맞는 현실적인 조언을 해주세요
4. 반드시 유효한 JSON 형식으로만 응답해주세요
`;
}
