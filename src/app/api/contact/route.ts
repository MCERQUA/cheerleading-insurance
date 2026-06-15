import { NextResponse } from "next/server";

const WEBHOOK_URL =
  "https://josh.jam-bot.com/social-api/api/leads/webhook/netlify?tenant=josh&site=cheerleading-insurance";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Log the form payload for processing
    console.log("[Contact Form Submission]", JSON.stringify(body, null, 2));

    // Forward to webhook for CRM ingestion (fire and forget — don't block response)
    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch((err) => {
      console.error("[Webhook forward error]", err);
    });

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
