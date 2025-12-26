import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const corpCode = searchParams.get('corpCode');
  const bsnsYear = searchParams.get('bsnsYear');
  const reprtCode = searchParams.get('reprtCode') || '11011'; // 기본값: 사업보고서

  if (!corpCode || !bsnsYear) {
    return NextResponse.json(
      { error: '회사 코드와 사업연도는 필수입니다.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENDART_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json(
      { error: 'API 키가 설정되지 않았습니다.' },
      { status: 500 }
    );
  }

  try {
    const url = `https://opendart.fss.or.kr/api/fnlttSinglAcnt.json?crtfc_key=${apiKey}&corp_code=${corpCode}&bsns_year=${bsnsYear}&reprt_code=${reprtCode}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== '000') {
      return NextResponse.json(
        { error: data.message || '데이터 조회 실패' },
        { status: 400 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('OpenDart API 오류:', error);
    return NextResponse.json(
      { error: '데이터 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

