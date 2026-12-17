import { NextResponse } from "next/server";
import { Resend } from "resend";
import { leadSchema } from "@/lib/lead-schema";

export const runtime = "nodejs";

// Limite simples por IP (por instância). Para tráfego alto, troque por Upstash/Vercel KV.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Confira os campos destacados." }, { status: 422 });
  const lead = parsed.data;

  // Honeypot preenchido ou envio rápido demais = robô. Responde 200 sem enviar nada.
  if (lead.website || (lead.startedAt && Date.now() - lead.startedAt < 3000)) {
    return NextResponse.json({ ok: true });
  }

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !LEAD_TO_EMAIL || !LEAD_FROM_EMAIL) {
    return NextResponse.json(
      { error: "O envio por e-mail ainda não está configurado. Use o botão do WhatsApp abaixo.", code: "NOT_CONFIGURED" },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Nome", lead.name], ["WhatsApp", lead.phone], ["E-mail", lead.email], ["Idade", lead.age],
    ["Cidade", lead.city], ["Objetivo", lead.goal], ["Nível", lead.level], ["Modalidade", lead.mode],
    ["Mensagem", lead.message || "—"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#121212">
    <h2 style="margin:0 0 16px">Novo interessado pelo site</h2>
    <table cellpadding="8" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#646464;border-bottom:1px solid #eee">${k}</td><td style="border-bottom:1px solid #eee"><strong>${esc(v).replace(/\n/g, "<br>")}</strong></td></tr>`)
      .join("")}</table></div>`;

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: LEAD_FROM_EMAIL,
      to: LEAD_TO_EMAIL,
      replyTo: lead.email,
      subject: `Novo aluno interessado: ${lead.name} — ${lead.goal}`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[lead] resend error", e);
    return NextResponse.json({ error: "Não foi possível enviar agora. Tente pelo WhatsApp." }, { status: 502 });
  }
}
