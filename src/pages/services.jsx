import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Icon from '../components/AppIcon';

const digitalMarketingServices = [
  {
    icon: 'BarChart2',
    title: 'Search Engine Optimization (SEO)',
    description: 'Boost your online visibility and drive organic traffic with our comprehensive SEO strategies and optimization techniques.',
    features: [
      'Keyword Research & Analysis',
      'On-Page SEO Optimization',
      'Technical SEO Audits',
      'Link Building Strategies',
      'Local SEO & Google My Business',
      'SEO Content Writing',
      'Competitor Analysis',
      'Rank Tracking & Reporting'
    ],
    color: 'primary'
  },
  {
    icon: 'MousePointer',
    title: 'Pay-Per-Click (PPC) Advertising',
    description: 'Maximize ROI with expert management of Google Ads, Meta (Facebook & Instagram) Ads, LinkedIn Ads, TikTok Ads, and other leading advertising platforms.',
    features: [
      'Google Ads (Search, Display, Shopping, YouTube)',
      'Meta Ads (Facebook & Instagram)',
      'LinkedIn Advertising',
      'TikTok & Snapchat Ads',
      'Twitter/X Advertising',
      'Campaign Strategy & Setup',
      'A/B Testing & Optimization',
      'Conversion Tracking & ROI Analysis'
    ],
    color: 'secondary'
  },
  {
    icon: 'Search',
    title: 'Google Ads Management',
    description: 'Expert Google Ads management to drive qualified traffic, increase conversions, and maximize ROI across Search, Display, Shopping, and YouTube campaigns.',
    features: [
      'Google Search Ads Campaigns',
      'Google Display Network Ads',
      'Google Shopping Ads (Product Listings)',
      'YouTube Video Advertising',
      'Google Performance Max Campaigns',
      'Local Search Campaigns',
      'Keyword Research & Bid Management',
      'Ad Extensions & Optimization',
      'Quality Score Improvement',
      'Conversion Tracking Setup',
      'Audience Targeting & Remarketing',
      'Monthly Performance Reports'
    ],
    color: 'primary'
  },
  {
    icon: 'Share2',
    title: 'Meta Ads Management',
    description: 'Comprehensive Meta Ads (Facebook & Instagram) management to reach your target audience, drive engagement, and generate leads and sales.',
    features: [
      'Facebook Ads Campaigns',
      'Instagram Ads Management',
      'Facebook & Instagram Reels Ads',
      'Meta Advantage+ Campaigns',
      'Messenger Ads',
      'WhatsApp Business Ads',
      'Video Ad Creation & Optimization',
      'Carousel & Collection Ads',
      'Audience Targeting & Custom Audiences',
      'Lookalike Audience Creation',
      'Pixel Setup & Event Tracking',
      'Campaign Performance Optimization'
    ],
    color: 'secondary'
  },
  {
    icon: 'TrendingUp',
    title: 'Social Media Marketing',
    description: 'Engage your audience across all major platforms with strategic content, paid advertising, and community management.',
    features: [
      'Content Strategy & Planning',
      'Multi-Platform Management',
      'Community Management',
      'Paid Social Advertising',
      'Influencer Partnerships',
      'Social Media Analytics',
      'Crisis Management',
      'Brand Reputation Management'
    ],
    color: 'primary'
  },
  {
    icon: 'FileText',
    title: 'Content Marketing',
    description: 'Create compelling content that attracts, engages, and converts your target audience into loyal customers.',
    features: [
      'Content Strategy Development',
      'Blog & Article Writing',
      'Infographics & Visual Content',
      'Video Content Creation',
      'Content Distribution',
      'Content Calendar Planning',
      'SEO-Optimized Content',
      'Content Performance Analysis'
    ],
    color: 'accent'
  },
  {
    icon: 'Mail',
    title: 'Email Marketing',
    description: 'Build lasting relationships through personalized email campaigns, automation, and segmentation strategies.',
    features: [
      'Email Campaign Design',
      'Automated Drip Campaigns',
      'Segmentation & Personalization',
      'A/B Testing',
      'Email Automation Workflows',
      'Newsletter Management',
      'Performance Analytics',
      'List Growth Strategies'
    ],
    color: 'primary'
  },
  {
    icon: 'Video',
    title: 'Video Marketing',
    description: 'Leverage the power of video with engaging content for YouTube, social media, and advertising campaigns.',
    features: [
      'Video Production',
      'YouTube Channel Management',
      'Social Media Video Content',
      'Video SEO Optimization',
      'Live Streaming',
      'Video Advertising',
      'Video Analytics',
      'Animated Video Creation'
    ],
    color: 'secondary'
  },
  {
    icon: 'Users',
    title: 'Influencer Marketing',
    description: 'Partner with influencers to expand your reach and build authentic connections with your target audience.',
    features: [
      'Influencer Identification',
      'Campaign Strategy',
      'Outreach & Negotiation',
      'Campaign Management',
      'Content Collaboration',
      'Performance Tracking',
      'ROI Measurement',
      'Long-term Partnerships'
    ],
    color: 'primary'
  },
  {
    icon: 'Target',
    title: 'Marketing Automation',
    description: 'Streamline your marketing efforts with automated workflows, lead nurturing, and customer journey optimization.',
    features: [
      'Marketing Automation Setup',
      'Lead Nurturing Campaigns',
      'Customer Journey Mapping',
      'Marketing Funnel Creation',
      'Trigger-Based Automation',
      'Lead Scoring Systems',
      'CRM Integration',
      'Performance Optimization'
    ],
    color: 'accent'
  },
  {
    icon: 'LineChart',
    title: 'Analytics & Reporting',
    description: 'Track performance with detailed analytics, insights, and data-driven recommendations for continuous improvement.',
    features: [
      'Google Analytics Setup',
      'Custom Dashboard Creation',
      'Multi-Channel Attribution',
      'Conversion Tracking',
      'Performance Reports',
      'Data Analysis & Insights',
      'ROI Calculation',
      'Strategic Recommendations'
    ],
    color: 'primary'
  },
  {
    icon: 'ShoppingCart',
    title: 'E-commerce Marketing',
    description: 'Drive sales and conversions with specialized e-commerce marketing strategies and platform optimization.',
    features: [
      'E-commerce SEO',
      'Product Listing Optimization',
      'Shopping Campaign Management',
      'Retargeting Campaigns',
      'Abandoned Cart Recovery',
      'Amazon & Marketplace Optimization',
      'Conversion Rate Optimization',
      'E-commerce Analytics'
    ],
    color: 'secondary'
  },
  {
    icon: 'Volume2',
    title: 'Brand Management',
    description: 'Build and maintain a strong brand presence across all channels with consistent messaging and visual identity.',
    features: [
      'Brand Strategy Development',
      'Brand Identity Design',
      'Brand Guidelines Creation',
      'Brand Monitoring',
      'Reputation Management',
      'Brand Messaging',
      'Visual Identity Management',
      'Brand Performance Tracking'
    ],
    color: 'primary'
  },
  {
    icon: 'MapPin',
    title: 'Local Marketing',
    description: 'Dominate local search results and attract nearby customers with targeted local marketing strategies.',
    features: [
      'Local SEO Optimization',
      'Google My Business Management',
      'Local Directory Listings',
      'Local Content Marketing',
      'Geotargeted Advertising',
      'Local Review Management',
      'Location-Based Campaigns',
      'Local Analytics & Reporting'
    ],
    color: 'accent'
  }
];

