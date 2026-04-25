import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_EMAILS = ["rithvik.bijja@gmail.com"];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { parentName, playerName, age, skillLevel, phone, email } = body;

    if (!parentName || !playerName || !age || !skillLevel || !phone || !email) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const levelLabel =
      skillLevel === "beginner"
        ? "Beginner (Ages 6–10)"
        : "Intermediate (Ages 11–14)";

    await resend.emails.send({
      from: "NextGen Hoops <onboarding@resend.dev>",
      to: TO_EMAILS,
      subject: `🏀 New Sign Up: ${playerName} (${levelLabel})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #f5f5f5; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #f97316, #ea580c); padding: 24px 32px;">
            <h1 style="margin: 0; font-size: 22px; color: #fff;">🏀 New NextGen Hoops Sign-Up</h1>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold; width: 160px;">PARENT / GUARDIAN</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${parentName}</td>
              </tr>
              <tr style="border-top: 1px solid #1a1a1a;">
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold;">PLAYER NAME</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${playerName}</td>
              </tr>
              <tr style="border-top: 1px solid #1a1a1a;">
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold;">AGE</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${age}</td>
              </tr>
              <tr style="border-top: 1px solid #1a1a1a;">
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold;">SKILL LEVEL</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${levelLabel}</td>
              </tr>
              <tr style="border-top: 1px solid #1a1a1a;">
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold;">PHONE</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${phone}</td>
              </tr>
              <tr style="border-top: 1px solid #1a1a1a;">
                <td style="padding: 10px 0; color: #f97316; font-size: 13px; font-weight: bold;">EMAIL</td>
                <td style="padding: 10px 0; color: #f5f5f5; font-size: 15px;">${email}</td>
              </tr>
            </table>
            <div style="margin-top: 24px; padding: 16px; background: #111; border-radius: 8px; border-left: 3px solid #f97316; color: #aaa; font-size: 13px;">
              Submitted via NextGen Hoops website
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
