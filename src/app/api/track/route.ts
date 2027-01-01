import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|mediapartners|facebookexternalhit|whatsapp|telegrambot|twitterbot|linkedinbot|discordbot|slackbot|applebot|duckduckbot|yandex|baidu|lighthouse|pagespeed|gtmetrix|headlesschrome|phantomjs|vercel-screenshot|curl|wget|python-requests|axios|go-http-client|uptime|pingdom|datadog/i;

// Rate-limit simples em memória (best-effort por instância serverless)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    if (rateBuckets.size > 500) {
      for (const [k, v] of rateBuckets.entries()) {
        if (now > v.resetAt) rateBuckets.delete(k);
      }
    }
    return false;
  }
  if (bucket.count >= RATE_LIMIT_MAX) return true;
  bucket.count += 1;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function decodeHeader(value: string | null): string {
  if (!value) return "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseUserAgent(ua: string) {
  let device = "Desktop";
  if (/ipad|tablet/i.test(ua)) device = "Tablet";
  else if (/mobile|iphone|android/i.test(ua)) device = "Mobile";

  let os = "Desconhecido";
  if (/windows/i.test(ua)) os = "Windows";
  else if (/iphone|ipad|ios/i.test(ua)) os = "iOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
  else if (/linux/i.test(ua)) os = "Linux";

  let browser = "Outro";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\/|opera/i.test(ua)) browser = "Opera";
  else if (/chrome|crios/i.test(ua)) browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua)) browser = "Safari";

  return { device, os, browser };
}

function safeClean(value: unknown, maxLen = 180): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Sem variáveis configuradas (ex.: dev local), não quebra a navegação
  if (!token || !chatId) {
    return NextResponse.json({ ok: true, skipped: "not_configured" });
  }

  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT_UA_PATTERN.test(ua)) {
    return NextResponse.json({ ok: true, skipped: "bot" });
  }

  // Hash do IP apenas para rate-limit (não envia/armazena IP cru por privacidade/LGPD)
  const rawIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const ipHash = crypto
    .createHash("sha256")
    .update(`${rawIp}|${process.env.TELEGRAM_CHAT_ID}`)
    .digest("hex")
    .slice(0, 12);

  if (isRateLimited(ipHash)) {
    return NextResponse.json({ ok: true, skipped: "rate_limited" });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }

  const visitPath = safeClean(body.path || "/", 120);
  const referrer = safeClean(body.referrer || req.headers.get("referer") || "", 200);
  const search = safeClean(body.search || "", 300);
  const screen = safeClean(body.screen || "", 40);
  const language = safeClean(body.language || req.headers.get("accept-language")?.split(",")[0] || "", 20);

  // Extrai parâmetros ?ref= e utm_* (ótimo para saber qual vaga/currículo gerou a visita)
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const refTag = safeClean(params.get("ref") || params.get("origem") || "", 80);
  const utmSource = safeClean(params.get("utm_source") || "", 60);
  const utmCampaign = safeClean(params.get("utm_campaign") || "", 60);

  // Geolocalização fornecida gratuitamente pela Vercel
  const city = decodeHeader(req.headers.get("x-vercel-ip-city"));
  const region = decodeHeader(req.headers.get("x-vercel-ip-country-region"));
  const country = decodeHeader(req.headers.get("x-vercel-ip-country"));
  const location = [city, region, country].filter(Boolean).join(", ") || "Não identificada (local/proxy)";

  const { device, os, browser } = parseUserAgent(ua);
  const dateBr = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "America/Sao_Paulo",
  }).format(new Date());

  const lines = [
    "👀 <b>Nova visita no Portfólio</b>",
    "",
    `📄 <b>Página:</b> <code>${escapeHtml(visitPath)}</code>`,
    `📍 <b>Local:</b> ${escapeHtml(location)}`,
    `💻 <b>Dispositivo:</b> ${escapeHtml(device)} · ${escapeHtml(os)} · ${escapeHtml(browser)}`,
  ];

  if (refTag) lines.push(`🎯 <b>Tag (?ref):</b> <code>${escapeHtml(refTag)}</code>`);
  if (utmSource || utmCampaign) {
    lines.push(
      `📣 <b>Campanha:</b> ${escapeHtml([utmSource, utmCampaign].filter(Boolean).join(" / "))}`
    );
  }
  lines.push(`🔗 <b>Origem:</b> ${escapeHtml(referrer || "Acesso direto / PDF / app")}`);
  if (screen || language) {
    lines.push(
      `🖥 <b>Tela / Idioma:</b> ${escapeHtml([screen, language].filter(Boolean).join(" · "))}`
    );
  }
  lines.push(`🕒 <b>Horário (SP):</b> ${escapeHtml(dateBr)}`);
  lines.push(`🆔 <b>Visitante (hash):</b> <code>${ipHash}</code>`);

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!tgRes.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
