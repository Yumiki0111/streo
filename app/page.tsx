import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Benefits from '@/components/Benefits';
import Plans from '@/components/Plans';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
      <Header />
      <Hero />
      <Features />
      <Benefits />
      <Plans />
      <CTA />
      <Footer />
    </main>
  );
}

