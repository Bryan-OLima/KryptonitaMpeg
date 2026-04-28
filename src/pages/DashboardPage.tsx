import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Gallery from '../components/home/Gallery';
import StorySection from '../components/home/StorySection';
import ChallengesSection from '../components/home/ChallengesSection';
import PageTransition from '../components/shared/PageTransition';

const DashboardPage: React.FC = () => (
  <PageTransition>
    <div className="relative min-h-screen w-full bg-[#00040e] text-white overflow-hidden">
      <div className="star-drift fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10">
        <Header />

        <main>
          <Gallery />

          <div className="nav-fade-line max-w-7xl mx-auto px-6" />

          <StorySection />

          <div className="nav-fade-line max-w-7xl mx-auto px-6" />

          <ChallengesSection />
        </main>

        <Footer />
      </div>
    </div>
  </PageTransition>
);

export default DashboardPage;
