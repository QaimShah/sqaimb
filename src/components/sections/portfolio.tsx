import { placeholderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { FadeIn } from '../fade-in';
import { Button } from '../ui/button';
import { ExternalLink } from 'lucide-react';

export default function PortfolioSection() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="text-sm font-bold uppercase tracking-widest text-primary">03/ WORK</div>
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Selected work
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              A selection of projects where I turned complex challenges into
              impactful, automated solutions.
            </p>
          </FadeIn>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {placeholderImages.slice(0, 3).map((project, index) => (
            <FadeIn key={project.id} delay={index * 200}>
              <Card className="group flex h-full flex-col overflow-hidden rounded-lg border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
                <CardContent className="flex-grow p-6">
                    <h3 className="font-headline text-xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground line-clamp-3">
                      {project.description}
                    </p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button variant="outline" className="w-full" asChild>
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      View Project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
