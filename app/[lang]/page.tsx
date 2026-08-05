import { getDictionary, isValidLocale, defaultLocale, locales } from '@/lib/dictionaries';
import type { Locale } from '@/lib/types';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Showreel from '@/components/Showreel';
import PortfolioGrid from '@/components/PortfolioGrid';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Home({ params }: { params: { lang: string } }) {
  const lang = isValidLocale(params.lang) ? params.lang : defaultLocale;
  const dict = await getDictionary(lang as Locale);

  return (
    <main className="relative w-full overflow-x-hidden bg-black">
      <Navbar dict={dict} lang={lang as Locale} />
      <Hero dict={dict} />
      <Showreel dict={dict} />
      <PortfolioGrid dict={dict} />
      <Services dict={dict} />
      <Process dict={dict} />
      <ContactForm dict={dict} />
      <Footer dict={dict} />
    </main>
  );
}
