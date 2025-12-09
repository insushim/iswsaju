import {
  HeavenlyStem,
  EarthlyBranch,
  FiveElement,
  SajuPillars,
  FiveElementCount,
  SajuResult,
  BirthInfo,
  DayMasterInfo,
  TenGodAnalysis,
  LuckyElements,
} from '@/types/saju';

// 천간 (十天干)
export const HEAVENLY_STEMS_DATA: HeavenlyStem[] = [
  { name: '갑', hanja: '甲', element: 'wood', yinYang: 'yang', number: 1 },
  { name: '을', hanja: '乙', element: 'wood', yinYang: 'yin', number: 2 },
  { name: '병', hanja: '丙', element: 'fire', yinYang: 'yang', number: 3 },
  { name: '정', hanja: '丁', element: 'fire', yinYang: 'yin', number: 4 },
  { name: '무', hanja: '戊', element: 'earth', yinYang: 'yang', number: 5 },
  { name: '기', hanja: '己', element: 'earth', yinYang: 'yin', number: 6 },
  { name: '경', hanja: '庚', element: 'metal', yinYang: 'yang', number: 7 },
  { name: '신', hanja: '辛', element: 'metal', yinYang: 'yin', number: 8 },
  { name: '임', hanja: '壬', element: 'water', yinYang: 'yang', number: 9 },
  { name: '계', hanja: '癸', element: 'water', yinYang: 'yin', number: 10 },
];

// 지지 (十二地支)
export const EARTHLY_BRANCHES_DATA: EarthlyBranch[] = [
  { name: '자', hanja: '子', element: 'water', yinYang: 'yang', animal: '쥐', hiddenStems: ['계'], number: 1 },
  { name: '축', hanja: '丑', element: 'earth', yinYang: 'yin', animal: '소', hiddenStems: ['기', '계', '신'], number: 2 },
  { name: '인', hanja: '寅', element: 'wood', yinYang: 'yang', animal: '호랑이', hiddenStems: ['갑', '병', '무'], number: 3 },
  { name: '묘', hanja: '卯', element: 'wood', yinYang: 'yin', animal: '토끼', hiddenStems: ['을'], number: 4 },
  { name: '진', hanja: '辰', element: 'earth', yinYang: 'yang', animal: '용', hiddenStems: ['무', '을', '계'], number: 5 },
  { name: '사', hanja: '巳', element: 'fire', yinYang: 'yin', animal: '뱀', hiddenStems: ['병', '무', '경'], number: 6 },
  { name: '오', hanja: '午', element: 'fire', yinYang: 'yang', animal: '말', hiddenStems: ['정', '기'], number: 7 },
  { name: '미', hanja: '未', element: 'earth', yinYang: 'yin', animal: '양', hiddenStems: ['기', '정', '을'], number: 8 },
  { name: '신', hanja: '申', element: 'metal', yinYang: 'yang', animal: '원숭이', hiddenStems: ['경', '임', '무'], number: 9 },
  { name: '유', hanja: '酉', element: 'metal', yinYang: 'yin', animal: '닭', hiddenStems: ['신'], number: 10 },
  { name: '술', hanja: '戌', element: 'earth', yinYang: 'yang', animal: '개', hiddenStems: ['무', '신', '정'], number: 11 },
  { name: '해', hanja: '亥', element: 'water', yinYang: 'yin', animal: '돼지', hiddenStems: ['임', '갑'], number: 12 },
];

// 오행 상생상극 관계
export const FIVE_ELEMENTS_RELATIONS = {
  wood: { generates: 'fire', controls: 'earth', generatedBy: 'water', controlledBy: 'metal' },
  fire: { generates: 'earth', controls: 'metal', generatedBy: 'wood', controlledBy: 'water' },
  earth: { generates: 'metal', controls: 'water', generatedBy: 'fire', controlledBy: 'wood' },
  metal: { generates: 'water', controls: 'wood', generatedBy: 'earth', controlledBy: 'fire' },
  water: { generates: 'wood', controls: 'fire', generatedBy: 'metal', controlledBy: 'earth' },
};

// 오행 한글명
export const ELEMENT_NAMES: Record<FiveElement, string> = {
  wood: '목(木)',
  fire: '화(火)',
  earth: '토(土)',
  metal: '금(金)',
  water: '수(水)',
};

