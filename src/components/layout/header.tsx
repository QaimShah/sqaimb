"use client";

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#philosophy', label: 'Ethos' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinks = ({ isMobile = false }: { isMobile?: boolean }) => (
    <nav
      className={cn(
        'flex items-center gap-4',
        isMobile && 'flex-col items-start gap-4'
      )}
    >
      {NAV_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={() => isMobile && setSheetOpen(false)}
          className={cn(
            'font-medium text-muted-foreground transition-colors hover:text-foreground',
            isMobile && 'text-lg'
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/80 backdrop-blur-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="font-headline text-2xl font-bold tracking-widest">
          SQAIMB
        </a>
        <div className="hidden md:flex items-center gap-6">
          <NavLinks />
          <Button asChild>
            <a href="https://api.whatsapp.com/send?phone=923016172555&text=Hi%20sqaimb%2C%20I%20want%20to%20discuss%20something%20with%20you." target="_blank" rel="noopener noreferrer">GET IN TOUCH</a>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw]">
              <div className="flex flex-col pt-12 gap-6">
                <NavLinks isMobile />
                <Button asChild size="lg">
                  <a href="https://api.whatsapp.com/send?phone=923016172555&text=Hi%20sqaimb%2C%20I%20want%20to%20discuss%20something%20with%20you." target="_blank" rel="noopener noreferrer" onClick={() => setSheetOpen(false)}>GET IN TOUCH</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
