import { Menu, MobileMenu } from '@/components/shared/menu';
import ThemeToggle from '@/components/shared/theme-toggle';
import { buttonVariants } from '@/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import Logo from '@/components/shared/logo';

const Header = () => {
  return (
    <header className="bg-background/85 border-border sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:py-3.5 lg:px-8">
        <Logo/>

        <Suspense fallback={<div className="hidden h-9 md:block" />}>
          <Menu />
        </Suspense>

        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <Link
            href="/courses"
            className={buttonVariants({
              variant: 'default',
              size: 'sm',
              className: 'font-pixel hidden text-xs sm:inline-flex',
            })}
          >
            Start learning
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;
