import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Layout from '../../components/Layout';
import Header from '../../components/ui/Header';
import Footer from '../landing-page/components/Footer';
import FloatingActionMenu from '../../components/ui/FloatingActionMenu';
import StickyProgressBar from '../../components/ui/StickyProgressBar';
import PricingHero from './components/PricingHero';
import PricingCards from './components/PricingCards';
import VolumeCalculator from './components/VolumeCalculator';
import FeatureComparison from './components/FeatureComparison';
import ROICalculator from './components/ROICalculator';
import EnterpriseSection from './components/EnterpriseSection';
import PricingFAQ from './components/PricingFAQ';
// import CustomerStories from './components/CustomerStories';
import PricingCTA from './components/PricingCTA';

const PricingPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('professional');
  const [isAnnual, setIsAnnual] = useState(false);
  const [openBookDemoModal, setOpenBookDemoModal] = useState(() => () => {});

  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          const headerHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <Layout getOpenBookDemoModal={setOpenBookDemoModal}>
      <Helmet>
        <title>Pricing - SOLUSAN | Google Ads Management Pricing | Meta Ads Pricing | PPC Advertising Costs | Affordable Plans</title>
        <meta 
          name="description" 
          content="Transparent pricing for Google Ads management, Meta Ads (Facebook & Instagram) services, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, and multi-platform PPC advertising. Get affordable Google Ads pricing, Facebook Ads pricing, Instagram Ads pricing with flexible plans. Compare PPC advertising costs, Google Ads management costs, Meta Ads management costs, and choose the best plan for your business. Starting from $500/month." 
        />
        <meta name="keywords" content="Google Ads pricing, Meta Ads pricing, Facebook Ads pricing, Instagram Ads pricing, PPC advertising pricing, LinkedIn Ads pricing, TikTok Ads pricing, Twitter Ads pricing, Snapchat Ads pricing, Google Ads management costs, Facebook Ads management costs, Instagram Ads management costs, PPC advertising costs, advertising agency pricing, Google Ads consultant fees, Meta Ads consultant fees, PPC consultant fees, affordable Google Ads, affordable Facebook Ads, affordable Instagram Ads, affordable PPC advertising, Google Ads packages, Facebook Ads packages, Instagram Ads packages, PPC advertising packages, Google Ads pricing plans, Facebook Ads pricing plans, Instagram Ads pricing plans, PPC advertising plans, best value Google Ads, best value Facebook Ads, best value Instagram Ads, best value PPC agency, competitive advertising pricing, transparent advertising costs, advertising service rates, monthly advertising costs, advertising budget planning" />
        <meta property="og:title" content="Pricing - SOLUSAN | Google Ads & Meta Ads Pricing" />
        <meta property="og:description" content="Transparent pricing for Google Ads management, Meta Ads services, and multi-platform PPC advertising. Get affordable advertising pricing with flexible plans." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://solusan.com/pricing-page" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pricing - SOLUSAN | Google Ads & Meta Ads Pricing" />
        <meta name="twitter:description" content="Transparent pricing for Google Ads, Meta Ads, and PPC advertising services. Compare plans and get started today." />
        <link rel="canonical" href="https://solusan.com/pricing-page" />
        
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "PriceSpecification",
            "name": "SOLUSAN Digital Marketing Pricing",
            "description": "Flexible pricing plans for comprehensive digital marketing services",
            "priceCurrency": "USD",
            "price": "29",
            "billingPeriod": "Monthly",
            "eligibleQuantity": {
              "@type": "QuantitativeValue",
              "minValue": 1,
              "unitText": "Monthly subscription"
            }
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Navigation - included in Layout */}
        {/* Progress Indicator */}
        <StickyProgressBar />
        {/* Main Content */}
        <main className="">
          {/* Hero Section */}
          <PricingHero isAnnual={isAnnual} setIsAnnual={undefined} openBookDemoModal={openBookDemoModal} />
          {/* Pricing Cards */}
          <PricingCards selectedPlan={selectedPlan} setSelectedPlan={setSelectedPlan} isAnnual={isAnnual} setIsAnnual={setIsAnnual} />
          {/* Volume Calculator */}
          <VolumeCalculator isAnnual={isAnnual} />
          {/* Feature Comparison */}
          <FeatureComparison isAnnual={isAnnual} openBookDemoModal={openBookDemoModal} />
          {/* ROI Calculator */}
          <ROICalculator openBookDemoModal={openBookDemoModal} />
          {/* Enterprise Section */}
          <EnterpriseSection />
          {/* Customer Stories */}
          {/* <CustomerStories /> */}
          {/* FAQ */}
          {/* Final CTA */}
          <PricingCTA openBookDemoModal={openBookDemoModal} />
        </main>
        {/* Footer - included in Layout */}
        {/* Floating Action Menu - included in Layout */}
      </div>
    </Layout>
  );
};

export default PricingPage;