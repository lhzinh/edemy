import Link from 'next/link';
import { Menu, MobileMenu } from '@/components/shared/menu';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="bg-background/80 sticky top-0 z-50 w-full shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 md:grid md:grid-cols-[1fr_auto_1fr] md:py-4">
        <Link href="/" className="justify-self-start">
          Edemy
        </Link>
        <Menu />
        <div className="flex items-center space-x-4 justify-self-end">
          <Button
            variant="ghost"
            render={<Link href="/sign-in">Sign in</Link>}
          />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Header;
