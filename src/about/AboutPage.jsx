import React from 'react';
import SEOHead from '../../components/ui/SEOHead';
import Header from '../../components/ui/Header';
import AboutHeroSection from './components/AboutHeroSection';
import TeamSection from './components/TeamSection';
import CompanyStorySection from './components/CompanyStorySection';
import MissionVisionSection from './components/MissionVisionSection';
import AchievementsSection from './components/AchievementsSection';
import FooterSection from '../landing-page/components/FooterSection';

const AboutPage = () => {
  return (
    <>
      <SEOHead
        title="About SOLUSAN - Premier Digital Marketing Agency"
        description="Learn about SOLUSAN's mission to help businesses grow through comprehensive digital marketing services. Discover our team, story, and commitment to delivering results-driven marketing strategies."
        keywords="about SOLUSAN, digital marketing agency, SEO services, social media marketing, PPC advertising, content marketing, online marketing company"
        url="https://solusan.com/about"
        image="/assets/images/about-solusan.jpg"
      />
      
      <div className="min-h-screen bg-white">
        <Header />
        <main id="main-content" className="focus:outline-none pt-16 lg:pt-20" tabIndex="-1">
          <AboutHeroSection />
          <CompanyStorySection />
          <MissionVisionSection />
          <AchievementsSection />
          <TeamSection />
          <FooterSection />
        </main>
      </div>
    </>
  );
};

export default AboutPage;