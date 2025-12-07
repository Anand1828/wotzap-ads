import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Layout from '../../components/Layout';

// Import all components
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionShowcase from './components/SolutionShowcase';
import BenefitsGrid from './components/BenefitsGrid';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import PricingSection from './components/PricingSection';
// import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import FloatingActionMenu from '../../components/ui/FloatingActionMenu';
import StickyProgressBar from '../../components/ui/StickyProgressBar';
import SectionNavigator from '../../components/ui/SectionNavigator';
import InteractiveDemoSection from './components/InteractiveDemoSection';

const LandingPage = () => {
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
        <title>Ahmedabad Digital Marketing Agency | SOLUSAN - #1 Google Ads & Meta Ads Agency | Top PPC Services | 4.5x ROAS</title>
        <meta 
          name="description" 
          content="SOLUSAN is the leading Ahmedabad digital marketing agency and #1 Google Ads management agency. Best Meta Ads (Facebook & Instagram) agency in Ahmedabad with 4.5x average ROAS. Expert PPC advertising services specializing in Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, YouTube Ads, Google Shopping Ads, Performance Max, and Meta Advantage+. Trusted by 5000+ businesses in Ahmedabad and worldwide for professional campaign management, ROI optimization, and conversion tracking. Get started today!" 
        />
        <meta name="keywords" content="Ahmedabad digital marketing agency, digital marketing agency Ahmedabad, best digital marketing agency Ahmedabad, top digital marketing agency Ahmedabad, Ahmedabad Google Ads agency, Google Ads management Ahmedabad, Google Ads management agency Ahmedabad, best Google Ads agency Ahmedabad, top Google Ads agency Ahmedabad, #1 Google Ads agency Ahmedabad, Google Ads expert Ahmedabad, Google Ads consultant Ahmedabad, Google Ads management services Ahmedabad, Google Ads optimization Ahmedabad, Google Ads campaign management Ahmedabad, Google Ads specialist Ahmedabad, Google Ads certification Ahmedabad, Meta Ads agency Ahmedabad, Meta Ads management Ahmedabad, best Meta Ads agency Ahmedabad, Meta Ads expert Ahmedabad, Meta Ads consultant Ahmedabad, Facebook Ads management Ahmedabad, Facebook Ads agency Ahmedabad, best Facebook Ads agency Ahmedabad, Facebook Ads expert Ahmedabad, Facebook Ads consultant Ahmedabad, Facebook Ads specialist Ahmedabad, Facebook Ads certification Ahmedabad, Instagram Ads management Ahmedabad, Instagram Ads agency Ahmedabad, best Instagram Ads agency Ahmedabad, Instagram Ads expert Ahmedabad, Instagram Ads consultant Ahmedabad, Instagram Ads specialist Ahmedabad, PPC advertising Ahmedabad, PPC advertising services Ahmedabad, best PPC agency Ahmedabad, top PPC agency Ahmedabad, PPC management Ahmedabad, PPC agency Ahmedabad, PPC consultant Ahmedabad, PPC expert Ahmedabad, PPC specialist Ahmedabad, LinkedIn Ads Ahmedabad, LinkedIn Ads management Ahmedabad, TikTok Ads Ahmedabad, TikTok Ads management Ahmedabad, Twitter Ads Ahmedabad, Snapchat Ads Ahmedabad, YouTube Ads Ahmedabad, YouTube advertising Ahmedabad, Google Shopping Ads Ahmedabad, Google Display Ads Ahmedabad, Performance Max campaigns Ahmedabad, Performance Max Ahmedabad, Meta Advantage+ Ahmedabad, Messenger Ads Ahmedabad, digital advertising agency Ahmedabad, best digital advertising agency Ahmedabad, online advertising Ahmedabad, paid advertising Ahmedabad, social media advertising Ahmedabad, advertising agency Ahmedabad, best advertising agency Ahmedabad, top advertising agency Ahmedabad, advertising services Ahmedabad, campaign management Ahmedabad, ad optimization Ahmedabad, ROI optimization Ahmedabad, conversion optimization Ahmedabad, conversion tracking Ahmedabad, lead generation Ahmedabad, online marketing Ahmedabad, advertising agency near me Ahmedabad, Google Ads pricing Ahmedabad, Meta Ads pricing Ahmedabad, PPC advertising costs Ahmedabad, affordable Google Ads Ahmedabad, affordable Facebook Ads Ahmedabad, affordable Instagram Ads Ahmedabad, advertising strategy Ahmedabad, ad campaign strategy Ahmedabad, marketing automation Ahmedabad, retargeting Ahmedabad, remarketing Ahmedabad, lookalike audiences Ahmedabad, custom audiences Ahmedabad, audience targeting Ahmedabad, keyword research Ahmedabad, bid management Ahmedabad, ad copywriting Ahmedabad, A/B testing Ahmedabad, landing page optimization Ahmedabad, Google Analytics Ahmedabad, Facebook Pixel Ahmedabad, conversion tracking setup Ahmedabad, ad performance tracking Ahmedabad, monthly reporting Ahmedabad, advertising ROI Ahmedabad, return on ad spend Ahmedabad, ROAS Ahmedabad, cost per acquisition Ahmedabad, CPA Ahmedabad, cost per click Ahmedabad, CPC Ahmedabad, click-through rate Ahmedabad, CTR Ahmedabad, quality score improvement Ahmedabad" />
        <meta property="og:title" content="Ahmedabad Digital Marketing Agency | SOLUSAN - #1 Google Ads & Meta Ads Agency" />
        <meta property="og:description" content="Leading Ahmedabad digital marketing agency specializing in Google Ads, Meta Ads, and PPC advertising. Expert campaign management with 4.5x ROAS. Trusted by 5000+ businesses in Ahmedabad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://solusan.com" />
        <meta property="og:locale" content="en_IN" />
        <meta property="place:location:latitude" content="23.0225" />
        <meta property="place:location:longitude" content="72.5714" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ahmedabad Digital Marketing Agency | SOLUSAN - #1 Google Ads & Meta Ads Agency" />
        <meta name="twitter:description" content="Leading Ahmedabad digital marketing agency. Expert Google Ads, Meta Ads, and PPC advertising services with 4.5x ROAS. Trusted by 5000+ businesses." />
        <link rel="canonical" href="https://solusan.com" />
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Ahmedabad" />
        <meta name="geo.position" content="23.0225;72.5714" />
        <meta name="ICBM" content="23.0225, 72.5714" />
        
        {/* Structured Data for SEO */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://solusan.com",
            "name": "SOLUSAN - Ahmedabad Digital Marketing Agency",
            "description": "Leading Ahmedabad digital marketing agency and expert Google Ads management and Meta Ads (Facebook & Instagram) agency. Professional PPC advertising services specializing in Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, and multi-platform advertising campaigns in Ahmedabad, Gujarat.",
            "url": "https://solusan.com",
            "logo": "https://solusan.com/assets/images/wotzap-logo.png",
            "image": "https://solusan.com/assets/images/wotzap-logo.png",
            "telephone": "+91-9316360039",
            "email": "zanand1828@gmail.com",
            "priceRange": "$$",
            "serviceType": ["Digital Marketing", "Google Ads Management", "Meta Ads Management", "Facebook Ads", "Instagram Ads", "PPC Advertising", "LinkedIn Ads", "TikTok Ads", "Twitter Ads", "Snapchat Ads", "Digital Advertising", "Campaign Management", "Ad Optimization", "SEO Services", "Social Media Marketing"],
            "knowsAbout": ["Google Ads", "Meta Ads", "Facebook Ads", "Instagram Ads", "PPC Advertising", "LinkedIn Advertising", "TikTok Advertising", "Twitter Advertising", "Snapchat Advertising", "Campaign Optimization", "ROI Optimization", "Conversion Optimization", "Google Search Ads", "Google Display Ads", "Google Shopping Ads", "YouTube Ads", "Performance Max", "Meta Advantage+", "Messenger Ads", "WhatsApp Business Ads", "Digital Marketing Ahmedabad"],
            "areaServed": [
              {
                "@type": "City",
                "name": "Ahmedabad",
                "addressRegion": "Gujarat",
                "addressCountry": "IN"
              },
              {
                "@type": "State",
                "name": "Gujarat",
                "addressCountry": "IN"
              },
              {
                "@type": "Country",
                "name": "India"
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Ahmedabad",
              "addressLocality": "Ahmedabad",
              "addressRegion": "Gujarat",
              "postalCode": "380000",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "23.0225",
              "longitude": "72.5714"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "5000",
              "bestRating": "5",
              "worstRating": "1"
            },
            "offers": [
              {
                "@type": "Offer",
                "name": "Google Ads Management",
                "description": "Expert Google Ads management services including Search, Display, Shopping, YouTube, and Performance Max campaigns in Ahmedabad"
              },
              {
                "@type": "Offer",
                "name": "Meta Ads Management",
                "description": "Professional Meta Ads management for Facebook, Instagram, Messenger, and Meta Advantage+ campaigns in Ahmedabad"
              },
              {
                "@type": "Offer",
                "name": "PPC Advertising",
                "description": "Comprehensive PPC advertising services across Google Ads, Meta Ads, LinkedIn, TikTok, Twitter, and Snapchat in Ahmedabad"
              },
              {
                "@type": "Offer",
                "name": "Digital Marketing Services",
                "description": "Complete digital marketing solutions including SEO, social media marketing, content marketing, and online advertising in Ahmedabad"
              }
            ],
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
              }
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        {/* Header is included in Layout */}
        
        {/* Progress Indicator */}
        <StickyProgressBar />
        
        {/* Section Navigator */}
        <SectionNavigator />
        
        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <HeroSection openBookDemoModal={openBookDemoModal} />
          
          {/* Problem Agitation */}
          <ProblemSection />
          
          {/* Solution Showcase */}
          <SolutionShowcase />
          
          {/* Benefits Grid */}
          <BenefitsGrid />
          
          <InteractiveDemoSection openBookDemoModal={openBookDemoModal} />
          {/* Social Proof */}
          <TestimonialsCarousel />
          
          {/* Pricing */}
          <PricingSection />
          
          {/* FAQ */}
          {/* <FAQSection openBookDemoModal={openBookDemoModal} /> */}
          
          {/* Final CTA */}
          <FinalCTASection openBookDemoModal={openBookDemoModal} />
        </main>
        
        {/* Footer is included in Layout */}
        {/* Floating Action Menu is included in Layout */}
      </div>
    </Layout>
  );
};

export default LandingPage;