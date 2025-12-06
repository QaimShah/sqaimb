import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/fade-in';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-5rem)] w-full items-center justify-center"
    >
      <div className="animated-gradient-background absolute inset-0 -z-10" />
      <div className="container mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Systems Thinker,
            <br />
            <span className="text-gradient-accent">Automation-First</span> Builder
          </h1>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            I build AI agents, automation workflows, and scalable digital
            systems that reduce human effort and drive business growth.
          </p>
        </FadeIn>
        <FadeIn delay={400}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="#work">View My Work</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              <a href="#contact">Let’s Build Something Intelligent</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
