import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FadeIn } from '@/components/fade-in';

const expertiseAreas = [
  {
    title: 'AI Chat & Voice Agents',
    description: 'Developing intelligent, conversational agents that automate interactions and provide instant support.',
  },
  {
    title: 'Business Process Automation',
    description: 'Analyzing and automating complex business workflows to increase efficiency and reduce operational costs.',
  },
  {
    title: 'Customer Support Systems',
    description: 'Building AI-powered systems that resolve customer queries, manage tickets, and improve satisfaction.',
  },
  {
    title: 'Lead Management Automation',
    description: 'Creating automated funnels for lead qualification, nurturing, and CRM integration.',
  },
  {
    title: 'Multi-Platform Workflow Automation',
    description: 'Integrating and automating processes across Web, WhatsApp, Instagram, and Email.',
  },
  {
    title: 'System Design & Logic Building',
    description: 'Architecting robust, scalable, and maintainable systems from the ground up.',
  },
  {
    title: 'Modern Web Development',
    description: 'Crafting high-performance, responsive, and secure web applications with modern technologies.',
  },
  {
    title: 'Problem Solving & Optimization',
    description: 'Identifying bottlenecks and implementing data-driven solutions to optimize performance.',
  },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="bg-secondary/30 py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Core Expertise
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              I combine deep technical skills with strategic thinking to build
              enterprise-level solutions.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={400}>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="mt-16"
          >
            <CarouselContent>
              {expertiseAreas.map((area, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="flex h-full flex-col justify-between border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
                      <CardHeader>
                        <CardTitle className="font-headline text-xl">
                          {area.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          {area.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden lg:flex" />
            <CarouselNext className="hidden lg:flex" />
          </Carousel>
        </FadeIn>
      </div>
    </section>
  );
}
