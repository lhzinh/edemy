import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import Logo from '@/components/shared/logo';

const PLATFORM_LINKS = [
  { href: '/courses', label: 'Browse courses' },
  { href: '/guides', label: 'Guides' },
  { href: '/pricing', label: 'Pricing' },
] as const;

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground border-border border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-3 lg:col-span-2">
            <Logo/>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed">
              An interactive learning and gameplay platform where learners
              practice real concepts, earn XP for cleared lessons, and graduate
              with verifiable certificates.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold">Platform</h3>
            <ul className="flex flex-col gap-2 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator />

        <div className="text-muted-foreground flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>&copy; 2026 Edemy. All rights reserved.</p>
          <p>Learn by playing. Certify what you build.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
