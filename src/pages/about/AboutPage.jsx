import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import AboutHeroSection from './components/AboutHeroSection';
import MissionVisionSection from './components/MissionVisionSection';
import Footer from '../landing-page/components/Footer';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About SOLUSAN - Ahmedabad Digital Marketing Agency | #1 Google Ads & Meta Ads Experts | Our Story</title>
        <meta 
          name="description" 
          content="Learn about SOLUSAN - the leading Ahmedabad digital marketing agency and #1 Google Ads management agency. Best Meta Ads (Facebook & Instagram) agency in Ahmedabad. Our team of certified Google Ads experts and Meta Ads specialists specializes in Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, and multi-platform PPC advertising in Ahmedabad. Discover our mission to help businesses in Ahmedabad achieve 4.5x ROAS with professional campaign management and optimization." 
        />
        <meta name="keywords" content="about SOLUSAN Ahmedabad, Ahmedabad digital marketing agency, Google Ads agency Ahmedabad, Meta Ads agency Ahmedabad, Facebook Ads agency Ahmedabad, Instagram Ads agency Ahmedabad, PPC advertising company Ahmedabad, digital advertising agency Ahmedabad, Google Ads experts Ahmedabad, Facebook Ads experts Ahmedabad, Instagram Ads experts Ahmedabad, PPC experts Ahmedabad, advertising professionals Ahmedabad, certified Google Ads specialists Ahmedabad, certified Meta Ads specialists Ahmedabad, advertising team Ahmedabad, best Google Ads agency Ahmedabad, best Facebook Ads agency Ahmedabad, best Instagram Ads agency Ahmedabad, best PPC agency Ahmedabad, professional advertising company Ahmedabad, experienced advertising agency Ahmedabad, trusted advertising agency Ahmedabad, award-winning advertising agency Ahmedabad" />
        <meta property="og:title" content="About SOLUSAN - Ahmedabad Digital Marketing Agency | Google Ads & Meta Ads Experts" />
        <meta property="og:description" content="Expert Ahmedabad digital marketing agency with certified Google Ads and Meta Ads professionals. Specializing in Google Ads, Facebook Ads, Instagram Ads, and multi-platform advertising in Ahmedabad." />
        <link rel="canonical" href="https://solusan.com/about" />
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Ahmedabad" />
      </Helmet>
      <div className="min-h-screen bg-white">
        <Header />
        <main id="main-content" className="focus:outline-none" tabIndex="-1">
          <AboutHeroSection />
          <MissionVisionSection />
          <Footer />
        </main>
      </div>
    </>
  );
};

export default AboutPage;