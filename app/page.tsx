'use client';

import Hero from '@/components/Hero';
import ChefStory from '@/components/ChefStory';
import MenuPreview from '@/components/MenuPreview';
import ReservationSection from '@/components/ReservationSection';
import HoursAndLocation from '@/components/HoursAndLocation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <ChefStory />
      <MenuPreview />
      <ReservationSection />
      <HoursAndLocation />
      <Footer />
    </main>
  );
}
