import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { FadeIn } from '../fade-in';

const agentExamples = [
  {
    title: "Customer Service Agent",
    description: "An AI agent trained on your knowledge base to provide instant, 24/7 customer support, resolving issues without human intervention.",
    features: ["Knowledge Base Integration", "Multi-language Support", "Ticket Escalation"]
  },
  {
    title: "Lead Qualification Agent",
    description: "Engages potential customers, asks qualifying questions, and schedules appointments, ensuring your sales team talks to high-intent leads.",
    features: ["CRM Integration", "Calendar Booking", "Personalized Conversation"]
  },
  {
    title: "Voice Call Agent",
    description: "A conversational voice AI that handles inbound calls, answers FAQs, and performs tasks like appointment booking or order status checks.",
    features: ["Natural Language Understanding", "Human-like Voice", "API Integration"]
  }
];

export default function AiAgentShowcaseSection() {
  return (
    <section id="ai-showcase" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
                <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    AI Agent Showcase
                </h2>
            </FadeIn>
            <FadeIn delay={200}>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    Explore interactive examples of custom AI agents I build. These are not just chatbots; they are intelligent systems designed to solve real business problems.
                </p>
            </FadeIn>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {agentExamples.map((agent, index) => (
            <FadeIn key={agent.title} delay={index * 200}>
              <Card className="flex h-full flex-col border-border/80 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{agent.title}</CardTitle>
                  <CardDescription>{agent.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {agent.features.map(feature => (
                      <li key={feature} className="flex items-center">
                        <svg className="mr-2 h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" disabled>
                    Demo Coming Soon
                  </Button>
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
