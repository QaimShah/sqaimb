import { FadeIn } from '../fade-in';
import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex h-20 items-center justify-center md:justify-between">
            <p className="text-center text-sm text-muted-foreground">
              &copy; {currentYear} SQAIMB. All Rights Reserved.
            </p>
            <div className="hidden md:flex items-center gap-4">
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={20} /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={20} /></a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
