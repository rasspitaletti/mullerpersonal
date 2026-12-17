"use client";

import { useRef, useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { leadOptions, site } from "@/config/site";
import { formatPhone, leadSchema, leadToText, type Lead } from "@/lib/lead-schema";
import { openWhatsapp } from "@/lib/whatsapp";
import Heading from "./Heading";
import { WhatsappIcon } from "./SocialIcons";
import { useToast } from "./Toast";

type Status = { kind: "idle" | "sending" | "success" | "error"; msg?: string };

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="field" data-invalid={!!error}>
        {children}
        <label htmlFor={id}>{label}</label>
      </div>
      {error && <p id={`${id}-err`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

function Choice({ name, legend, options, register, error }: { name: "goal" | "level" | "mode"; legend: string; options: readonly string[]; register: ReturnType<typeof useForm<Lead>>["register"]; error?: string }) {
  return (
    <fieldset>
      <legend className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" value={o} {...register(name)} className="peer sr-only" />
            <span className="inline-flex h-10 items-center rounded-full border border-ink/15 px-4 text-[13.5px] transition-[background-color,color,border-color,transform] duration-300 hover:border-ink/50 active:scale-95 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent-ink peer-focus-visible:ring-offset-2">
              {o}
            </span>
          </label>
        ))}
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
    </fieldset>
  );
}

export default function LeadForm() {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const toast = useToast();

  const { register, handleSubmit, setValue, formState: { errors }, reset, trigger, getValues } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    mode: "onTouched",
    defaultValues: { message: "", website: "" },
  });

  const focusFirst = (errs: FieldErrors<Lead>) => {
    const k = Object.keys(errs)[0];
    if (k) document.querySelector<HTMLElement>(`[name="${k}"]`)?.focus();
  };

  const onSubmit = async (data: Lead) => {
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Não foi possível enviar agora.");
      setStatus({ kind: "success" });
      reset();
    } catch (e) {
      setStatus({ kind: "error", msg: e instanceof Error ? e.message : "Erro ao enviar." });
    }
  };

  const sendWhatsapp = async () => {
    const ok = await trigger();
    if (!ok) { focusFirst(errors); toast("Preencha os campos destacados para enviar pelo WhatsApp."); return; }
    const copied = await openWhatsapp(leadToText(getValues()));
    if (copied) toast("Dados copiados. Cole na conversa do WhatsApp para enviar.");
  };

  const phone = register("phone");
  const ids = (k: keyof Lead) => ({ id: `f-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `f-${k}-err` : undefined });

  return (
    <section id="contato" className="relative py-24 lg:py-36" aria-labelledby="form-title">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow" data-fade="12">Contato</p>
          <Heading id="form-title" lines={["Vamos começar", "sua"]} accent="transformação?" className="mt-5 text-[clamp(34px,3.5vw,56px)]" />
          <p className="mt-6 max-w-[380px] text-[15.5px] leading-[1.65] text-muted" data-fade>
            Conte um pouco sobre você e seu objetivo. O Arthur responde pessoalmente com os próximos passos.
          </p>
          <div className="mt-10 space-y-3 text-[14px]" data-fade>
            <p className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{site.role} · {site.cref}</p>
            <p className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Aulas presenciais e consultoria online</p>
          </div>
        </div>

        <div className="frost relative rounded-[30px] p-6 sm:p-10 lg:p-12" data-fade="30">
          {status.kind === "success" ? (
            <div className="flex min-h-[520px] flex-col items-start justify-center" role="status">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-white animate-[pop_.7s_var(--ease-out-expo)]"><Check size={28} /></span>
              <h3 className="display mt-8 text-[clamp(30px,3vw,44px)]">Recebido. <span className="accent">Bora treinar.</span></h3>
              <p className="mt-4 max-w-[420px] text-[15.5px] leading-[1.65] text-muted">Seus dados foram enviados ao Arthur. Ele entra em contato pelo WhatsApp informado.</p>
              <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn btn-ghost mt-8">Enviar outro <span className="btn-dot"><ArrowRight size={16} /></span></button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit, focusFirst)} noValidate className="space-y-8">
              {/* honeypot */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label>Site<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
              </div>

              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="f-name" label="Nome completo" error={errors.name?.message}>
                    <input {...ids("name")} {...register("name")} placeholder=" " autoComplete="name" />
                  </Field>
                </div>
                <Field id="f-phone" label="WhatsApp (com DDD)" error={errors.phone?.message}>
                  <input
                    {...ids("phone")}
                    {...phone}
                    onChange={(e) => { e.target.value = formatPhone(e.target.value); phone.onChange(e); }}
                    placeholder=" "
                    inputMode="tel"
                    autoComplete="tel-national"
                  />
                </Field>
                <Field id="f-email" label="E-mail" error={errors.email?.message}>
                  <input {...ids("email")} {...register("email")} type="email" placeholder=" " autoComplete="email" />
                </Field>
                <Field id="f-age" label="Idade" error={errors.age?.message}>
                  <input {...ids("age")} {...register("age")} inputMode="numeric" maxLength={2} placeholder=" "
                    onInput={(e) => setValue("age", e.currentTarget.value.replace(/\D/g, ""))} />
                </Field>
                <Field id="f-city" label="Cidade" error={errors.city?.message}>
                  <input {...ids("city")} {...register("city")} placeholder=" " autoComplete="address-level2" />
                </Field>
              </div>

              <Choice name="goal" legend="Objetivo principal" options={leadOptions.goals} register={register} error={errors.goal?.message} />
              <Choice name="level" legend="Nível de experiência" options={leadOptions.levels} register={register} error={errors.level?.message} />
              <Choice name="mode" legend="Modalidade de acompanhamento" options={leadOptions.modes} register={register} error={errors.mode?.message} />

              <Field id="f-message" label="Mensagem adicional (opcional)" error={errors.message?.message}>
                <textarea {...ids("message")} {...register("message")} placeholder=" " rows={3} />
              </Field>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-snug text-ink-2">
                  <input type="checkbox" {...register("consent")} className="peer sr-only" />
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border border-ink/30 text-transparent transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent-ink">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>
                    Autorizo o uso dos meus dados para contato sobre o acompanhamento, conforme a{" "}
                    <a href="/privacidade" className="underline underline-offset-2">Política de Privacidade</a>.
                  </span>
                </label>
                {errors.consent && <p className="field-error" role="alert">{errors.consent.message}</p>}
              </div>

              {status.kind === "error" && (
                <p className="rounded-[14px] bg-[#fdecea] px-4 py-3 text-[13.5px] text-[#8a1c12]" role="alert">{status.msg}</p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" disabled={status.kind === "sending"} className="btn btn-dark justify-between disabled:opacity-70 sm:flex-1" data-magnetic>
                  {status.kind === "sending" ? "Enviando…" : "Enviar por e-mail"}
                  <span className="btn-dot">{status.kind === "sending" ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}</span>
                </button>
                <button type="button" onClick={sendWhatsapp} className="btn btn-ghost justify-between sm:flex-1">
                  Enviar pelo WhatsApp
                  <span className="btn-dot"><WhatsappIcon className="h-4 w-4" /></span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