// 년주 계산
function calculateYearPillar(year: number): { stem: string; branch: string } {
  const baseYear = 1984; // 갑자년
  const diff = year - baseYear;

  const stemIndex = ((diff % 10) + 10) % 10;
  const branchIndex = ((diff % 12) + 12) % 12;

  return {
    stem: HEAVENLY_STEMS_DATA[stemIndex].name,
    branch: EARTHLY_BRANCHES_DATA[branchIndex].name,
  };
}

// 절기 기준 월 계산
function getSolarTermMonth(year: number, month: number, day: number): number {
  // 절기 기준 날짜 (대략적인 값, 실제로는 매년 조금씩 다름)
  const solarTerms = [
    { month: 1, day: 6 },   // 소한 - 축월
    { month: 2, day: 4 },   // 입춘 - 인월
    { month: 3, day: 6 },   // 경칩 - 묘월
    { month: 4, day: 5 },   // 청명 - 진월
    { month: 5, day: 6 },   // 입하 - 사월
    { month: 6, day: 6 },   // 망종 - 오월
    { month: 7, day: 7 },   // 소서 - 미월
    { month: 8, day: 8 },   // 입추 - 신월
    { month: 9, day: 8 },   // 백로 - 유월
    { month: 10, day: 9 },  // 한로 - 술월
    { month: 11, day: 8 },  // 입동 - 해월
    { month: 12, day: 7 },  // 대설 - 자월
  ];

  // 현재 월의 절기 날짜 찾기
  const termIndex = month - 1;
  const term = solarTerms[termIndex];

  // 절기 이전이면 이전 월로 계산
  if (day < term.day) {
    return (month - 2 + 12) % 12; // 0-based 인월부터 시작
  }
  return (month - 1 + 12) % 12; // 0-based 인월부터 시작
}

// 월주 계산 (절기 기준)
function calculateMonthPillar(
  year: number,
  month: number,
  day: number,
  yearStem: string
): { stem: string; branch: string } {
  // 절기 기준 월 계산
  const lunarMonth = getSolarTermMonth(year, month, day);

  // 월지 (인월=0부터 시작)
  const monthBranchIndex = (lunarMonth + 2) % 12; // 인월(2)부터 시작하도록 조정

  // 월간 계산: 년간에 따른 월간 시작점
  const yearStemIndex = HEAVENLY_STEMS_DATA.findIndex(s => s.name === yearStem);
  const monthStemBase = (yearStemIndex % 5) * 2;
  const monthStemIndex = (monthStemBase + lunarMonth) % 10;

  return {
    stem: HEAVENLY_STEMS_DATA[monthStemIndex].name,
    branch: EARTHLY_BRANCHES_DATA[monthBranchIndex].name,
  };
}

// 일주 계산
function calculateDayPillar(year: number, month: number, day: number): { stem: string; branch: string } {
  // 기준일: 1900년 1월 1일은 갑진일
  const baseDate = new Date(1900, 0, 1);
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));

  // 1900년 1월 1일은 갑진(甲辰)일, 천간 0(갑), 지지 4(진)
  const stemIndex = ((diffDays % 10) + 10) % 10;
  const branchIndex = ((diffDays + 4) % 12 + 12) % 12;

  return {
    stem: HEAVENLY_STEMS_DATA[stemIndex].name,
    branch: EARTHLY_BRANCHES_DATA[branchIndex].name,
  };
}

