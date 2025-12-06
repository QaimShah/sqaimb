import { FadeIn } from '../fade-in';

const philosophies = [
  { 
    statement: 'Automation is leverage.', 
    sub: 'Solving a problem once, forever.',
    delay: 0 
  },
  { 
    statement: 'Systems beat shortcuts.', 
    sub: 'Building for the long-term.',
    delay: 200 
  },
  { 
    statement: 'AI amplifies humans.', 
    sub: 'Not a replacement for thought, a tool for it.',
    delay: 400 
  },
  { 
    statement: 'Clean design reflects clean thinking.',
    sub: 'Clarity in form and function.',
    delay: 600
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
             <div className="text-sm font-bold uppercase tracking-widest text-primary">04/ ETHOS</div>
             <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How I think
            </h2>
          </FadeIn>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {philosophies.map((p) => (
            <FadeIn key={p.statement} delay={p.delay}>
              <div className="rounded-lg border border-border bg-card/50 p-6 text-center">
                <p className="font-headline text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  “{p.statement}”
                </p>
                <p className="mt-4 text-muted-foreground">{p.sub}</p>
              </div>
            </FadeIn>
          ))}
        </div>
         <FadeIn delay={800}>
            <p className="mt-20 text-center font-headline text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                The future belongs to those who build it systematically.
            </p>
        </FadeIn>
      </div>
    </section>
  );
}
