/** Abertura curta com o monograma desenhado (só na 1ª visita da sessão). */
export default function Intro() {
  return (
    <div className="intro-overlay fixed inset-0 z-[100] place-items-center bg-bg" aria-hidden>
      <svg viewBox="0 0 57 48" className="w-[86px]">
        <path className="intro-path" pathLength={1} strokeDasharray="1" d="M3 44 L15.5 4 L28 44 L28 4 L41 30 L54 4 L54 44" fill="none" stroke="#121212" strokeWidth="5" strokeLinejoin="miter" strokeMiterlimit="4" />
        <path className="intro-bar" d="M6.5 31 H24.5" stroke="#7FA61E" strokeWidth="5" style={{ transformOrigin: "6.5px 31px", transformBox: "view-box" }} />
      </svg>
    </div>
  );
}
