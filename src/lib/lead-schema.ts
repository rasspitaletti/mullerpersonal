import { z } from "zod";
import { leadOptions } from "@/config/site";

const digits = (v: string) => v.replace(/\D/g, "");

export const leadSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(90, "Nome muito longo.")
    .refine((v) => v.split(/\s+/).length >= 2, "Informe nome e sobrenome."),
  phone: z.string().refine((v) => { const d = digits(v); return d.length === 10 || d.length === 11; }, "WhatsApp inválido. Use DDD + número."),
  email: z.string().trim().email("E-mail inválido."),
  age: z.string().refine((v) => { const n = Number(v); return Number.isInteger(n) && n >= 14 && n <= 99; }, "Idade entre 14 e 99."),
  city: z.string().trim().min(2, "Informe sua cidade.").max(80),
  goal: z.enum(leadOptions.goals, { message: "Escolha um objetivo." }),
  level: z.enum(leadOptions.levels, { message: "Escolha seu nível." }),
  mode: z.enum(leadOptions.modes, { message: "Escolha a modalidade." }),
  message: z.string().trim().max(1200, "Mensagem muito longa.").optional().or(z.literal("")),
  consent: z.literal(true, { message: "É preciso aceitar para continuar." }),
  // anti-spam
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().optional(),
});

export type Lead = z.infer<typeof leadSchema>;

export function formatPhone(v: string) {
  const d = digits(v).slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function leadToText(l: Lead) {
  return [
    "Olá, Arthur! Vim pelo site e quero começar meu acompanhamento.",
    "",
    `*Nome:* ${l.name}`,
    `*WhatsApp:* ${l.phone}`,
    `*E-mail:* ${l.email}`,
    `*Idade:* ${l.age}`,
    `*Cidade:* ${l.city}`,
    `*Objetivo:* ${l.goal}`,
    `*Nível:* ${l.level}`,
    `*Modalidade:* ${l.mode}`,
    l.message ? `*Mensagem:* ${l.message}` : "",
  ].filter(Boolean).join("\n");
}
