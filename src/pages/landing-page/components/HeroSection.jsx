import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const HeroSection = ({ openBookDemoModal }) => {
  const [businessCount, setBusinessCount] = useState(5000);

  useEffect(() => {
    const interval = setInterval(() => {
      setBusinessCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-[85vh] lg:min-h-[90vh] bg-gradient-to-br from-primary-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 lg:pt-20 lg:pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[75vh] lg:min-h-[80vh]">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border border-primary-200 mb-4">
              <Icon name="Shield" size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-primary">Premier Ahmedabad Digital Marketing Agency</span>
            </div>

            {/* Platform Highlights */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="text-sm text-text-secondary">Trusted Partner for:</span>
              <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                <Icon name="Search" size={14} className="mr-1" />
                Google Ads
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold">
                <Icon name="Share2" size={14} className="mr-1" />
                Meta Ads
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold">
                <Icon name="Zap" size={14} className="mr-1" />
                + More Platforms
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
              Grow Your Business Digitally
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
                Google Ads, Meta Ads & Website Development Services
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 mb-6 max-w-2xl leading-relaxed font-normal">
              SOLUSAN is a leading <strong className="text-gray-900 font-semibold">digital marketing and Google Ads agency in Ahmedabad</strong>. 
              We help businesses grow faster through high-performing <strong className="text-gray-900 font-semibold">Google Ads</strong>, 
              <strong className="text-gray-900 font-semibold"> Meta Ads (Facebook & Instagram)</strong>, 
              <strong className="text-gray-900 font-semibold"> LinkedIn Ads</strong> and <strong className="text-gray-900 font-semibold">PPC campaigns</strong>.
              <br className="hidden sm:block" />
              <br className="hidden sm:block" />
              With data-driven strategies, conversion tracking, and ROI optimization, our clients achieve an 
              average <strong className="text-gray-900 font-semibold">4.5x Return on Ad Spend</strong>. 
              Trusted by 5,000+ brands across India and globally for professional campaign management, ROI optimization, and conversion tracking.
            </p>

            {/* CTA Buttons */}
            {/* <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button
                variant="primary"
                size="lg"
                iconName="Zap"
                iconPosition="left"
                className="shadow-cta text-lg px-8 py-4"
                onClick={openBookDemoModal}
              >
                Demo Free
              </Button>
            </div> */}

            {/* Trust Counter */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} className="text-primary" />
                <span className="font-semibold text-text-primary">{businessCount.toLocaleString()}+</span>
                <span>businesses trust us</span>
              </div>
              <div className="w-1 h-1 bg-text-secondary rounded-full"></div>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Icon key={star} name="Star" size={16} className="text-accent fill-current" />
                ))}
                <span className="ml-1 font-semibold">4.9/5</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon name="BarChart2" size={24} />
                  <span className="font-semibold">SOLUSAN Marketing Dashboard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">Live</span>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-success-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-success-600 font-medium">Website Traffic</span>
                      <Icon name="TrendingUp" size={16} className="text-success-600" />
                    </div>
                    <div className="text-2xl font-bold text-success-700">45.2K</div>
                    <div className="text-xs text-success-600">+28% this month</div>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary-600 font-medium">Conversion Rate</span>
                      <Icon name="Target" size={16} className="text-primary-600" />
                    </div>
                    <div className="text-2xl font-bold text-primary-700">3.2%</div>
                    <div className="text-xs text-primary-600">+15% improvement</div>
                  </div>
                </div>

                {/* Active Campaigns */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <Icon name="Search" size={16} className="text-white" />
                    </div>
                    <div className="flex-1 bg-blue-50 rounded-lg p-3">
                      <div className="text-sm font-medium text-text-primary mb-1">Google Ads Campaign 🚀</div>
                      <div className="text-xs text-text-secondary">450K impressions, 12.5K clicks. ROAS: 4.5x</div>
                      <div className="text-xs text-success-600 mt-1">✓ Active • Performing</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Icon name="Share2" size={16} className="text-white" />
                    </div>
                    <div className="flex-1 bg-blue-50 rounded-lg p-3">
                      <div className="text-sm font-medium text-text-primary mb-1">Meta Ads (Facebook & Instagram)</div>
                      <div className="text-xs text-text-secondary">125K reach, 4.8% engagement. ROAS: 3.2x</div>
                      <div className="text-xs text-success-600 mt-1">✓ Active • Optimizing</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-full px-3 py-1 text-sm font-semibold shadow-lg animate-bounce-subtle">
              3x ROI
            </div>
            <div className="absolute -bottom-4 -left-4 bg-success text-success-foreground rounded-full px-3 py-1 text-sm font-semibold shadow-lg">
              +45% Growth
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;