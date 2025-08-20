import { NextRequest, NextResponse } from "next/server";
import { Client } from "@notionhq/client";

// Notion 클라이언트 초기화
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message, plan } = body;

    // 필수 필드 검증
    if (!name || !email) {
      return NextResponse.json(
        { error: "이름과 이메일은 필수입니다." },
        { status: 400 }
      );
    }

    // Notion API 호출에 타임아웃 설정 (5초)
    const notionPromise = notion.pages.create({
      parent: {
        database_id: databaseId,
      },
      properties: {
        // 이름 필드 (Title 타입) - 실제 속성명으로 변경 필요
        이름: {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        // 이메일 필드 (Email 타입) - 실제 속성명으로 변경 필요
        이메일: {
          email: email,
        },
        // 플랜 필드 (Select 타입) - 실제 속성명으로 변경 필요
        플랜: {
          select: {
            name: plan || "Free",
          },
        },
        // 문의내용 필드 (Rich Text 타입) - 실제 속성명으로 변경 필요
        문의내용: {
          rich_text: [
            {
              text: {
                content: message || "문의내용 없음",
              },
            },
          ],
        },
        // 등록 날짜 (Date 타입) - 실제 속성명으로 변경 필요
        등록일: {
          date: {
            start: new Date().toISOString(),
          },
        },
      },
    });

    // 타임아웃과 함께 Notion API 호출
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Notion API timeout')), 5000);
    });

    const response = await Promise.race([notionPromise, timeoutPromise]) as any;

    return NextResponse.json(
      {
        success: true,
        message: "웨이팅 리스트에 성공적으로 등록되었습니다!",
        id: response.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Notion API 에러:", error);

    return NextResponse.json(
      {
        error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
      },
      { status: 500 }
    );
  }
}

// GET 요청 처리 (옵션)
export async function GET() {
  try {
    const response = await notion.databases.query({
      database_id: databaseId,
      sorts: [
        {
          property: "등록일",
          direction: "descending",
        },
      ],
      page_size: 10, // 최근 10개 항목만 가져오기
    });

    return NextResponse.json({
      success: true,
      data: response.results,
    });
  } catch (error) {
    console.error("Notion API 조회 에러:", error);

    return NextResponse.json(
      { error: "데이터 조회 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
