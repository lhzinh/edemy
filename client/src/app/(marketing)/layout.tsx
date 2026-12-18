import Footer from '@/components/shared/footer';
import Header from '@/components/shared/header';

/** Shared layout shell for public marketing pages. */
export default function MarketingLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
