import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FadeIn } from '../fade-in';

const services = [
  {
    title: "AI-Powered Customer Service Agents",
    description: "Deploy intelligent assistants that provide instant support, answer questions, and resolve issues on your website or app."
  },
  {
    title: "Voice Call Agents & Virtual Call Centers",
    description: "Build conversational voice AI to manage inbound/outbound calls, book appointments, and handle customer queries 24/7."
  },
  {
    title: "Lead Qualification & CRM Automation",
    description: "Automate your sales pipeline from lead capture to CRM entry, ensuring your team focuses on high-value conversations."
  },
  {
    title: "Website-Integrated Intelligent Assistants",
    description: "Embed smart agents directly into your web properties to guide users, collect information, and drive conversions."
  },
  {
    title: "Custom Automation Workflows",
    description: "Design and implement bespoke automation systems that connect your tools and eliminate manual, repetitive tasks for good."
  },
  {
    title: "Full-Stack System Development",
    description: "From concept to deployment, I build complete, scalable, and high-performance digital systems tailored to your business needs."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-secondary/30 py-24 sm:py-32">
       <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    What I Build
                </h2>
            </FadeIn>
            <FadeIn delay={200}>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    I deliver end-to-end solutions that are built for performance, reliability, and scale.
                </p>
            </FadeIn>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={index * 150}>
              <Card className="h-full border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                  <CardDescription className="pt-2">{service.description}</CardDescription>
                </CardHeader>
              </Card>
            </FadeIn>
          ))}
        </div>
       </div>
    </section>
  );
}