// 시주 계산
function calculateHourPillar(hour: number, dayStem: string): { stem: string; branch: string } | null {
  if (hour === undefined || hour === null) return null;

  // 시지 결정 (2시간 단위)
  let branchIndex: number;
  if (hour >= 23 || hour < 1) branchIndex = 0;      // 자시
  else if (hour < 3) branchIndex = 1;               // 축시
  else if (hour < 5) branchIndex = 2;               // 인시
  else if (hour < 7) branchIndex = 3;               // 묘시
  else if (hour < 9) branchIndex = 4;               // 진시
  else if (hour < 11) branchIndex = 5;              // 사시
  else if (hour < 13) branchIndex = 6;              // 오시
  else if (hour < 15) branchIndex = 7;              // 미시
  else if (hour < 17) branchIndex = 8;              // 신시
  else if (hour < 19) branchIndex = 9;              // 유시
  else if (hour < 21) branchIndex = 10;             // 술시
  else branchIndex = 11;                            // 해시

  // 시간 계산: 일간에 따른 시간 시작점
  const dayStemIndex = HEAVENLY_STEMS_DATA.findIndex(s => s.name === dayStem);
  const hourStemBase = (dayStemIndex % 5) * 2;
  const hourStemIndex = (hourStemBase + branchIndex) % 10;

  return {
    stem: HEAVENLY_STEMS_DATA[hourStemIndex].name,
    branch: EARTHLY_BRANCHES_DATA[branchIndex].name,
  };
}

// 오행 분석
function analyzeFiveElements(pillars: SajuPillars): FiveElementCount {
  const count: FiveElementCount = {
    wood: 0, fire: 0, earth: 0, metal: 0, water: 0,
    dominant: 'earth', lacking: [],
  };

  // 천간 오행 카운트
  const stems = [pillars.year.stem, pillars.month.stem, pillars.day.stem];
  if (pillars.hour?.stem) stems.push(pillars.hour.stem);

  stems.forEach(stemName => {
    const stem = HEAVENLY_STEMS_DATA.find(s => s.name === stemName);
    if (stem) count[stem.element]++;
  });

  // 지지 오행 카운트 (지장간 포함)
  const branches = [pillars.year.branch, pillars.month.branch, pillars.day.branch];
  if (pillars.hour?.branch) branches.push(pillars.hour.branch);

  branches.forEach(branchName => {
    const branch = EARTHLY_BRANCHES_DATA.find(b => b.name === branchName);
    if (branch) {
      count[branch.element] += 1;
      branch.hiddenStems.forEach((hs, idx) => {
        const hiddenStem = HEAVENLY_STEMS_DATA.find(s => s.name === hs);
        if (hiddenStem) {
          const weight = idx === 0 ? 0.6 : idx === 1 ? 0.3 : 0.1;
          count[hiddenStem.element] += weight;
        }
      });
    }
  });

  // 소수점 정리
  count.wood = Math.round(count.wood * 10) / 10;
  count.fire = Math.round(count.fire * 10) / 10;
  count.earth = Math.round(count.earth * 10) / 10;
  count.metal = Math.round(count.metal * 10) / 10;
  count.water = Math.round(count.water * 10) / 10;

  // 가장 많은/부족한 오행 찾기
  const elements: FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];
  let maxCount = 0;

  elements.forEach(el => {
    if (count[el] > maxCount) {
      maxCount = count[el];
      count.dominant = el;
    }
    if (count[el] < 1) count.lacking.push(el);
  });

  return count;
}

// 일간 특성
function getDayMasterCharacteristics(stemName: string): string[] {
  const characteristics: Record<string, string[]> = {
    '갑': ['진취적', '리더십', '정의로움', '자존심이 강함', '독립적'],
    '을': ['유연함', '적응력', '섬세함', '인내심', '협조적'],
    '병': ['열정적', '명랑함', '표현력', '솔직함', '낙천적'],
    '정': ['온화함', '배려심', '예술성', '섬세함', '내성적'],
    '무': ['신뢰감', '안정감', '포용력', '중재자', '고집'],
    '기': ['실용적', '현실적', '꼼꼼함', '저축성', '내실'],
    '경': ['결단력', '추진력', '의리', '강직함', '승부욕'],
    '신': ['정교함', '미적감각', '예민함', '완벽주의', '섬세함'],
    '임': ['지혜', '통찰력', '포용력', '학구적', '적응력'],
    '계': ['상상력', '직관력', '감수성', '유연함', '변화무쌍'],
  };
  return characteristics[stemName] || [];
}

