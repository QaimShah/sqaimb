import { FadeIn } from '@/components/fade-in';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-x-8">
          <div className="lg:col-span-1">
            <FadeIn>
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Not a freelancer. <br/>A systems architect.
                </h2>
                <div className="mt-4 text-sm font-bold uppercase tracking-widest text-primary">01/ ME</div>
            </FadeIn>
          </div>
          <div className="mt-12 lg:mt-0 lg:col-span-2 space-y-8 text-lg text-muted-foreground">
            <FadeIn delay={200}>
              <p>
                My work is not about being a generic freelancer; it’s about architecting intelligent solutions that bring clarity, efficiency, and scale. Based in Pakistan, I am a technology-focused problem solver specializing in AI-powered automation and modern web systems.
              </p>
            </FadeIn>
             <FadeIn delay={400}>
              <div className="pl-4 border-l-2 border-primary">
                <p>
                  I partner with a select group of clients to build robust, long-term solutions. My focus is on quality and impact, not volume.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FadeIn delay={200}>
                <div className="rounded-lg border border-border bg-card/50 p-6">
                    <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                        Automation Over Repetition
                    </h3>
                    <p className="mt-2 text-base leading-7 text-muted-foreground">
                        I build systems that solve problems permanently, turning repetitive tasks into precise, automated workflows.
                    </p>
                </div>
            </FadeIn>
            <FadeIn delay={400}>
                <div className="rounded-lg border border-border bg-card/50 p-6">
                    <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                        AI as a Tool
                    </h3>
                    <p className="mt-2 text-base leading-7 text-muted-foreground">
                        I implement AI practically, focusing on intelligent agents and data processing that deliver measurable business value.
                    </p>
                </div>
            </FadeIn>
            <FadeIn delay={600}>
                <div className="rounded-lg border border-border bg-card/50 p-6">
                    <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                        Logic & Scalability
                    </h3>
                    <p className="mt-2 text-base leading-7 text-muted-foreground">
                        Clean logic is the foundation of any great system. I build solutions that are effective, scalable, and maintainable.
                    </p>
                </div>
            </FadeIn>
            <FadeIn delay={800}>
                <div className="rounded-lg border border-border bg-card/50 p-6">
                    <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                        Human-Centric Design
                    </h3>
                    <p className="mt-2 text-base leading-7 text-muted-foreground">
                        Technology should serve people. I build systems that are intuitive, powerful, and a pleasure to use.
                    </p>
                </div>
            </FadeIn>
        </div>

      </div>
    </section>
  );
}
