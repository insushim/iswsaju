import { NextRequest, NextResponse } from 'next/server';
import { calculateSaju } from '@/lib/saju/calculator';
import { BirthInfo } from '@/types/saju';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 입력 검증
    const { year, month, day, hour, minute, isLunar, gender } = body;

    if (!year || !month || !day || !gender) {
      return NextResponse.json(
        { success: false, error: '필수 정보가 누락되었습니다.' },
        { status: 400 }
      );
    }

    if (year < 1900 || year > 2100) {
      return NextResponse.json(
        { success: false, error: '유효하지 않은 연도입니다.' },
        { status: 400 }
      );
    }

    if (month < 1 || month > 12) {
      return NextResponse.json(
        { success: false, error: '유효하지 않은 월입니다.' },
        { status: 400 }
      );
    }

    if (day < 1 || day > 31) {
      return NextResponse.json(
        { success: false, error: '유효하지 않은 일입니다.' },
        { status: 400 }
      );
    }

    const birthInfo: BirthInfo = {
      year,
      month,
      day,
      hour: hour !== undefined && hour !== null ? hour : undefined,
      minute: minute !== undefined && minute !== null ? minute : undefined,
      isLunar: isLunar || false,
      gender,
    };

    const sajuResult = calculateSaju(birthInfo);

    return NextResponse.json({
      success: true,
      data: sajuResult,
    });
  } catch (error) {
    console.error('Saju calculation error:', error);
    return NextResponse.json(
      { success: false, error: '사주 계산 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
