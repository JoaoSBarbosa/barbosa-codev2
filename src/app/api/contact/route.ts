import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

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
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cleanText(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  // Honeypot anti-spam: bots que preenchem o campo oculto recebem 200 silencioso
  if (cleanText(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 160);
  const subject = cleanText(body.subject, 140) || "Contato pelo portfólio";
  const message = cleanText(body.message, 3000);

  if (name.length < 2) {
    return NextResponse.json({ error: "Informe seu nome (mínimo 2 caracteres)." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Informe um e-mail válido para retorno." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: "Escreva uma mensagem com pelo menos 10 caracteres." }, { status: 400 });
  }

  const rawIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const salt = process.env.TELEGRAM_CHAT_ID || process.env.CONTACT_EMAIL_TO || "contact";
  const ipHash = crypto.createHash("sha256").update(`${rawIp}|${salt}`).digest("hex").slice(0, 12);

  if (isRateLimited(ipHash)) {
    return NextResponse.json(
      { error: "Muitas mensagens enviadas em pouco tempo. Aguarde alguns minutos." },
      { status: 429 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.CONTACT_EMAIL_TO;
  const emailFrom = process.env.RESEND_FROM || "Portfólio <onboarding@resend.dev>";
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChatId = process.env.TELEGRAM_CHAT_ID;

  if ((!resendApiKey || !emailTo) && (!tgToken || !tgChatId)) {
    return NextResponse.json(
      { error: "Serviço de contato temporariamente indisponível." },
      { status: 503 }
    );
  }

  const dateBr = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "America/Sao_Paulo",
  }).format(new Date());

  let emailSent = false;
  let telegramSent = false;

  // 1. Envia e-mail real para sua caixa de entrada (via Resend, sem expor seu e-mail no site)
  if (resendApiKey && emailTo) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: emailFrom,
          to: [emailTo],
          reply_to: email,
          subject: `[Portfólio] ${subject}`,
          html: `
            <div style="font-family: Arial, Helvetica, sans-serif; background:#f4f2fa; padding:24px;">
              <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:10px; overflow:hidden; border:1px solid #e5ddf4;">
                <div style="background:#7c3aed; color:#ffffff; padding:20px 24px;">
                  <h2 style="margin:0; font-size:18px;">Nova mensagem pelo Portfólio</h2>
                  <p style="margin:4px 0 0; font-size:12px; opacity:0.9;">${escapeHtml(dateBr)} · São Paulo</p>
                </div>
                <div style="padding:24px; color:#181226; font-size:14px; line-height:1.6;">
                  <p style="margin:0 0 8px;"><strong>Nome:</strong> ${escapeHtml(name)}</p>
                  <p style="margin:0 0 8px;"><strong>E-mail para resposta:</strong> ${escapeHtml(email)}</p>
                  <p style="margin:0 0 16px;"><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
                  <hr style="border:none; border-top:1px solid #ece6f6; margin:16px 0;" />
                  <p style="margin:0; white-space:pre-wrap;">${escapeHtml(message)}</p>
                </div>
              </div>
            </div>
          `,
        }),
        signal: AbortSignal.timeout(7000),
      });
      emailSent = r.ok;
    } catch {
      emailSent = false;
    }
  }

  // 2. Notifica também no seu Telegram (já ativo na Vercel!)
  if (tgToken && tgChatId) {
    const tgText = [
      "✉️ <b>Nova mensagem pelo Portfólio</b>",
      "",
      `👤 <b>Nome:</b> ${escapeHtml(name)}`,
      `📧 <b>E-mail:</b> <code>${escapeHtml(email)}</code>`,
      `🏷 <b>Assunto:</b> ${escapeHtml(subject)}`,
      `🕒 <b>Horário (SP):</b> ${escapeHtml(dateBr)}`,
      emailSent ? "📬 <i>Cópia enviada para seu e-mail</i>" : "⚠️ <i>Enviada via Telegram (Resend não configurado/indisponível)</i>",
      "",
      escapeHtml(message),
    ].join("\n");

    try {
      const tg = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: tgText,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(6000),
      });
      telegramSent = tg.ok;
    } catch {
      telegramSent = false;
    }
  }

  if (!emailSent && !telegramSent) {
    return NextResponse.json(
      { error: "Não foi possível enviar sua mensagem agora. Tente novamente ou use o LinkedIn." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, emailSent, telegramSent });
}
