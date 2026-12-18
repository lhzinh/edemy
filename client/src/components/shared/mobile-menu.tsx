'use client';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ArrowRightIcon, MenuIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const MOBILE_NAV_LINKS = [
  { href: '/courses', label: 'Courses' },
  { href: '/guides', label: 'Guides' },
  { href: '/pricing', label: 'Pricing' },
] as const;

/** Mobile slide-out navigation drawer backed by shadcn Sheet. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edemy Navigation</SheetTitle>
          <SheetDescription>
            Explore interactive courses, XP tracks, and membership plans.
          </SheetDescription>
        </SheetHeader>
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-2 px-4"
        >
          {MOBILE_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={buttonVariants({
                variant: 'ghost',
                className: 'justify-start',
              })}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <SheetFooter>
          <Link
            href="/courses"
            onClick={() => setOpen(false)}
            className={buttonVariants({
              variant: 'default',
              className: 'font-pixel text-xs',
            })}
          >
            Start learning
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
