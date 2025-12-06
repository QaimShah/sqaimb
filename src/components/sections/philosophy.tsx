import { FadeIn } from '../fade-in';

const philosophies = [
  { statement: 'Automation is leverage.', delay: 0 },
  { statement: 'Systems beat shortcuts.', delay: 200 },
  { statement: 'AI should amplify humans, not replace thought.', delay: 400 },
  { statement: 'Clean design reflects clean thinking.', delay: 600 },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="bg-secondary/30 py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
             <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                My Approach
            </h2>
          </FadeIn>
        </div>
        <div className="mt-16 space-y-12">
          {philosophies.map((p) => (
            <FadeIn key={p.statement} delay={p.delay}>
              <p className="text-center font-headline text-2xl font-medium tracking-tight text-foreground sm:text-3xl md:text-4xl">
                {p.statement}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
