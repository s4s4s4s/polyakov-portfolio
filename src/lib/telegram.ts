import "server-only";

type TelegramApiResponse = {
  ok: boolean;
  description?: string;
  error_code?: number;
};

export type TelegramSendResult =
  | { ok: true }
  | { ok: false; reason: "missing-config" | "api-error" | "network-error"; message: string };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export type ContactMessage = {
  name: string;
  contact: string;
  message: string;
  ip?: string;
  userAgent?: string;
};

export function formatContactMessage(payload: ContactMessage): string {
  const parts = [
    "<b>Новая заявка с сайта</b>",
    "",
    `<b>Имя:</b> ${escapeHtml(payload.name)}`,
    `<b>Контакт:</b> ${escapeHtml(payload.contact)}`,
    "",
    "<b>Сообщение:</b>",
    escapeHtml(payload.message),
  ];

  if (payload.ip || payload.userAgent) {
    parts.push("");
    parts.push("<i>");
    if (payload.ip) parts.push(`IP: ${escapeHtml(payload.ip)}`);
    if (payload.userAgent) parts.push(`UA: ${escapeHtml(payload.userAgent)}`);
    parts.push("</i>");
  }

  return parts.join("\n");
}

export async function sendTelegramMessage(
  text: string,
): Promise<TelegramSendResult> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chatId = process.env["TELEGRAM_CHAT_ID"];

  if (!token || !chatId) {
    return {
      ok: false,
      reason: "missing-config",
      message: "TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы",
    };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        cache: "no-store",
      },
    );

    const json = (await response.json()) as TelegramApiResponse;

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        reason: "api-error",
        message: json.description ?? `Telegram API: HTTP ${response.status}`,
      };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      reason: "network-error",
      message:
        error instanceof Error ? error.message : "Неизвестная сетевая ошибка",
    };
  }
}
