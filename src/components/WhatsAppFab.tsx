import { whatsappHref } from "@/lib/whatsapp";
import { WhatsappIcon } from "./SocialIcons";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com Arthur no WhatsApp"
      className="group fixed bottom-[max(20px,env(safe-area-inset-bottom))] right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_16px_36px_-14px_rgb(18_18_18/0.6)] transition-[transform,background-color] duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.06] hover:bg-[#1f7a4d] active:scale-95 sm:right-7"
    >
      <span className="absolute inset-0 rounded-full ring-1 ring-ink/30 [animation:fabring_3.6s_ease-out_2s_3]" aria-hidden />
      <WhatsappIcon className="h-6 w-6 transition-transform duration-500 group-hover:-rotate-[8deg]" />
    </a>
  );
}
