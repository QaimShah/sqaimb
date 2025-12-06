import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { FadeIn } from '../fade-in';

export default function PortfolioSection() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              My Work
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              A selection of projects where I turned complex challenges into
              impactful, automated solutions.
            </p>
          </FadeIn>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {PlaceHolderImages.map((project, index) => (
            <FadeIn key={project.id} delay={index * 200}>
              <Card className="group relative overflow-hidden rounded-lg bg-card/50 transition-all hover:bg-card">
                <CardContent className="p-0">
                  <div className="relative aspect-[3/2] w-full">
                    <Image
                      src={project.imageUrl}
                      alt={project.title || ''}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      data-ai-hint={project.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h3 className="font-headline text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-white/80 transition-all duration-300 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-40 sm:group-hover:opacity-100">
                      {project.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
