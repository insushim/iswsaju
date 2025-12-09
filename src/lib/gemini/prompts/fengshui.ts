import { SajuResult, StudentInfo } from '@/types/saju';

export function createFengshuiPrompt(sajuResult: SajuResult, studentInfo: StudentInfo): string {
  const currentYear = new Date().getFullYear();
  const age = currentYear - studentInfo.birthYear + 1;

  return `당신은 30년 경력의 풍수지리 대가이자 공간 에너지 전문가입니다.
사주 원국을 바탕으로 이 사람에게 좋은 주거 환경과 공간 배치에 대해 조언해주세요.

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

## 용신(필요한 오행)
- 유리한 오행: ${sajuResult.luckyElements.favorable.join(', ')}
- 지원 오행: ${sajuResult.luckyElements.supporting.join(', ')}
- 불리한 오행: ${sajuResult.luckyElements.unfavorable.join(', ')}

---

다음 형식으로 풍수지리 조언을 JSON으로 출력해주세요:

\`\`\`json
{
  "overallAnalysis": {
    "title": "풍수 종합 분석",
    "content": "사주를 바탕으로 한 전체적인 풍수 분석 (200자 내외)"
  },
  "locationAdvice": {
    "title": "주거지 선택 가이드",
    "direction": {
      "lucky": ["길한 방위들 (예: 동쪽, 남동쪽)"],
      "unlucky": ["흉한 방위들"],
      "reason": "사주적 근거"
    },
    "floorLevel": {
      "recommendation": "높은 층/중간 층/낮은 층 중 추천",
      "idealRange": "이상적인 층수 범위 (예: 3~7층)",
      "reason": "사주적 근거",
      "avoidFloors": ["피해야 할 층수나 숫자"]
    },
    "terrain": {
      "recommendation": "추천 지형 특성",
      "goodFeatures": ["좋은 주변 환경 특징들"],
      "avoidFeatures": ["피해야 할 환경 특징들"],
      "reason": "사주적 근거"
    },
    "nearWater": {
      "recommendation": "물(강, 바다, 호수) 근처 거주 적합성",
      "reason": "사주적 근거"
    },
    "nearMountain": {
      "recommendation": "산 근처 거주 적합성",
      "reason": "사주적 근거"
    }
  },
  "roomArrangement": {
    "title": "방 배치 및 인테리어",
    "bedroom": {
      "idealDirection": "침실 방향",
      "bedPlacement": "침대 배치 방향",
      "colors": ["추천 색상들"],
      "avoid": ["피해야 할 것들"],
      "reason": "사주적 근거"
    },
    "studyRoom": {
      "idealDirection": "공부방/서재 방향",
      "deskPlacement": "책상 배치 방향",
      "colors": ["추천 색상들"],
      "studyTips": ["공부 환경 조성 팁들"],
      "reason": "사주적 근거"
    },
    "livingRoom": {
      "arrangement": "거실 배치 조언",
      "colors": ["추천 색상들"],
      "reason": "사주적 근거"
    }
  },
  "luckyItems": {
    "title": "행운을 부르는 아이템",
    "plants": {
      "recommended": ["추천 식물들"],
      "placement": "배치 위치",
      "reason": "사주적 근거"
    },
    "decorations": {
      "items": ["추천 장식품들"],
      "placement": "배치 위치",
      "reason": "사주적 근거"
    },
    "materials": {
      "recommended": ["추천 소재들 (나무, 금속, 돌 등)"],
      "reason": "사주적 근거"
    }
  },
  "avoidItems": {
    "title": "피해야 할 것들",
    "items": [
      {
        "item": "피해야 할 아이템/배치",
        "reason": "이유"
      }
    ]
  },
  "colorScheme": {
    "title": "공간 컬러 스킴",
    "mainColors": ["주요 인테리어 색상들"],
    "accentColors": ["포인트 색상들"],
    "avoidColors": ["피해야 할 색상들"],
    "reason": "사주적 근거"
  },
  "elementBalance": {
    "title": "오행 균형 인테리어",
    "needToAdd": [
      {
        "element": "보완이 필요한 오행",
        "items": ["해당 오행을 보완하는 아이템들"],
        "colors": ["해당 오행 색상들"],
        "placement": "배치 위치"
      }
    ],
    "needToReduce": [
      {
        "element": "줄여야 할 오행",
        "avoid": ["피해야 할 것들"]
      }
    ]
  },
  "studyLuck": {
    "title": "학업운 향상 풍수",
    "deskDirection": "책상이 향할 방향",
    "seatingPosition": "앉는 위치 조언",
    "luckyItems": ["학업운 향상 아이템들"],
    "tips": ["학업 환경 조성 팁들"]
  },
  "seasonalTips": {
    "title": "계절별 풍수 조언",
    "spring": "봄철 풍수 팁",
    "summer": "여름철 풍수 팁",
    "autumn": "가을철 풍수 팁",
    "winter": "겨울철 풍수 팁"
  },
  "luckyNumbers": {
    "title": "행운의 숫자",
    "numbers": [3, 7],
    "usage": "숫자 활용 팁 (층수, 호수, 방 번호 등)"
  }
}
\`\`\`

중요:
1. 사주의 오행 균형을 기반으로 부족한 오행을 보완하는 풍수 조언을 해주세요
2. 학생이므로 학업운 향상에 초점을 맞춰주세요
3. 실제로 적용 가능한 현실적인 조언을 해주세요
4. 반드시 유효한 JSON 형식으로만 응답해주세요
`;
}
