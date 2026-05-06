import { NextResponse } from "next/server";

import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  HONEYPOT_FIELD,
  contactSchema,
} from "@/lib/validation/contact";
import { formatContactMessage, sendTelegramMessage } from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Слишком много запросов. Подождите минуту или напишите в Telegram напрямую.",
      },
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
      { ok: false, message: "Некорректный JSON" },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { ok: false, message: "Ожидался объект" },
      { status: 400 },
    );
  }

  const honeypotValue = (payload as Record<string, unknown>)[HONEYPOT_FIELD];
  if (typeof honeypotValue === "string" && honeypotValue.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Проверьте поля формы",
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
        ? "Сервер ещё не настроен. Напишите в Telegram напрямую — ответ быстрее."
        : "Не удалось доставить сообщение. Напишите в Telegram напрямую.";

    return NextResponse.json(
      { ok: false, message: userMessage, debug: result.message },
      { status },
    );
  }

  return NextResponse.json(
    { ok: true, message: "Спасибо. Я отвечу в течение дня в Telegram." },
    { status: 200 },
  );
}
