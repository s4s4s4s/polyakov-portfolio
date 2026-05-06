import { NextResponse } from "next/server";

import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  HONEYPOT_FIELD,
  makeContactSchema,
} from "@/lib/validation/contact";
import { formatContactMessage, sendTelegramMessage } from "@/lib/telegram";
import { isLocale, defaultLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

function pickLocale(request: Request): ReturnType<typeof getDictionary> {
  const headerLocale = request.headers.get("x-locale");
  return getDictionary(isLocale(headerLocale) ? headerLocale : defaultLocale);
}

export async function POST(request: Request) {
  const dictionary = pickLocale(request);
  const errors = dictionary.errors;

  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: errors.rateLimited },
      {
        status: 429,
        headers: {
          "x-ratelimit-limit": String(limit.limit),
          "x-ratelimit-remaining": "0",
          "x-ratelimit-reset": String(Math.ceil(limit.resetAt / 1000)),
        },
      },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: errors.badJson },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { ok: false, message: errors.expectObject },
      { status: 400 },
    );
  }

  const honeypotValue = (payload as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof honeypotValue === "string" && honeypotValue.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const schema = makeContactSchema(dictionary.contact.form.validation);
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: errors.fieldErrorsTitle,
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const { name, contact, message } = parsed.data;
  const userAgent = request.headers.get("user-agent") ?? undefined;

  const text = formatContactMessage({
    name,
    contact,
    message,
    ip,
    userAgent,
  });

  const result = await sendTelegramMessage(text);

  if (!result.ok) {
    const status = result.reason === "missing-config" ? 503 : 502;
    const userMessage =
      result.reason === "missing-config"
        ? errors.serverNotConfigured
        : errors.deliveryFailed;

    return NextResponse.json(
      { ok: false, message: userMessage, debug: result.message },
      { status },
    );
  }

  return NextResponse.json(
    { ok: true, message: errors.deliveredOk },
    { status: 200 },
  );
}
