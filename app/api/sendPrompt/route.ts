import { NextResponse } from "next/server";

export async function POST(request: Request) {
   const { aiName, message } = (await request.json()) as {
    aiName: string;
    message: string;
  };

  // For now, just simulate a success response
  return NextResponse.json({
    success: true,
    message: `Message sent successfully to ${aiName}!`,
    received: { aiName, message },
  });
}
