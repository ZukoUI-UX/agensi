import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function Hero() {
  return (
    <section className="min-h-[100dvh] w-full grid grid-cols-1 lg:grid-cols-2 relative border-b border-foreground">
      {/* Left side */}
      <div className="flex flex-col justify-center p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-foreground">
        <h1 className="text-6xl md:text-8xl xl:text-9xl font-bold tracking-tighter uppercase leading-[0.85] mb-8">
          Brutal<br/>
          <span className="text-[var(--color-accent)]">Digital</span><br/>
          Force.
        </h1>
        <p className="text-xl md:text-2xl font-mono max-w-[40ch] leading-snug mb-12">
          We destroy generic designs and build high-impact web infrastructure for boundary-pushing brands.
        </p>
        <button className="self-start group flex items-center gap-4 text-2xl font-bold uppercase tracking-wider border-2 border-foreground px-8 py-4 hover:bg-foreground hover:text-[var(--color-background)] transition-colors">
          Start Project
          <ArrowRight weight="bold" className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
      
      {/* Right side - Abstract Graphic/Shape */}
      <div className="bg-foreground flex items-center justify-center p-8 lg:p-16 relative overflow-hidden">
        {/* Simple brutalist shape */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-accent)_0%,_transparent_50%)] opacity-20" />
        <div className="w-[80%] aspect-square border-4 border-background flex items-center justify-center mix-blend-difference">
          <span className="text-background text-6xl md:text-9xl font-mono tracking-tighter rotate-90">
            AGNCY
          </span>
        </div>
      </div>
    </section>
  );
}
