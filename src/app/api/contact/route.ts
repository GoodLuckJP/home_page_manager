import { NextRequest, NextResponse } from "next/server";

const FORM_FIELDS = {
  type: process.env.FORM_TYPE || "",
  name: process.env.FORM_NAME || "",
  phone: process.env.FORM_PHONE || "",
  email: process.env.FORM_EMAIL || "",
  company: process.env.FORM_COMPANY || "",
  message: process.env.FORM_MESSAGE || "",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const params = new URLSearchParams();
    params.append(FORM_FIELDS.type, body.type);
    params.append(FORM_FIELDS.name, body.name);
    params.append(FORM_FIELDS.phone, body.phone);
    params.append(FORM_FIELDS.email, body.email);
    params.append(FORM_FIELDS.company, body.company);
    params.append(FORM_FIELDS.message, body.message);

    const response = await fetch(process.env.GOOGLE_FORMS_URL || "", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (response.ok) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false });
    }
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "メール送信に失敗しました" },
      { status: 500 }
    );
  }
}
