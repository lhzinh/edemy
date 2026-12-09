import Header from '@/components/shared/header';
// import Footer from '@/components/shared/footer';

export default function MarketingLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <Header />
      <main>{children}</main>
      {/* <Footer /> */}
    </>
  );
}
