import { NextRequest, NextResponse } from "next/server";

const PASSWORD = process.env.APP_PASSWORD || "options2026";
const COOKIE_NAME = "options-academy-auth";

async function hash(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function middleware(request: NextRequest) {
  const cookie = request.cookies.get(COOKIE_NAME)?.value;
  const expectedHash = await hash(PASSWORD);

  if (cookie === expectedHash) {
    return NextResponse.next();
  }

  return new NextResponse(passwordPromptHTML(request.nextUrl.pathname, request.nextUrl.searchParams.has("auth")), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export const config = {
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon|.*\\..*).*)"],
};

function passwordPromptHTML(returnTo: string, hasError: boolean) {
  const safeReturnTo = escapeHtml(returnTo);
  const error = hasError
    ? `<p id="auth-error" class="error" role="alert">Incorrect password. Please try again.</p>`
    : `<p id="auth-error" class="error empty" aria-live="polite"></p>`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Options Trading Academy</title>
    <style>
      :root {
        color-scheme: dark;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      * {
        box-sizing: border-box;
      }

      body {
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
        padding: 24px;
        background:
          radial-gradient(circle at top left, rgba(59, 130, 246, 0.1), transparent 28rem),
          linear-gradient(180deg, #0f0f0f 0%, #0a0a0a 42%);
        color: #e0e0e0;
      }

      main {
        width: min(100%, 420px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        background: linear-gradient(180deg, rgba(30, 30, 30, 0.96), rgba(16, 16, 16, 0.98));
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.45);
        padding: 28px;
      }

      h1 {
        margin: 0 0 8px;
        color: #ffffff;
        font-size: clamp(1.55rem, 5vw, 2rem);
        line-height: 1.1;
        letter-spacing: 0;
      }

      p {
        margin: 0;
        color: #a3a3a3;
        line-height: 1.5;
      }

      form {
        display: grid;
        gap: 14px;
        margin-top: 24px;
      }

      label {
        display: grid;
        gap: 8px;
        color: #d4d4d4;
        font-size: 0.9rem;
        font-weight: 600;
      }

      input {
        min-height: 48px;
        width: 100%;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        background: #0a0a0a;
        color: #f5f5f5;
        font: inherit;
        padding: 0 14px;
        outline: none;
      }

      input:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18);
      }

      button {
        min-height: 48px;
        border: 0;
        border-radius: 8px;
        background: #3b82f6;
        color: #ffffff;
        cursor: pointer;
        font: inherit;
        font-weight: 700;
        transition: background 160ms ease, transform 160ms ease;
      }

      button:hover {
        background: #2563eb;
      }

      button:active {
        transform: scale(0.98);
      }

      .error {
        min-height: 22px;
        color: #fca5a5;
        font-size: 0.9rem;
      }

      .empty {
        color: transparent;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Options Trading Academy</h1>
      <p>Enter the shared password to continue.</p>
      <form method="post" action="/api/auth" aria-describedby="auth-error">
        <input type="hidden" name="returnTo" value="${safeReturnTo}" />
        <label>
          Password
          <input name="password" type="password" autocomplete="current-password" required autofocus />
        </label>
        ${error}
        <button type="submit">Unlock Academy</button>
      </form>
    </main>
  </body>
</html>`;
}