const webDevelopmentServices = [
  {
    icon: 'Globe',
    title: 'Website Development',
    description: 'Create stunning, responsive websites that provide exceptional user experiences and drive conversions.',
    features: [
      'Responsive Web Design',
      'Custom Website Development',
      'WordPress Development',
      'E-commerce Websites',
      'Landing Pages',
      'Portfolio Websites',
      'Corporate Websites',
      'Website Maintenance'
    ],
    color: 'primary'
  },
  {
    icon: 'ShoppingBag',
    title: 'E-commerce Solutions',
    description: 'Develop powerful online stores with secure payment gateways, inventory management, and seamless shopping experiences.',
    features: [
      'WooCommerce Development',
      'Shopify Store Development',
      'Magento Development',
      'Custom E-commerce Platforms',
      'Payment Gateway Integration',
      'Inventory Management',
      'Order Management System',
      'Multi-vendor Marketplace'
    ],
    color: 'primary'
  },
  {
    icon: 'Code',
    title: 'Custom Web Applications',
    description: 'Build tailored web applications that solve your unique business challenges and streamline operations.',
    features: [
      'Custom Web App Development',
      'React & Next.js Development',
      'Node.js Backend Development',
      'API Development',
      'Database Design',
      'Third-Party Integrations',
      'Cloud Deployment',
      'Scalable Architecture'
    ],
    color: 'accent'
  },
  {
    icon: 'RefreshCw',
    title: 'Website Redesign',
    description: 'Transform your existing website with modern design, improved functionality, and enhanced user experience.',
    features: [
      'Website Audit & Analysis',
      'UI/UX Redesign',
      'Performance Optimization',
      'Mobile Responsiveness',
      'Content Restructuring',
      'SEO Improvements',
      'Conversion Optimization',
      'Modern Design Implementation'
    ],
    color: 'primary'
  },
  {
    icon: 'Zap',
    title: 'Progressive Web Apps (PWA)',
    description: 'Create fast, app-like web experiences that work offline and provide native app functionality.',
    features: [
      'PWA Development',
      'Offline Functionality',
      'Push Notifications',
      'App-like Experience',
      'Fast Loading Times',
      'Installable Web Apps',
      'Service Worker Implementation',
      'Mobile-First Design'
    ],
    color: 'secondary'
  },
  {
    icon: 'Settings',
    title: 'CMS Development',
    description: 'Custom content management systems that make it easy to update and manage your website content.',
    features: [
      'WordPress Customization',
      'Custom CMS Development',
      'Content Management Setup',
      'User Role Management',
      'Multi-site Management',
      'Headless CMS Setup',
      'API Integration',
      'Content Migration'
    ],
    color: 'primary'
  },
  {
    icon: 'Shield',
    title: 'API Integration',
    description: 'Seamlessly connect your website with third-party services, payment gateways, and business tools.',
    features: [
      'RESTful API Development',
      'Third-Party API Integration',
      'Payment Gateway Integration',
      'CRM Integration',
      'Marketing Tool Integration',
      'Social Media API Integration',
      'E-commerce API Integration',
      'Custom API Development'
    ],
    color: 'accent'
  },
  {
    icon: 'Wrench',
    title: 'Website Maintenance',
    description: 'Keep your website secure, updated, and performing optimally with ongoing maintenance and support.',
    features: [
      'Regular Updates & Patches',
      'Security Monitoring',
      'Backup & Recovery',
      'Performance Monitoring',
      'Bug Fixes',
      'Content Updates',
      'Plugin Management',
      '24/7 Support'
    ],
    color: 'primary'
  },
  {
    icon: 'Search',
    title: 'Technical SEO',
    description: 'Optimize your website\'s technical foundation for better search engine rankings and performance.',
    features: [
      'Site Speed Optimization',
      'Mobile-First Indexing',
      'Schema Markup',
      'XML Sitemap Creation',
      'Robots.txt Optimization',
      'HTTPS & SSL Setup',
      'Core Web Vitals Optimization',
      'Technical SEO Audits'
    ],
    color: 'secondary'
  },
  {
    icon: 'Activity',
    title: 'Performance Optimization',
    description: 'Speed up your website with advanced optimization techniques for better user experience and SEO.',
    features: [
      'Page Speed Optimization',
      'Image Optimization',
      'Code Minification',
      'Caching Implementation',
      'CDN Setup',
      'Database Optimization',
      'Server Optimization',
      'Performance Monitoring'
    ],
    color: 'primary'
  },
  {
    icon: 'Lock',
    title: 'Security & SSL',
    description: 'Protect your website and customer data with robust security measures and SSL certificates.',
    features: [
      'SSL Certificate Installation',
      'Security Audits',
      'Malware Removal',
      'Firewall Setup',
      'DDoS Protection',
      'Regular Security Updates',
      'Data Encryption',
      'Security Monitoring'
    ],
    color: 'accent'
  }
];

