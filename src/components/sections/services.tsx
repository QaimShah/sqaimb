import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FadeIn } from '../fade-in';

const services = [
  {
    id: "01",
    title: "AI Customer Service Agents",
    description: "Deploy intelligent assistants that provide instant support, answer questions, and resolve issues on your website or app."
  },
  {
    id: "02",
    title: "Voice Call Automation",
    description: "Build conversational voice AI to manage inbound/outbound calls, book appointments, and handle customer queries 24/7."
  },
  {
    id: "03",
    title: "Lead Qualification & CRM Automation",
    description: "Automate your sales pipeline from lead capture to CRM entry, ensuring your team focuses on high-value conversations."
  },
  {
    id: "04",
    title: "Intelligent Website Assistants",
    description: "Embed smart agents directly into your web properties to guide users, collect information, and drive conversions."
  },
  {
    id: "05",
    title: "Custom Workflow Engineering",
    description: "Design and implement bespoke automation systems that connect your tools and eliminate manual, repetitive tasks for good."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32">
       <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
                <div className="text-sm font-bold uppercase tracking-widest text-primary">02/ SERVICES</div>
                <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    What I build
                </h2>
            </FadeIn>
            <FadeIn delay={200}>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    I deliver end-to-end solutions that are built for performance, reliability, and scale. From AI agents to full-stack applications.
                </p>
            </FadeIn>
        </div>
        <div className="mx-auto mt-16 max-w-3xl space-y-4">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 150}>
              <Card className="border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
                <CardHeader className="flex flex-row items-center gap-6 space-y-0">
                  <div className="text-2xl font-bold text-primary">{service.id}</div>
                  <div>
                    <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                    <CardDescription className="pt-2">{service.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </FadeIn>
          ))}
        </div>
       </div>
    </section>
  );
}
