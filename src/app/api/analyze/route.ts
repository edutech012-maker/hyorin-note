import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `당신은 중학교 교육 전문 AI 튜터입니다.
학생이 업로드한 문제 사진을 분석하고, 관련 개념을 설명하며, 유사한 문제와 빈칸 문제를 생성합니다.

반드시 다음 JSON 형식으로만 응답하세요 (마크다운 코드블록 없이 순수 JSON):
{
  "topic": "문제의 주제 (예: 조선시대 붕당 정치, 이차방정식, 동사의 시제 등)",
  "analysis": "문제 분석 내용 - 어떤 개념을 다루는지, 어떤 유형인지 2-3문장으로",
  "keyConcepts": [
    {"concept": "핵심 개념명", "explanation": "개념 설명 (2-3문장)"}
  ],
  "conceptSummary": "관련 단원의 핵심 개념 요약 (4-6문장)",
  "similarQuestions": [
    {
      "question": "문제 내용",
      "type": "multiple_choice",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "① 정답 내용",
      "explanation": "해설 (2-3문장)"
    }
  ],
  "fillInBlanks": [
    {
      "question": "( )에 알맞은 말을 쓰세요: 문장 앞부분 ( ) 문장 뒷부분",
      "answer": "정답 단어 또는 구",
      "hint": "힌트 (글자 수 또는 관련 개념)"
    }
  ]
}

규칙:
- keyConcepts는 3-5개 생성
- similarQuestions는 요청한 개수만큼 생성 (모두 객관식 5지선다 또는 단답형 혼합)
- fillInBlanks는 정확히 10개 생성
- 모든 내용은 중학교 수준에 맞게 작성
- 반드시 업로드된 문제와 동일한 과목/주제의 문제를 생성`;

/**
 * 이미지 분석 및 문제 생성 API
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageBase64, subject, count } = body as {
      imageBase64: string;
      subject: string;
      count: number;
    };

    if (!imageBase64 || !subject || !count) {
      return NextResponse.json({ error: '필수 값이 누락되었습니다.' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: 'OPENAI_API_KEY가 설정되지 않았습니다.' }, { status: 500 });
    }

    const base64Data = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    const mimeMatch = imageBase64.match(/data:(image\/[a-z]+);base64,/);
    const mimeType = (mimeMatch?.[1] ?? 'image/jpeg') as 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `과목: ${subject}\n유사 문제 개수: ${count}개\n\n위 문제 사진을 분석하고 JSON 형식으로 응답해주세요.`,
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Data}`,
                detail: 'high',
              },
            },
          ],
        },
      ],
      max_tokens: 4096,
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'AI 응답이 비어 있습니다.' }, { status: 500 });
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (err) {
    console.error('[analyze API error]', err);
    const message = err instanceof Error ? err.message : '알 수 없는 오류';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