const getColorClasses = (color) => {
  const colorMap = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'text-primary',
      border: 'border-primary-200',
      badge: 'bg-primary-100 text-primary-700'
    },
    secondary: {
      bg: 'bg-secondary-50',
      icon: 'text-secondary',
      border: 'border-secondary-200',
      badge: 'bg-secondary-100 text-secondary-700'
    },
    accent: {
      bg: 'bg-accent-50',
      icon: 'text-accent',
      border: 'border-accent-200',
      badge: 'bg-accent-100 text-accent-700'
    }
  };
  return colorMap[color] || colorMap.primary;
};

const Services = () => {
  return (
    <Layout>
      <Helmet>
        <title>Ahmedabad Digital Marketing Services | SOLUSAN - #1 Google Ads & Meta Ads Agency | PPC Services</title>
        <meta 
          name="description" 
          content="SOLUSAN is the leading Ahmedabad digital marketing agency and #1 Google Ads management agency. Best Meta Ads (Facebook & Instagram) agency in Ahmedabad with 4.5x average ROAS. Comprehensive services include Google Ads management, Facebook Ads management, Instagram Ads management, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads, YouTube Ads, SEO, social media marketing, content marketing, and web development in Ahmedabad. Get started with professional advertising services today." 
        />
        <meta name="keywords" content="Ahmedabad digital marketing services, digital marketing services Ahmedabad, Google Ads management services Ahmedabad, Meta Ads management Ahmedabad, Facebook Ads services Ahmedabad, Instagram Ads services Ahmedabad, PPC advertising services Ahmedabad, LinkedIn Ads management Ahmedabad, TikTok Ads management Ahmedabad, Twitter Ads Ahmedabad, Snapchat Ads Ahmedabad, Google Ads expert Ahmedabad, Facebook Ads expert Ahmedabad, Instagram Ads expert Ahmedabad, PPC management services Ahmedabad, Google Ads optimization Ahmedabad, Facebook Ads optimization Ahmedabad, Instagram Ads optimization Ahmedabad, advertising campaign management Ahmedabad, ad campaign optimization Ahmedabad, ROI optimization services Ahmedabad, conversion optimization Ahmedabad, Google Ads consultant Ahmedabad, Meta Ads consultant Ahmedabad, PPC consultant Ahmedabad, best Google Ads agency Ahmedabad, best Facebook Ads agency Ahmedabad, best Instagram Ads agency Ahmedabad, best PPC agency Ahmedabad, professional advertising services Ahmedabad, affordable advertising agency Ahmedabad, Google Ads pricing Ahmedabad, Facebook Ads pricing Ahmedabad, Instagram Ads pricing Ahmedabad, PPC advertising costs Ahmedabad, advertising services near me Ahmedabad, digital advertising agency Ahmedabad, online advertising services Ahmedabad, paid advertising management Ahmedabad, social media advertising Ahmedabad, YouTube Ads management Ahmedabad, Google Shopping Ads Ahmedabad, Google Display Ads Ahmedabad, Performance Max campaigns Ahmedabad, Meta Advantage+ campaigns Ahmedabad, Messenger Ads Ahmedabad, WhatsApp Business Ads Ahmedabad" />
        <link rel="canonical" href="https://solusan.com/services" />
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Ahmedabad" />
        
        {/* Structured Data for Services */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Digital Marketing Services",
            "provider": {
              "@type": "Organization",
              "name": "SOLUSAN",
              "url": "https://solusan.com"
            },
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
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Digital Marketing Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Google Ads Management",
                    "description": "Expert Google Ads management services including Search, Display, Shopping, YouTube, and Performance Max campaigns with 4.5x average ROAS"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Meta Ads Management",
                    "description": "Professional Meta Ads management for Facebook, Instagram, Messenger, and Meta Advantage+ campaigns"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "PPC Advertising",
                    "description": "Comprehensive PPC advertising services across Google Ads, Meta Ads, LinkedIn, TikTok, Twitter, and Snapchat"
                  }
                }
              ]
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-white via-gray-50/50 to-white">
        {/* Hero Section */}
        <section className="relative py-12 lg:py-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-primary text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Zap" size={16} className="mr-2" />
                Complete Digital Solutions
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                Ahmedabad Digital Marketing Agency
                <span className="block text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
                  #1 Google Ads & Meta Ads Agency | Professional PPC Services | 4.5x ROAS
                </span>
        </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8 font-normal">
                SOLUSAN is the leading <strong className="text-gray-900 font-semibold">Ahmedabad digital marketing agency</strong> offering expert <strong className="text-gray-900 font-semibold">Google Ads management</strong>, <strong className="text-gray-900 font-semibold">Meta Ads (Facebook & Instagram) services</strong>, LinkedIn Ads, TikTok Ads, and multi-platform PPC advertising in Ahmedabad. 
                Professional advertising services with 4.5x average ROAS. Get <strong className="text-gray-900 font-semibold">Google Ads, Facebook Ads, Instagram Ads management</strong> along with comprehensive web development services in Ahmedabad.
        </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
                <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
                  <Icon name="CheckCircle" size={16} className="text-green-500 mr-2" />
                  14+ Digital Marketing Services
                </span>
                <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
                  <Icon name="CheckCircle" size={16} className="text-green-500 mr-2" />
                  11+ Web Development Services
                </span>
                <span className="inline-flex items-center px-4 py-2 bg-white rounded-full shadow-sm border border-gray-200">
                  <Icon name="CheckCircle" size={16} className="text-green-500 mr-2" />
                  Expert Team
                </span>
              </div>
            </div>
      </div>
        </section>

      {/* Digital Marketing Services */}
        <section className="py-12 lg:py-16 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="TrendingUp" size={16} className="mr-2" />
                Digital Marketing Excellence
          </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                Google Ads & Meta Ads Management in Ahmedabad
                <span className="block text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
                  Professional Advertising Services | Ahmedabad Digital Marketing Agency
                </span>
          </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-normal">
                As the leading <strong className="text-gray-900 font-semibold">Ahmedabad digital marketing agency</strong>, we offer expert <strong className="text-gray-900 font-semibold">Google Ads management</strong> (Search, Display, Shopping, YouTube, Performance Max) and <strong className="text-gray-900 font-semibold">Meta Ads management</strong> (Facebook, Instagram, Messenger, Meta Advantage+) in Ahmedabad. 
                We also manage campaigns across <strong className="text-gray-900 font-semibold">LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads</strong>, and other leading platforms to maximize your ROI with 4.5x average ROAS.
          </p>
        </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {digitalMarketingServices.map((service, index) => {
                const colors = getColorClasses(service.color);
                return (
            <div 
                    key={index}
                    className="group bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-primary-300 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
                    {/* Icon */}
                    <div className={`w-20 h-20 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon name={service.icon} size={36} className={colors.icon} />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                    {/* Features */}
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-gray-700 mb-3">Key Features:</div>
                      <ul className="space-y-2">
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <Icon name="Check" size={16} className={`${colors.icon} flex-shrink-0 mt-0.5`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      {service.features.length > 4 && (
                        <div className={`mt-3 inline-block ${colors.badge} px-3 py-1 rounded-full text-xs font-semibold`}>
                          +{service.features.length - 4} more features
                        </div>
                      )}
                    </div>

                    {/* Hover Badge */}
                    <div className="mt-6 pt-6 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center text-sm font-semibold text-primary">
                        <span>Learn More</span>
                        <Icon name="ArrowRight" size={16} className="ml-2" />
                      </div>
              </div>
            </div>
                );
              })}
        </div>
      </div>
        </section>

      {/* Web Development Services */}
        <section className="py-12 lg:py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-48 h-48 bg-primary rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center bg-secondary-50 text-secondary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Code" size={16} className="mr-2" />
                Web Development Excellence
          </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Web Development
                <span className="block text-gradient bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent mt-2">
                  Services
                </span>
          </h2>
              <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                From responsive websites to custom web applications, e-commerce solutions, and mobile apps. 
                We build modern, scalable, and high-performance digital solutions.
          </p>
        </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {webDevelopmentServices.map((service, index) => {
                const colors = getColorClasses(service.color);
                return (
            <div 
                    key={index}
                    className="group bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-secondary-300 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
                    {/* Icon */}
                    <div className={`w-20 h-20 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon name={service.icon} size={36} className={colors.icon} />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                    {/* Features */}
                    <div className="space-y-3">
                      <div className="text-sm font-semibold text-gray-700 mb-3">Key Features:</div>
                      <ul className="space-y-2">
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <Icon name="Check" size={16} className={`${colors.icon} flex-shrink-0 mt-0.5`} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      {service.features.length > 4 && (
                        <div className={`mt-3 inline-block ${colors.badge} px-3 py-1 rounded-full text-xs font-semibold`}>
                          +{service.features.length - 4} more features
                        </div>
                      )}
                    </div>

                    {/* Hover Badge */}
                    <div className="mt-6 pt-6 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center text-sm font-semibold text-secondary">
                        <span>Learn More</span>
                        <Icon name="ArrowRight" size={16} className="ml-2" />
                      </div>
              </div>
            </div>
                );
              })}
        </div>
      </div>
        </section>

    

      {/* CTA Section */}
        <section className="py-12 lg:py-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-12 lg:p-16 text-white text-center shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
              </div>

              <div className="relative">
                <div className="inline-flex items-center bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Icon name="Zap" size={16} className="mr-2" />
                  Get Started Today
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Digital Presence?
        </h3>
                <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
                  Let's discuss how SOLUSAN's comprehensive digital marketing and web development services 
                  can help your business achieve its goals. Specializing in <strong>Google Ads</strong> and <strong>Meta Ads</strong> management, along with custom websites - we've got you covered.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Get Started Today
            <Icon name="ArrowRight" size={20} className="ml-2" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-primary-600 transition-all duration-300"
          >
            Request a Quote
                    <Icon name="Mail" size={20} className="ml-2" />
                  </Link>
                </div>

                {/* Trust Indicators */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Icon name="CheckCircle" size={18} className="text-green-300" />
                    <span className="opacity-90">Free Consultation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="CheckCircle" size={18} className="text-green-300" />
                    <span className="opacity-90">No Hidden Fees</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="CheckCircle" size={18} className="text-green-300" />
                    <span className="opacity-90">Expert Team</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="CheckCircle" size={18} className="text-green-300" />
                    <span className="opacity-90">Results Guaranteed</span>
                  </div>
                </div>
        </div>
      </div>
    </div>
  </section>
      </div>
    </Layout>
);
};

export default Services; 
