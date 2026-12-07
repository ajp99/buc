/** Bright mesh gradient + floating shapes + bottom wave for the homepage hero. Purely decorative. */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#fbfaff]">
      {/* Mesh: soft color glows drifting slowly */}
      <div className="hero-glow -top-32 -left-24 size-[34rem] bg-primary/30" />
      <div className="hero-glow -top-24 right-[-8rem] size-[30rem] bg-sun/55 [animation-delay:-6s]" />
      <div className="hero-glow bottom-[-10rem] left-[20%] size-[28rem] bg-teal/30 [animation-delay:-12s]" />
      <div className="hero-glow right-[10%] bottom-[-6rem] size-[24rem] bg-coral/35 [animation-delay:-3s]" />

      {/* Floating shapes */}
      <svg className="hero-shape top-[14%] left-[6%] size-7 text-sun" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.7l7.1-.6Z" /></svg>
      <svg className="hero-shape top-[22%] right-[46%] hidden size-5 text-coral [animation-delay:-2s] md:block" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" /></svg>
      <svg className="hero-shape top-[10%] right-[8%] size-9 text-teal [animation-delay:-4s]" viewBox="0 0 40 20"><path d="M2 14c5-10 9-10 12 0s7 10 12 0 9-10 12 0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" /></svg>
      <svg className="hero-shape bottom-[24%] left-[44%] hidden size-6 text-primary [animation-delay:-1s] md:block" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3l9.5 16.5h-19Z" /></svg>
      <svg className="hero-shape bottom-[30%] left-[4%] hidden size-6 text-sky [animation-delay:-5s] sm:block" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" /></svg>
      <svg className="hero-shape top-[48%] right-[3%] size-5 text-leaf [animation-delay:-3s]" viewBox="0 0 24 24"><path fill="currentColor" d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8Z" /></svg>

      {/* Wave into the next (white) section */}
      <svg className="absolute bottom-0 left-0 h-16 w-full text-background sm:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 64c120 24 240 40 360 36s240-28 360-36 240 0 360 16 240 32 360 20v20H0Z" />
      </svg>
    </div>
  );
}
