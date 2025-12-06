import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/fade-in';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-5rem)] w-full items-center justify-center"
    >
      <div className="animated-gradient-background absolute inset-0 -z-10" />
      <div className="container mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
            <h1 className="font-headline mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                I build systems
                <br />
                that <span className="text-gradient-accent">think.</span>
            </h1>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            I help you materialise solutions, from ideation to launch, in weeks not months.
          </p>
        </FadeIn>
        <FadeIn delay={400}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <a href="https://api.whatsapp.com/send?phone=923016172555&text=Hi%20sqaimb%2C%20I%20want%20to%20discuss%20something%20with%20you." target="_blank" rel="noopener noreferrer">Get in touch</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
            >
              <a href="#philosophy">Learn more about my ethos</a>
            </Button>
          </div>
        </FadeIn>
      </div>
      <FadeIn delay={600}>
        <a href="#about" className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce p-2 text-muted-foreground hover:text-foreground">
            <ArrowDown className="h-6 w-6" />
        </a>
      </FadeIn>
    </section>
  );
}
