import { GlobeHemisphereWest, PenNib, Megaphone, HardDrives } from "@phosphor-icons/react/dist/ssr";

const services = [
  {
    id: "01",
    title: "Web Engineering",
    desc: "Performant, scalable, and visually aggressive web applications built on modern stacks.",
    icon: <GlobeHemisphereWest weight="duotone" className="w-12 h-12 mb-8" />
  },
  {
    id: "02",
    title: "Brand Identity",
    desc: "Unapologetic visual identities that disrupt markets and demand attention.",
    icon: <PenNib weight="duotone" className="w-12 h-12 mb-8" />
  },
  {
    id: "03",
    title: "Digital Marketing",
    desc: "Data-driven warfare. We don't just reach audiences; we conquer them.",
    icon: <Megaphone weight="duotone" className="w-12 h-12 mb-8" />
  },
  {
    id: "04",
    title: "Infrastructure",
    desc: "Bulletproof backend architecture designed to handle massive scale without breaking a sweat.",
    icon: <HardDrives weight="duotone" className="w-12 h-12 mb-8" />
  }
];

export default function ServicesGrid() {
  return (
    <section className="w-full border-b border-foreground">
      <div className="p-8 lg:p-16 border-b border-foreground bg-[var(--color-accent)] text-foreground">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Our Arsenal</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-foreground">
        {services.map((service) => (
          <div key={service.id} className="p-8 lg:p-12 group hover:bg-foreground hover:text-[var(--color-background)] transition-colors flex flex-col justify-between min-h-[400px]">
             
            <div>
              <span className="font-mono text-xl opacity-50 block mb-12 group-hover:text-[var(--color-accent)] transition-colors">
                [{service.id}]
              </span>
              <div className="group-hover:text-[var(--color-accent)] transition-colors">
                {service.icon}
              </div>
              <h3 className="text-3xl font-bold uppercase tracking-tight mb-4">{service.title}</h3>
            </div>
            
            <p className="font-mono text-sm leading-relaxed text-foreground/80 group-hover:text-[var(--color-background)]/80">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
