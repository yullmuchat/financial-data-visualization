import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: NextRequest) {
  try {
    const { financialData, corpName, year } = await request.json();

    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API 키가 설정되지 않았습니다.' },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey: apiKey,
    });

    const prompt = `
당신은 재무 분석 전문가입니다. 다음 ${corpName}의 ${year}년 재무 데이터를 분석하여 누구나 이해하기 쉽게 설명해주세요.

재무 데이터:
${JSON.stringify(financialData, null, 2)}

다음 항목들을 포함하여 분석해주세요:
1. **전반적인 재무 건전성**: 회사의 전반적인 재무 상태를 평가해주세요.
2. **주요 지표 분석**: 자산, 부채, 자본, 매출, 이익 등 주요 지표들을 쉽게 설명해주세요.
3. **전년 대비 변화**: 전년도와 비교하여 어떤 변화가 있었는지 설명해주세요.
4. **강점과 약점**: 이 회사의 재무적 강점과 주의해야 할 점을 알려주세요.
5. **투자자 관점**: 일반 투자자가 알아야 할 중요한 포인트를 요약해주세요.

응답은 한국어로, 전문 용어는 쉬운 말로 풀어서 설명해주세요. 마크다운 형식으로 작성해주세요.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "당신은 재무 데이터를 누구나 이해할 수 있게 쉽게 설명하는 전문 재무 분석가입니다."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const analysis = completion.choices[0].message.content;

    return NextResponse.json({ analysis });
  } catch (error: any) {
    console.error('OpenAI API 오류:', error);
    return NextResponse.json(
      { error: error.message || 'AI 분석 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

