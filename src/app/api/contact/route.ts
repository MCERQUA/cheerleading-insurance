import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Log the form payload for processing
    console.log("[Contact Form Submission]", JSON.stringify(body, null, 2));

    return NextResponse.json(
      { success: true, message: "Thank you for your inquiry. We will get back to you within one business day." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to process your request. Please try again." },
      { status: 400 }
    );
  }
}
