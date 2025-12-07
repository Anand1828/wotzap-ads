import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Layout from '../../components/Layout';

// Import all components
import HeroSection from '../landing-page/components/HeroSection';
import ProblemSection from '../landing-page/components/ProblemSection';
import SolutionShowcase from '../landing-page/components/SolutionShowcase';
import BenefitsGrid from '../landing-page/components/BenefitsGrid';
import TestimonialsCarousel from '../landing-page/components/TestimonialsCarousel';
import PricingSection from '../landing-page/components/PricingSection';
import FAQSection from '../landing-page/components/FAQSection';
import FinalCTASection from '../landing-page/components/FinalCTASection';
import Footer from '../landing-page/components/Footer';
import FloatingActionMenu from '../../components/ui/FloatingActionMenu';
import StickyProgressBar from '../../components/ui/StickyProgressBar';
import PlatformsShowcase from './components/PlatformsShowcase';
// import StatsSection from './components/StatsSection';

const HomePage = () => {
  const [openBookDemoModal, setOpenBookDemoModal] = useState(() => () => {});
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href && href.startsWith('#')) {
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
        <title>SOLUSAN - #1 Google Ads Management Agency | Best Meta Ads (Facebook & Instagram) Agency | Top PPC Advertising Services | 4.5x ROAS</title>
        <meta 
          name="description" 
          content="SOLUSAN is the #1 Google Ads management agency and best Meta Ads (Facebook & Instagram) agency. Expert PPC advertising services with 4.5x average ROAS. Trusted by 5000+ businesses for Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, YouTube Ads, Google Shopping Ads, Performance Max, and Meta Advantage+. Professional campaign management, ROI optimization, conversion tracking, and monthly reporting. Get started today!" 
        />
        <meta name="keywords" content="Google Ads management, Google Ads management agency, best Google Ads agency, top Google Ads agency, #1 Google Ads agency, Google Ads expert, Google Ads consultant, Google Ads management services, Google Ads optimization, Google Ads campaign management, Google Ads specialist, Google Ads certification, Meta Ads agency, Meta Ads management, best Meta Ads agency, Meta Ads expert, Meta Ads consultant, Facebook Ads management, Facebook Ads agency, best Facebook Ads agency, Facebook Ads expert, Facebook Ads consultant, Facebook Ads specialist, Facebook Ads certification, Instagram Ads management, Instagram Ads agency, best Instagram Ads agency, Instagram Ads expert, Instagram Ads consultant, Instagram Ads specialist, PPC advertising, PPC advertising services, best PPC agency, top PPC agency, PPC management, PPC agency, PPC consultant, PPC expert, PPC specialist, LinkedIn Ads, LinkedIn Ads management, LinkedIn Ads agency, TikTok Ads, TikTok Ads management, Twitter Ads, Snapchat Ads, YouTube Ads, YouTube advertising, Google Shopping Ads, Google Display Ads, Performance Max campaigns, Performance Max, Meta Advantage+, Messenger Ads, WhatsApp Business Ads, digital advertising agency, best digital advertising agency, online advertising, paid advertising, social media advertising, advertising agency, best advertising agency, top advertising agency, advertising services, campaign management, ad optimization, ROI optimization, conversion optimization, conversion tracking, lead generation, online marketing, digital marketing agency, best digital marketing agency, advertising agency near me, Google Ads pricing, Meta Ads pricing, PPC advertising costs, affordable Google Ads, affordable Facebook Ads, affordable Instagram Ads, advertising strategy, ad campaign strategy, marketing automation, retargeting, remarketing, lookalike audiences, custom audiences, audience targeting, keyword research, bid management, ad copywriting, A/B testing, landing page optimization, Google Analytics, Facebook Pixel, conversion tracking setup, ad performance tracking, monthly reporting, advertising ROI, return on ad spend, ROAS, cost per acquisition, CPA, cost per click, CPC, click-through rate, CTR, quality score improvement, ad extensions, responsive search ads, dynamic search ads, shopping campaigns, display campaigns, video campaigns, search campaigns, audience segmentation, campaign optimization, budget optimization, bid strategy, smart bidding, target CPA, target ROAS, maximize conversions, maximize conversion value" />
        <meta property="og:title" content="SOLUSAN - Google Ads Management | Meta Ads Agency | PPC Advertising" />
        <meta property="og:description" content="Expert Google Ads management and Meta Ads (Facebook & Instagram) agency. Professional PPC advertising services with 4.5x average ROAS. Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads management." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://solusan.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SOLUSAN - Google Ads & Meta Ads Management | PPC Agency" />
        <meta name="twitter:description" content="Expert Google Ads management and Meta Ads agency. Professional PPC advertising services with 4.5x ROAS. Google Ads, Facebook Ads, Instagram Ads management." />
        <link rel="canonical" href="https://solusan.com" />
        
        {/* Structured Data for SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "SOLUSAN",
            "description": "Expert Google Ads management and Meta Ads (Facebook & Instagram) agency. Professional PPC advertising services specializing in Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, and multi-platform advertising campaigns.",
            "url": "https://solusan.com",
            "serviceType": ["Google Ads Management", "Meta Ads Management", "Facebook Ads", "Instagram Ads", "PPC Advertising", "LinkedIn Ads", "TikTok Ads", "Twitter Ads", "Snapchat Ads", "Digital Advertising", "Campaign Management", "Ad Optimization"],
            "knowsAbout": ["Google Ads", "Meta Ads", "Facebook Ads", "Instagram Ads", "PPC Advertising", "LinkedIn Advertising", "TikTok Advertising", "Twitter Advertising", "Snapchat Advertising", "Campaign Optimization", "ROI Optimization", "Conversion Optimization", "Google Search Ads", "Google Display Ads", "Google Shopping Ads", "YouTube Ads", "Performance Max", "Meta Advantage+", "Messenger Ads", "WhatsApp Business Ads"],
            "areaServed": "Worldwide",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "5000"
            },
            "offers": [
              {
                "@type": "Service",
                "name": "Google Ads Management",
                "description": "Expert Google Ads management services including Search, Display, Shopping, YouTube, and Performance Max campaigns with 4.5x average ROAS",
                "provider": {
                  "@type": "Organization",
                  "name": "SOLUSAN"
                },
                "areaServed": "Worldwide",
                "availableChannel": {
                  "@type": "ServiceChannel",
                  "serviceUrl": "https://solusan.com"
                }
              },
              {
                "@type": "Service",
                "name": "Meta Ads Management",
                "description": "Professional Meta Ads management for Facebook, Instagram, Messenger, and Meta Advantage+ campaigns with advanced targeting and optimization",
                "provider": {
                  "@type": "Organization",
                  "name": "SOLUSAN"
                },
                "areaServed": "Worldwide"
              },
              {
                "@type": "Service",
                "name": "PPC Advertising",
                "description": "Comprehensive PPC advertising services across Google Ads, Meta Ads, LinkedIn, TikTok, Twitter, and Snapchat with full campaign management"
              },
              {
                "@type": "Service",
                "name": "Google Search Ads",
                "description": "Expert Google Search Ads campaign management with keyword optimization, bid management, and quality score improvement"
              },
              {
                "@type": "Service",
                "name": "Facebook Ads",
                "description": "Professional Facebook Ads campaign management with audience targeting, ad creative optimization, and conversion tracking"
              },
              {
                "@type": "Service",
                "name": "Instagram Ads",
                "description": "Comprehensive Instagram Ads management including Stories Ads, Reels Ads, Feed Ads, and Shopping Ads"
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "Worldwide"
            },
            "sameAs": [
              "https://www.facebook.com/solusan",
              "https://www.instagram.com/solusan",
              "https://www.linkedin.com/company/solusan",
              "https://twitter.com/solusan"
            ]
          })}
        </script>
        {/* FAQ Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is Google Ads management and how does SOLUSAN help?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Google Ads management is the professional optimization of Google Search Ads, Display Ads, Shopping Ads, YouTube Ads, and Performance Max campaigns. SOLUSAN is the #1 Google Ads management agency that helps businesses achieve 4.5x average ROAS through expert keyword research, bid management, ad copy optimization, quality score improvement, conversion tracking, and continuous campaign optimization."
                }
              },
              {
                "@type": "Question",
                "name": "What is Meta Ads management and why choose SOLUSAN?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Meta Ads management includes Facebook Ads, Instagram Ads, Messenger Ads, and Meta Advantage+ campaigns. SOLUSAN is the best Meta Ads agency providing expert audience targeting, custom audiences, lookalike audiences, ad creative optimization, pixel setup, event tracking, and campaign performance optimization to maximize ROI and conversions."
                }
              },
              {
                "@type": "Question",
                "name": "How much does Google Ads management cost?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Google Ads management costs vary based on ad spend and services. SOLUSAN offers transparent pricing for Google Ads management, typically ranging from $500-$5000+ per month depending on campaign scope, ad spend, and optimization requirements. Most clients see positive ROI within 30-60 days with our expert Google Ads management services."
                }
              },
              {
                "@type": "Question",
                "name": "What results can I expect from Google Ads and Meta Ads?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "With SOLUSAN's expert Google Ads management and Meta Ads services, clients typically see 4.5x average ROAS, improved click-through rates, lower cost-per-click, higher conversion rates, and increased revenue. Results can appear within 24-48 hours for PPC campaigns, with optimized performance visible within 2-4 weeks."
                }
              },
              {
                "@type": "Question",
                "name": "Do you manage LinkedIn Ads, TikTok Ads, and other platforms?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, SOLUSAN provides comprehensive PPC advertising services across Google Ads, Meta Ads (Facebook & Instagram), LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, and YouTube Ads. We're a full-service digital advertising agency managing multi-platform campaigns with unified reporting and optimization."
                }
              }
            ]
          })}
        </script>
        {/* Breadcrumb Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://solusan.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Google Ads Management",
                "item": "https://solusan.com#google-ads"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Meta Ads Agency",
                "item": "https://solusan.com#meta-ads"
              }
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Progress Indicator */}
        <StickyProgressBar />
        
        {/* Main Content */}
        <main className="relative">
          {/* Hero Section */}
          <HeroSection openBookDemoModal={openBookDemoModal} />
          
          {/* Problem Agitation */}
          <ProblemSection />
          
          {/* Platforms Showcase */}
          <PlatformsShowcase />
          
          {/* Solution Showcase */}
          <SolutionShowcase />
          
          {/* Benefits Grid */}
          <BenefitsGrid />
          
          {/* Stats Section */}
          {/* <StatsSection /> */}
          
          {/* Social Proof */}
          <TestimonialsCarousel />
          
          {/* Pricing */}
          <PricingSection />
          
          {/* FAQ */}
          <FAQSection openBookDemoModal={openBookDemoModal} />
          
          {/* Final CTA */}
          <FinalCTASection openBookDemoModal={openBookDemoModal} />
        </main>
      </div>
    </Layout>
  );
};

export default HomePage;