"use client";

import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { FadeIn } from '../fade-in';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function ContactSection() {
  const { toast } = useToast();

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <div className="text-sm font-bold uppercase tracking-widest text-primary">05/ CONTACT</div>
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to build something intelligent?
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              I’m always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={400}>
          <div className="mx-auto mt-16 max-w-xl">
            <Button
              size="lg"
              className="w-full"
              asChild
            >
              <a href="https://api.whatsapp.com/send?phone=923016172555&text=Hi%20sqaimb%2C%20I%20want%20to%20discuss%20something%20with%20you." target="_blank" rel="noopener noreferrer">GET IN TOUCH</a>
            </Button>
            <div className="mt-8 flex justify-center gap-6 md:hidden">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={24} /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={24} /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={24} /></a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
