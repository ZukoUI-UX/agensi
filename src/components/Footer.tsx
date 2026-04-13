import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-[var(--color-background)]">
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--color-background)]/20">
        <div className="p-8 lg:p-16 flex flex-col justify-between min-h-[40vh]">
          <div>
            <h4 className="font-mono text-sm uppercase tracking-widest text-[var(--color-accent)] mb-8">Contact</h4>
            <a href="mailto:hello@agensi.fake" className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter hover:text-[var(--color-accent)] transition-colors group flex items-center gap-4 break-all">
              HELLO@AGENSI.FAKE
              <ArrowUpRight className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform shrink-0" />
            </a>
          </div>
          <div className="mt-24">
            <p className="font-mono text-xs opacity-50">
              © {new Date().getFullYear()} AGENSI. NO RIGHTS RESERVED.
            </p>
          </div>
        </div>
        
        <div className="p-8 lg:p-16 flex flex-col justify-between">
          <div>
            <h4 className="font-mono text-sm uppercase tracking-widest text-[var(--color-accent)] mb-8">Socials</h4>
            <ul className="space-y-4 w-full max-w-md">
              {['Twitter', 'Instagram', 'LinkedIn', 'Dribbble'].map((social) => (
                <li key={social}>
                  <a href="#" className="text-2xl md:text-3xl font-bold tracking-tighter uppercase flex items-center justify-between group border-b border-[var(--color-background)]/20 pb-4 hover:border-[var(--color-background)] transition-colors">
                    {social}
                    <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-accent)]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      {/* Massive brutalist text */}
      <div className="w-full overflow-hidden border-t border-[var(--color-background)]/20 py-8 flex justify-center items-center">
        <h1 className="text-[15vw] leading-none font-bold tracking-tighter text-[var(--color-background)] opacity-10 select-none">
          AGENSI
        </h1>
      </div>
    </footer>
  );
}
