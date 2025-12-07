import React from 'react';
import { Helmet } from 'react-helmet';
import Layout from '../../components/Layout';
import ContactHeroSection from './components/ContactHeroSection';
import ContactFormSection from './components/ContactFormSection';
// import ContactInfoSection from './components/ContactInfoSection';
// import OfficeLocationsSection from './components/OfficeLocationsSection';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact SOLUSAN - Ahmedabad Digital Marketing Agency | Google Ads & Meta Ads Experts | Free Consultation</title>
        <meta 
          name="description" 
          content="Contact SOLUSAN, the leading Ahmedabad digital marketing agency and #1 Google Ads management agency. Best Meta Ads (Facebook & Instagram) agency in Ahmedabad. Get free consultation for Google Ads, Facebook Ads, Instagram Ads, LinkedIn Ads, TikTok Ads, and PPC advertising services in Ahmedabad. Schedule a demo with our expert team for professional campaign management, ROI optimization, and advertising strategy. We're here to help businesses in Ahmedabad succeed with their advertising campaigns." 
        />
        <meta name="keywords" content="contact SOLUSAN Ahmedabad, Ahmedabad digital marketing agency contact, Google Ads consultation Ahmedabad, Meta Ads consultation Ahmedabad, PPC advertising consultation Ahmedabad, Google Ads support Ahmedabad, Facebook Ads support Ahmedabad, Instagram Ads support Ahmedabad, advertising agency contact Ahmedabad, Google Ads expert contact Ahmedabad, Meta Ads expert contact Ahmedabad, PPC consultant contact Ahmedabad, free advertising consultation Ahmedabad, schedule Google Ads demo Ahmedabad, schedule Facebook Ads demo Ahmedabad, schedule Instagram Ads demo Ahmedabad, advertising agency near me Ahmedabad, get advertising help Ahmedabad, advertising support Ahmedabad, advertising questions Ahmedabad, advertising consultation Ahmedabad, Google Ads help Ahmedabad, Facebook Ads help Ahmedabad, Instagram Ads help Ahmedabad, PPC advertising help Ahmedabad, advertising agency phone number Ahmedabad, advertising agency email Ahmedabad, advertising agency address Ahmedabad" />
        <meta property="og:title" content="Contact SOLUSAN - Ahmedabad Digital Marketing Agency | Google Ads & Meta Ads Experts" />
        <meta property="og:description" content="Contact our expert Ahmedabad digital marketing team for Google Ads, Meta Ads, and PPC advertising consultation. Free consultation available for businesses in Ahmedabad." />
        <link rel="canonical" href="https://solusan.com/contact" />
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Ahmedabad" />
      </Helmet>
      <Layout>
        <main id="main-content" className="focus:outline-none" tabIndex="-1">
          <ContactHeroSection />
          <ContactFormSection />
          {/* <ContactInfoSection /> */}
          {/* <OfficeLocationsSection /> */}
        </main>
      </Layout>
    </>
  );
};

export default ContactPage;