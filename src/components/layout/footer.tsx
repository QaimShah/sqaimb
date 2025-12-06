import { FadeIn } from '../fade-in';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex h-20 items-center justify-center">
            <p className="text-center text-sm text-muted-foreground">
              &copy; {currentYear} Syed Qaim Hussain Raza Bukhari. All Rights Reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
