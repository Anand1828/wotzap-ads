import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../landing-page/components/Footer';
import FloatingActionMenu from '../../components/ui/FloatingActionMenu';
import StickyProgressBar from '../../components/ui/StickyProgressBar';
import FeatureNavigation from './components/FeatureNavigation';
import FeatureDemo from './components/FeatureDemo';
import IntegrationShowcase from './components/IntegrationShowcase';
import FeatureDetailsSection from './components/FeatureDetailsSection';
import PlatformCapabilitiesSection from './components/PlatformCapabilitiesSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SupportSection from './components/SupportSection';
import BookDemoForm from '../../components/ui/BookDemoForm';
import Modal from '../../components/ui/Modal';

const FeaturesPage = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [openBookDemoModal, setOpenBookDemoModal] = useState(false);

  const categories = [
    {
      id: 'google-ads',
      name: 'Google Ads',
      icon: 'Search',
      description: 'Search, Display, Shopping, YouTube & Performance Max campaigns'
    },
    {
      id: 'meta-ads',
      name: 'Meta Ads',
      icon: 'Share2',
      description: 'Facebook, Instagram, Messenger & Meta Advantage+ campaigns'
    },
    {
      id: 'multi-platform',
      name: 'Multi-Platform Ads',
      icon: 'Globe',
      description: 'LinkedIn, TikTok, Twitter/X, Snapchat & other platform advertising'
    },
    {
      id: 'optimization',
      name: 'Campaign Optimization',
      icon: 'Target',
      description: 'Conversion optimization, A/B testing & ROI improvement strategies'
    }
  ];

  const features = {
    'google-ads': [
      {
        title: 'Google Search Ads',
        description: '<strong>Expert management of Google Search Network campaigns</strong> to drive qualified traffic and conversions. We optimize for <strong>4.5x average ROAS, 2.8% CTR, and 450K+ monthly impressions</strong>. Our strategies include keyword optimization, ad copy testing, Quality Score improvement, and smart bidding.',
        demoType: 'google-ads',
        interactive: true,
        metrics: {
          impressions: '450K',
          clicks: '12,500',
          ctr: '2.8%',
          conversions: '456',
          roas: '4.5x'
        }
      },
      {
        title: 'Google Display & Shopping Ads',
        description: '<strong>Display Network and Shopping campaigns</strong> to reach customers across Google\'s vast network. We manage product listings, visual display ads, and shopping campaigns that drive <strong>3.2x ROI and 25%+ conversion rate improvements</strong>.',
        demoType: 'google-ads',
        interactive: true,
        metrics: {
          reach: '850K',
          clicks: '18,500',
          conversions: '890',
          roas: '3.8x'
        }
      },
      {
        title: 'YouTube & Performance Max',
        description: '<strong>YouTube video advertising and Performance Max campaigns</strong> for maximum reach and conversions. We create engaging video ads and leverage Google\'s AI-powered Performance Max to achieve <strong>5.2x ROAS and 125K+ video views</strong>.',
        demoType: 'google-ads',
        interactive: true,
        metrics: {
          views: '125K',
          engagement: '8.5%',
          conversions: '1,200',
          roas: '5.2x'
        }
      }
    ],
    'meta-ads': [
      {
        title: 'Facebook Ads Management',
        description: '<strong>Professional Facebook advertising campaigns</strong> with advanced targeting and optimization. We manage News Feed ads, Stories ads, and Messenger ads to achieve <strong>3.2x average ROI, 4.8% engagement rate, and 125K+ monthly reach</strong>.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          reach: '125K',
          engagement: '4.8%',
          clicks: '8,500',
          roi: '3.2x'
        }
      },
      {
        title: 'Instagram Ads & Reels',
        description: '<strong>Instagram advertising including Feed ads, Stories, Reels, and Shopping ads</strong>. We create visually compelling ads that drive <strong>5.5% engagement, 2.8x ROAS, and 98K+ monthly impressions</strong> on Instagram.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          impressions: '98K',
          engagement: '5.5%',
          conversions: '650',
          roas: '2.8x'
        }
      },
      {
        title: 'Meta Advantage+ & Messenger Ads',
        description: '<strong>Meta Advantage+ automated campaigns and Messenger advertising</strong> for maximum performance. We leverage Meta\'s AI-powered tools to achieve <strong>4.2x ROAS and 35% lower cost per acquisition</strong>.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          reach: '150K',
          conversions: '1,100',
          cpa: '-35%',
          roas: '4.2x'
        }
      }
    ],
    'multi-platform': [
      {
        title: 'LinkedIn Advertising',
        description: '<strong>B2B-focused LinkedIn advertising campaigns</strong> including Sponsored Content, Message Ads, and Dynamic Ads. We target professionals and decision-makers to achieve <strong>0.6% CTR, high-quality leads, and 2.5x ROAS</strong> for B2B businesses.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          impressions: '85K',
          ctr: '0.6%',
          leads: '450',
          roas: '2.5x'
        }
      },
      {
        title: 'TikTok & Snapchat Ads',
        description: '<strong>Video-first advertising on TikTok and Snapchat</strong> to reach younger demographics. We create engaging video ads that achieve <strong>8.5% engagement, 150K+ views, and 2.8x ROAS</strong> on these platforms.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          views: '150K',
          engagement: '8.5%',
          conversions: '520',
          roas: '2.8x'
        }
      },
      {
        title: 'Twitter/X & Other Platforms',
        description: '<strong>Twitter/X advertising and emerging platform campaigns</strong> to diversify your advertising strategy. We manage Promoted Tweets, Video Ads, and campaigns on emerging platforms to maximize reach and engagement.',
        demoType: 'social-ads',
        interactive: true,
        metrics: {
          reach: '98K',
          engagement: '3.2%',
          conversions: '380',
          roas: '2.2x'
        }
      }
    ],
    'optimization': [
      {
        title: 'Conversion Rate Optimization',
        description: '<strong>Advanced conversion optimization strategies</strong> to improve campaign performance and ROI. We A/B test landing pages, ad creatives, and targeting to achieve <strong>35%+ conversion rate improvements and 2.5x ROAS increases</strong>.',
        demoType: 'conversion-optimization',
        interactive: true,
        metrics: {
          conversionRate: '+35%',
          roas: '+2.5x',
          cpa: '-28%',
          revenue: '+45%'
        }
      },
      {
        title: 'A/B Testing & Experimentation',
        description: '<strong>Comprehensive A/B testing framework</strong> for ad copy, creatives, landing pages, and targeting. We run systematic experiments to identify winning variations and continuously improve campaign performance.',
        demoType: 'conversion-optimization',
        interactive: true,
        metrics: {
          testsRun: '50+/month',
          winners: '85%',
          improvement: '+22%',
          roas: '+1.8x'
        }
      },
      {
        title: 'Budget Optimization & ROAS Improvement',
        description: '<strong>Strategic budget allocation and ROAS optimization</strong> across all platforms. We analyze performance data to reallocate budgets, optimize bids, and improve overall return on ad spend by <strong>40%+ on average</strong>.',
        demoType: 'conversion-optimization',
        interactive: true,
        metrics: {
          roas: '+40%',
          efficiency: '+32%',
          waste: '-45%',
          revenue: '+55%'
        }
      }
    ]
  };

  useEffect(() => {
    if (categories?.length > 0) {
      setActiveCategory(categories[0]);
    }
  }, []);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  return (
    <>
      <Helmet>
        <title>Features - SOLUSAN | Google Ads Management Features | Meta Ads Features | PPC Advertising Tools | Campaign Optimization Features</title>
        <meta 
          name="description" 
          content="Explore SOLUSAN's comprehensive Google Ads management features, Meta Ads features, and PPC advertising tools. Interactive demos showing Google Ads campaign management, Facebook Ads management, Instagram Ads management, LinkedIn Ads, TikTok Ads, Twitter Ads, Snapchat Ads features. See 4.5x ROAS, campaign optimization tools, conversion tracking, audience targeting, bid management, A/B testing, and performance analytics. Best Google Ads agency features and Meta Ads agency tools." 
        />
        <meta name="keywords" content="Google Ads features, Meta Ads features, Facebook Ads features, Instagram Ads features, PPC advertising features, LinkedIn Ads features, TikTok Ads features, Twitter Ads features, Snapchat Ads features, Google Ads management features, Facebook Ads management features, Instagram Ads management features, PPC campaign features, advertising platform features, Google Ads tools, Meta Ads tools, Facebook Ads tools, Instagram Ads tools, campaign management features, ad optimization features, conversion tracking features, ROI tracking features, audience targeting features, ad creative features, bidding strategies, smart bidding, automated campaigns, Performance Max features, Meta Advantage+ features, advertising analytics, campaign reporting, A/B testing features, landing page optimization, conversion optimization features" />
        <meta property="og:title" content="Features - SOLUSAN Digital Marketing" />
        <meta property="og:description" content="Comprehensive digital marketing services and features for online success" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://solusan.com/features-page" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <Header openBookDemoModal={() => setOpenBookDemoModal(true)} />
        
        {/* Progress Indicator */}
        <StickyProgressBar />
        
        {/* Main Content */}
        <main className="">
          {/* Hero Section */}
          <section className="py-12 lg:py-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="text-center">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-600 rounded-2xl flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform">
                    <Icon name="BarChart2" size={40} className="text-white" />
                  </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                  Powerful Digital Marketing
                  <span className="block text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
                    Features & Services
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed font-normal">
                  Explore SOLUSAN's comprehensive digital marketing services through interactive demonstrations and <strong className="text-gray-900 font-semibold">detailed explanations</strong>. 
                  See how each service can transform your online presence and drive business growth with <strong className="text-gray-900 font-semibold">Google Ads, Meta Ads, and multi-platform expertise</strong>.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button 
                    variant="primary" 
                    size="lg"
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
                    onClick={() => setOpenBookDemoModal(true)}
                  >
                    Get Started Free
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    iconName="Play"
                    iconPosition="left"
                    onClick={() => setOpenBookDemoModal(true)}
                  >
                    Watch Demo
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Categories Navigation */}
          <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <FeatureNavigation 
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          </section>

          {/* Feature Demos */}
          <section className="py-12 lg:py-16 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Icon name={activeCategory?.icon} size={16} className="mr-2" />
                  {activeCategory?.name}
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
                  {activeCategory?.name} Features
                </h2>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
                  {activeCategory?.description}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {features[activeCategory?.id]?.map((feature, index) => (
                  <FeatureDemo
                    key={index}
                    title={feature.title}
                    description={feature.description}
                    demoType={feature.demoType}
                    interactive={feature.interactive}
                    metrics={feature.metrics}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Feature Details Section */}
          <FeatureDetailsSection activeCategory={activeCategory} />

          {/* Platform Capabilities Section */}
          <PlatformCapabilitiesSection />

          {/* Implementation Timeline */}
          <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-gray-50/30 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
                  Campaign Implementation Timeline
                </h2>
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
                  Get your digital marketing campaigns up and running quickly with our <strong className="text-gray-900 font-semibold">streamlined process</strong> designed for fast results
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon name="Search" size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Week 1-2</h3>
                  <p className="text-sm text-text-secondary">SEO audit, keyword research, and strategy development</p>
                </div>
                
                <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon name="Share2" size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Week 2-3</h3>
                  <p className="text-sm text-text-secondary">Social media setup and content calendar creation</p>
                </div>
                
                <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon name="MousePointer" size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Week 3-4</h3>
                  <p className="text-sm text-text-secondary">PPC campaign launch and optimization</p>
                </div>
                
                <div className="text-center bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-gradient-to-br from-success to-success-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon name="TrendingUp" size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">Month 2+</h3>
                  <p className="text-sm text-text-secondary">Ongoing optimization and performance tracking</p>
                </div>
              </div>
            </div>
          </section>

          {/* Integration Showcase */}
          <section className="py-10 bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <IntegrationShowcase />
            </div>
          </section>

       {/* Additional Features Grid */}
       <div className="py-10 max-w-7xl mx-auto px-6 lg:px-8">
       <div className="mt-16 bg-white rounded-2xl shadow-card p-8 border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Choose SOLUSAN Digital Marketing
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 border border-primary-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Icon name="BarChart2" size={32} className="text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Data-Driven</h4>
              <p className="text-sm text-gray-600">Analytics and insights for informed decisions</p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6 border border-secondary-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Icon name="Target" size={32} className="text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Results-Focused</h4>
              <p className="text-sm text-gray-600">ROI-driven strategies and campaigns</p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-accent-50 to-white rounded-xl p-6 border border-accent-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Icon name="Zap" size={32} className="text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Fast Results</h4>
              <p className="text-sm text-gray-600">See improvements in weeks, not months</p>
            </div>
            
            <div className="text-center bg-gradient-to-br from-success-50 to-white rounded-xl p-6 border border-success-100 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-success rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                <Icon name="Users" size={32} className="text-white" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
              <p className="text-sm text-gray-600">Certified digital marketing professionals</p>
            </div>
          </div>
        </div>
</div>
          {/* CTA Section */}
         <SupportSection/>
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Action Menu */}
        <FloatingActionMenu />
        {/* Book Demo Modal */}
        <Modal isOpen={openBookDemoModal} onClose={() => setOpenBookDemoModal(false)}>
          <BookDemoForm onSuccess={() => setOpenBookDemoModal(false)} />
        </Modal>
      </div>
    </>
  );
};

export default FeaturesPage;