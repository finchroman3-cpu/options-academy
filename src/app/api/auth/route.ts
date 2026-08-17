import { NextRequest, NextResponse } from "next/server";

const PASSWORD = process.env.APP_PASSWORD || "options2026";
const COOKIE_NAME = "options-academy-auth";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

async function hash(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const password = formData.get("password");

  if (typeof password === "string" && password === PASSWORD) {
    const response = NextResponse.redirect(new URL("/", request.url), { status: 303 });
    response.cookies.set(COOKIE_NAME, await hash(PASSWORD), {
      httpOnly: true,
      maxAge: THIRTY_DAYS,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  }

  return NextResponse.redirect(new URL("/?auth=error", request.url), { status: 303 });
}