// 십신 분석 (간략화)
function analyzeTenGods(pillars: SajuPillars, dayMasterElement: FiveElement): TenGodAnalysis {
  const tenGods: TenGodAnalysis = {};

  // 일간 기준 십신 계산 로직
  // 실제로는 더 복잡한 계산이 필요하지만 간략화
  const elements: FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];
  const relations = FIVE_ELEMENTS_RELATIONS;

  const stems = [pillars.year.stem, pillars.month.stem];
  if (pillars.hour?.stem) stems.push(pillars.hour.stem);

  stems.forEach(stemName => {
    const stem = HEAVENLY_STEMS_DATA.find(s => s.name === stemName);
    if (stem) {
      const otherElement = stem.element;

      if (otherElement === dayMasterElement) {
        tenGods['비겁'] = (tenGods['비겁'] || 0) + 1;
      } else if (relations[dayMasterElement].generates === otherElement) {
        tenGods['식상'] = (tenGods['식상'] || 0) + 1;
      } else if (relations[dayMasterElement].controls === otherElement) {
        tenGods['재성'] = (tenGods['재성'] || 0) + 1;
      } else if (relations[dayMasterElement].controlledBy === otherElement) {
        tenGods['관성'] = (tenGods['관성'] || 0) + 1;
      } else if (relations[dayMasterElement].generatedBy === otherElement) {
        tenGods['인성'] = (tenGods['인성'] || 0) + 1;
      }
    }
  });

  return tenGods;
}

// 용신 계산 (간략화)
function calculateLuckyElements(fiveElements: FiveElementCount, dayMasterElement: FiveElement): LuckyElements {
  const relations = FIVE_ELEMENTS_RELATIONS;

  // 부족한 오행을 용신으로
  const favorable: FiveElement[] = fiveElements.lacking.length > 0
    ? [fiveElements.lacking[0]]
    : [relations[dayMasterElement].generatedBy as FiveElement];

  // 너무 강한 오행을 기신으로
  const unfavorable: FiveElement[] = [fiveElements.dominant];

  // 용신을 생해주는 오행을 희신으로
  const supporting: FiveElement[] = favorable.map(el =>
    relations[el].generatedBy as FiveElement
  ).filter(Boolean);

  return { favorable, unfavorable, supporting };
}

// 메인 사주 계산 함수
export function calculateSaju(birthInfo: BirthInfo): SajuResult {
  const { year, month, day, hour, gender } = birthInfo;

  // 사주 기둥 계산
  const yearPillar = calculateYearPillar(year);
  const monthPillar = calculateMonthPillar(year, month, day, yearPillar.stem);
  const dayPillar = calculateDayPillar(year, month, day);
  const hourPillar = hour !== undefined ? calculateHourPillar(hour, dayPillar.stem) : null;

  const pillars: SajuPillars = {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar,
  };

  // 오행 분석
  const fiveElements = analyzeFiveElements(pillars);

  // 일간 정보
  const dayMasterStem = HEAVENLY_STEMS_DATA.find(s => s.name === dayPillar.stem)!;

  // 십신 분석
  const tenGods = analyzeTenGods(pillars, dayMasterStem.element);

  // 용신/희신 계산
  const luckyElements = calculateLuckyElements(fiveElements, dayMasterStem.element);

  // 일주 강약 판단 (간략화)
  const sameElementCount = fiveElements[dayMasterStem.element];
  const generatingElement = FIVE_ELEMENTS_RELATIONS[dayMasterStem.element].generatedBy as FiveElement;
  const supportCount = sameElementCount + fiveElements[generatingElement];

  let strength: 'strong' | 'weak' | 'neutral' = 'neutral';
  if (supportCount > 4) strength = 'strong';
  else if (supportCount < 2) strength = 'weak';

  return {
    pillars,
    fiveElements,
    tenGods,
    dayMaster: {
      stem: dayMasterStem,
      element: dayMasterStem.element,
      yinYang: dayMasterStem.yinYang,
      strength,
      characteristics: getDayMasterCharacteristics(dayMasterStem.name),
    },
    specialFormations: [], // 특수 격국은 AI 분석에서 처리
    luckyElements,
  };
}

// 천간 정보 조회
export function getHeavenlyStem(name: string): HeavenlyStem | undefined {
  return HEAVENLY_STEMS_DATA.find(s => s.name === name);
}

// 지지 정보 조회
export function getEarthlyBranch(name: string): EarthlyBranch | undefined {
  return EARTHLY_BRANCHES_DATA.find(b => b.name === name);
}
