import React from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Services } from '@/components/landing/Services';
import { BeforeAfter } from '@/components/landing/BeforeAfter';
import { Advantages } from '@/components/landing/Advantages';
import { BookingForm } from '@/components/landing/BookingForm';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white selection:bg-amber-500 selection:text-black">
      <Navbar />
      <Hero />
      <Services />
      <BeforeAfter />
      <Advantages />
      <BookingForm />
      <Footer />
    </main>
  );
}
