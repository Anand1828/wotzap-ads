import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const BenefitsGrid = () => {
  const [hoveredBenefit, setHoveredBenefit] = useState(null);

  const benefits = [
    {
      id: 'seo-marketing',
      title: 'SEO & Search Marketing',
      description: 'Boost your online visibility and drive organic traffic with comprehensive SEO strategies and optimization techniques.',
      icon: 'Search',
      color: 'primary',
      features: [
        'Keyword research & optimization',
        'On-page & technical SEO',
        'Link building strategies',
        'Local SEO optimization'
      ],
      demo: {
        title: 'SEO Campaign Results',
        content: 'Organic Traffic: +340%\nKeyword Rankings: 45+ top 10\nBacklinks: 1,200+\nDomain Authority: +15 points'
      }
    },
    {
      id: 'social-media',
      title: 'Social Media Marketing',
      description: 'Engage your audience across all major platforms with strategic content, paid advertising, and community management.',
      icon: 'Share2',
      color: 'secondary',
      features: [
        'Multi-platform campaigns',
        'Content strategy & creation',
        'Paid social advertising',
        'Community management'
      ],
      demo: {
        title: 'Social Media Performance',
        content: 'Reach: 125K users\nEngagement: 4.8%\nFollowers: +2,500/month\nROI: 3.2x'
      }
    },
    {
      id: 'ppc-advertising',
      title: 'PPC & Paid Advertising',
      description: 'Expert management of Google Ads, Meta (Facebook & Instagram) Ads, LinkedIn Ads, TikTok Ads, and other leading platforms. We create, optimize, and manage high-performing campaigns that drive qualified leads.',
      icon: 'MousePointer',
      color: 'accent',
      features: [
        'Google Ads (Search, Display, Shopping)',
        'Meta Ads (Facebook & Instagram)',
        'LinkedIn, TikTok, Twitter Ads',
        'Conversion optimization & ROI tracking'
      ],
      demo: {
        title: 'Multi-Platform PPC Performance',
        content: 'Google Ads: 450K impressions\nMeta Ads: 125K reach\nLinkedIn: 45K impressions\nTotal Conversions: 456\nCombined ROAS: 4.5x'
      }
    },
    {
      id: 'content-marketing',
      title: 'Content Marketing',
      description: 'Create compelling content that attracts, engages, and converts your target audience into loyal customers.',
      icon: 'FileText',
      color: 'success',
      features: [
        'Content strategy development',
        'Blog & article writing',
        'Video content creation',
        'Content distribution'
      ],
      demo: {
        title: 'Content Performance',
        content: 'Blog Posts: 50+/month\nVideo Views: 125K\nEmail Subscribers: +2,000\nLead Generation: 340/month'
      }
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: {
        bg: 'bg-primary-50',
        border: 'border-primary-200',
        icon: 'text-primary',
        accent: 'bg-primary'
      },
      secondary: {
        bg: 'bg-secondary-50',
        border: 'border-secondary-200',
        icon: 'text-secondary',
        accent: 'bg-secondary'
      },
      accent: {
        bg: 'bg-accent-50',
        border: 'border-accent-200',
        icon: 'text-accent',
        accent: 'bg-accent'
      },
      success: {
        bg: 'bg-success-50',
        border: 'border-success-200',
        icon: 'text-success',
        accent: 'bg-success'
      }
    };
    return colorMap[color];
  };

  return (
    <section id="features" className="py-12 lg:py-20 bg-gradient-to-b from-white via-gray-50/20 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Icon name="Zap" size={16} className="mr-2" />
            Our Core Services
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 leading-tight tracking-tight">
            SOLUSAN Digital Marketing{' '}
            <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-normal">
            As the leading <strong className="text-gray-900 font-semibold">Ahmedabad digital marketing agency</strong>, we offer comprehensive digital marketing services designed to help you create, optimize, and scale your marketing campaigns 
            with professional results across <strong className="text-gray-900 font-semibold">Google Ads, Meta Ads, and all major platforms</strong> for businesses in Ahmedabad.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {benefits.map((benefit) => {
            const colors = getColorClasses(benefit.color);
            const isHovered = hoveredBenefit === benefit.id;
            
            return (
              <div
                key={benefit.id}
                onMouseEnter={() => setHoveredBenefit(benefit.id)}
                onMouseLeave={() => setHoveredBenefit(null)}
                className={`relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer hover:-translate-y-2 ${
                  isHovered 
                    ? `${colors.border} shadow-2xl scale-105` 
                    : 'border-gray-200 shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Icon */}
                <div className={`w-20 h-20 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 shadow-md ${
                  isHovered ? 'scale-110 rotate-3' : ''
                }`}>
                  <Icon name={benefit.icon} size={36} className={colors.icon} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-text-primary mb-3">
                  {benefit.title}
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2 mb-6">
                  {benefit.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Check" size={16} className={colors.icon} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover Demo */}
                {isHovered && (
                  <div className="absolute inset-0 bg-white rounded-2xl p-6 border-2 border-primary shadow-2xl z-10">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 ${colors.accent} rounded-lg flex items-center justify-center`}>
                        <Icon name={benefit.icon} size={24} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-text-primary">{benefit.demo.title}</h4>
                        <div className="text-xs text-text-secondary">Live Demo</div>
                      </div>
                    </div>

                    <div className={`${colors.bg} rounded-lg p-4 mb-4`}>
                      <div className="text-sm text-text-primary whitespace-pre-line font-mono">
                        {benefit.demo.content}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-xs text-success">
                        <Icon name="Play" size={12} />
                        <span>Interactive Demo</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-text-secondary">
                        <Icon name="MousePointer" size={12} />
                        <span>Click to explore</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Hover Indicator */}
                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full transition-all duration-300 ${
                  isHovered ? colors.accent : 'bg-surface'
                }`}></div>
              </div>
            );
          })}
        </div>

        {/* Success Metrics */}
        <div className="mt-12 lg:mt-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 rounded-3xl p-8 lg:p-12 shadow-2xl border-2 border-primary-200">
          <div className="text-center mb-8 lg:mb-12">
            <div className="inline-flex items-center bg-primary text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Award" size={16} className="mr-2" />
              Proven Results
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              Digital Marketing Excellence in Numbers
            </h3>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Real results from real campaigns across Google Ads, Meta Ads, and all major platforms for businesses in Ahmedabad
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Users" size={28} className="text-primary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm font-semibold text-text-primary mb-1">Client Satisfaction</div>
              <div className="text-xs text-text-secondary">Rated 5 stars</div>
            </div>
            <div className="text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="TrendingUp" size={28} className="text-success" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-success mb-2">3x</div>
              <div className="text-sm font-semibold text-text-primary mb-1">Average ROI</div>
              <div className="text-xs text-text-secondary">ROI improvement</div>
            </div>
            <div className="text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="BarChart3" size={28} className="text-accent" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">340%</div>
              <div className="text-sm font-semibold text-text-primary mb-1">Traffic Growth</div>
              <div className="text-xs text-text-secondary">Average increase</div>
            </div>
            <div className="text-center bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name="Zap" size={28} className="text-secondary" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2">24hr</div>
              <div className="text-sm font-semibold text-text-primary mb-1">Quick Start</div>
              <div className="text-xs text-text-secondary">Campaign launch</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsGrid;