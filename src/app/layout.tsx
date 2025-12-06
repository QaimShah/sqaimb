import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { Github, Linkedin, Twitter } from 'lucide-react';
import FloatingBubbles from '@/components/ui/floating-bubbles';

export const metadata: Metadata = {
  title: 'SQAIMB - I build systems that think.',
  description:
    'I help you materialise solutions, from ideation to launch, in weeks not months.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased'
        )}
      >
        <FloatingBubbles />
        {children}
        <Toaster />
        <div className="fixed bottom-0 left-4 hidden md:flex flex-col items-center gap-4">
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={20} /></a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={20} /></a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter size={20} /></a>
          <div className="w-px h-24 bg-muted-foreground"></div>
        </div>
      </body>
    </html>
  );
}
