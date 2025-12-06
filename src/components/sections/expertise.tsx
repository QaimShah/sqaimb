import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FadeIn } from '@/components/fade-in';
import React from 'react';
import { BrainCircuit, Bot, Zap, Code, ShieldCheck, Settings } from 'lucide-react';

const expertiseAreas = [
  {
    icon: <Bot />,
    title: 'AI Chat & Voice Agents',
    description: 'Developing intelligent, conversational agents that automate interactions and provide instant support.',
  },
  {
    icon: <Zap />,
    title: 'Business Process Automation',
    description: 'Analyzing and automating complex business workflows to increase efficiency and reduce operational costs.',
  },
  {
    icon: <ShieldCheck />,
    title: 'Customer Support Systems',
    description: 'Building AI-powered systems that resolve customer queries, manage tickets, and improve satisfaction.',
  },
  {
    icon: <BrainCircuit />,
    title: 'System Design & Logic Building',
    description: 'Architecting robust, scalable, and maintainable systems from the ground up.',
  },
  {
    icon: <Code />,
    title: 'Modern Web Development',
    description: 'Crafting high-performance, responsive, and secure web applications with modern technologies.',
  },
  {
    icon: <Settings />,
    title: 'Problem Solving & Optimization',
    description: 'Identifying bottlenecks and implementing data-driven solutions to optimize performance.',
  },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <div className="text-sm font-bold uppercase tracking-widest text-primary">02/ Expertise</div>
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Specialized capabilities
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              I combine deep technical skills with strategic thinking to build
              enterprise-level solutions that are robust, scalable and secure.
            </p>
          </FadeIn>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {expertiseAreas.map((area, index) => (
            <FadeIn key={area.title} delay={index * 150}>
              <Card className="h-full border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card hover:-translate-y-1">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {React.cloneElement(area.icon, {className: "h-6 w-6"})}
                  </div>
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
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
