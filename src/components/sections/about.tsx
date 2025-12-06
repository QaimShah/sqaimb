import { FadeIn } from '@/components/fade-in';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              From Complex Problems to Elegant Systems
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Based in Pakistan, I am a technology-focused problem solver specializing in AI-powered automation and modern web systems. My work is not about being a generic freelancer; it’s about architecting intelligent solutions that bring clarity, efficiency, and scale.
            </p>
          </FadeIn>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
          <FadeIn className="sm:flex lg:block">
            <div className="sm:flex-shrink-0">
              <div className="flow-root">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                    <span className="font-headline text-2xl font-bold text-primary">01</span>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:ml-6 sm:mt-0 lg:ml-0 lg:mt-8">
              <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                Automation Over Repetition
              </h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                I believe the best way to solve a problem is to build a system that solves it forever. I turn repetitive tasks into automated workflows that operate with precision and reliability.
              </p>
            </div>
          </FadeIn>
          
          <FadeIn className="sm:flex lg:block" delay={200}>
            <div className="sm:flex-shrink-0">
              <div className="flow-root">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                    <span className="font-headline text-2xl font-bold text-primary">02</span>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:ml-6 sm:mt-0 lg:ml-0 lg:mt-8">
              <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                AI as a Tool, Not a Gimmick
              </h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                Artificial intelligence is a powerful amplifier for human capability. I implement AI practically, focusing on intelligent agents and data processing that deliver measurable business value.
              </p>
            </div>
          </FadeIn>

          <FadeIn className="sm:flex lg:block" delay={400}>
            <div className="sm:flex-shrink-0">
              <div className="flow-root">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                    <span className="font-headline text-2xl font-bold text-primary">03</span>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:ml-6 sm:mt-0 lg:ml-0 lg:mt-8">
              <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                Logic, Scalability, and Maintainability
              </h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                Clean logic is the foundation of any great system. I build solutions that are not only effective today but are also scalable and easy to maintain for the long term.
              </p>
            </div>
          </FadeIn>

          <FadeIn className="sm:flex lg:block" delay={600}>
            <div className="sm:flex-shrink-0">
              <div className="flow-root">
                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                    <span className="font-headline text-2xl font-bold text-primary">04</span>
                </div>
              </div>
            </div>
            <div className="mt-6 sm:ml-6 sm:mt-0 lg:ml-0 lg:mt-8">
              <h3 className="font-headline text-xl font-semibold leading-8 text-foreground">
                A Human-Centric Approach
              </h3>
              <p className="mt-2 text-base leading-7 text-muted-foreground">
                Technology should serve people. I collaborate closely with stakeholders to understand their needs and build systems that are intuitive, powerful, and a pleasure to use.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
