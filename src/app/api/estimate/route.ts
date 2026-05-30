import { NextResponse } from "next/server";
import { postToWebhook } from "@/lib/ghl";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, phone, email } = body;

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.GHL_ESTIMATE_WEBHOOK_URL || process.env.GHL_WEBHOOK_URL;

    if (webhookUrl) {
      await postToWebhook(webhookUrl, body);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process request." },
      { status: 500 }
    );
  }
}
