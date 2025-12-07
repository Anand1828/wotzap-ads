import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureDetailsSection = ({ activeCategory }) => {
  const detailedFeatures = {
    'google-ads': {
      title: 'Google Ads Excellence',
      subtitle: 'Complete Google Advertising Solutions',
      highlights: [
        {
          icon: 'Search',
          title: 'Keyword Research & Strategy',
          description: 'Our team conducts in-depth keyword research to identify high-value opportunities. We analyze search volume, competition, and intent to build a strategic keyword portfolio that drives qualified organic traffic.',
          benefits: [
            'Competitor keyword gap analysis',
            'Long-tail keyword optimization',
            'Local vs global keyword targeting',
            'Seasonal keyword trends tracking'
          ]
        },
        {
          icon: 'Code',
          title: 'Technical SEO Excellence',
          description: 'We perform comprehensive technical audits to ensure your website meets Google\'s latest standards. Our technical SEO services optimize site speed, mobile responsiveness, crawlability, and indexation.',
          benefits: [
            'Core Web Vitals optimization',
            'Schema markup implementation',
            'XML sitemap & robots.txt optimization',
            'HTTPS & security enhancements'
          ]
        },
        {
          icon: 'Link',
          title: 'Link Building & Authority',
          description: 'Build high-quality backlinks from authoritative domains to boost your domain authority and search rankings. Our white-hat link building strategies ensure sustainable, long-term SEO success.',
          benefits: [
            'Guest posting on high-DA sites',
            'Resource page link building',
            'Broken link building strategies',
            'Digital PR & brand mentions'
          ]
        },
        {
          icon: 'MapPin',
          title: 'Local SEO Dominance',
          description: 'Dominate local search results with comprehensive local SEO optimization. We optimize your Google Business Profile, manage local citations, and implement local schema markup for maximum visibility.',
          benefits: [
            'Google My Business optimization',
            'NAP consistency across directories',
            'Local review management',
            'Geo-targeted content creation'
          ]
        }
      ]
    },
    'meta-ads': {
      title: 'Meta Ads Mastery',
      subtitle: 'Facebook & Instagram Advertising Excellence',
      highlights: [
        {
          icon: 'Share2',
          title: 'Multi-Platform Campaign Management',
          description: 'Manage and optimize campaigns across Facebook, Instagram, LinkedIn, Twitter, TikTok, and Pinterest. Our unified approach ensures consistent branding and maximum reach across all platforms.',
          benefits: [
            'Cross-platform content strategy',
            'Platform-specific optimization',
            'Unified brand messaging',
            'Real-time campaign monitoring'
          ]
        },
        {
          icon: 'FileText',
          title: 'Content Creation & Strategy',
          description: 'Create compelling, engaging content that resonates with your audience. From posts and stories to reels and carousels, we produce high-quality content that drives engagement and conversions.',
          benefits: [
            'Content calendar planning',
            'Visual design & graphics',
            'Video content production',
            'Trend-based content creation'
          ]
        },
        {
          icon: 'Users',
          title: 'Community Management',
          description: 'Build and nurture your online community with active engagement. We respond to comments, messages, and reviews promptly, fostering relationships and building brand loyalty.',
          benefits: [
            '24/7 community monitoring',
            'Engagement rate optimization',
            'Crisis management support',
            'User-generated content campaigns'
          ]
        },
        {
          icon: 'TrendingUp',
          title: 'Social Media Advertising',
          description: 'Run high-performing paid campaigns on Facebook, Instagram, LinkedIn, and other platforms. Our targeting strategies reach the right audience at the right time with the right message.',
          benefits: [
            'Advanced audience targeting',
            'Retargeting campaigns',
            'Lookalike audience creation',
            'Campaign budget optimization'
          ]
        }
      ]
    },
    'multi-platform': {
      title: 'Multi-Platform Advertising',
      subtitle: 'LinkedIn, TikTok, Twitter/X & More',
      highlights: [
        {
          icon: 'Search',
          title: 'Google Ads Management',
          description: 'Expert management of Google Search Ads, Display Network, Shopping Ads, YouTube Ads, and Performance Max campaigns. We optimize for maximum ROI with data-driven strategies and continuous testing.',
          benefits: [
            'Search campaign optimization',
            'Shopping ads management',
            'YouTube video advertising',
            'Performance Max campaigns',
            'Smart bidding strategies',
            'Quality Score improvement'
          ]
        },
        {
          icon: 'Share2',
          title: 'Meta Ads (Facebook & Instagram)',
          description: 'Professional management of Meta advertising platforms including Facebook Ads, Instagram Ads, Messenger Ads, and Meta Advantage+ campaigns. Reach your target audience with precision targeting and compelling creatives.',
          benefits: [
            'Facebook & Instagram ads',
            'Meta Advantage+ campaigns',
            'Messenger & WhatsApp ads',
            'Reels & Stories advertising',
            'Pixel setup & tracking',
            'Custom audience targeting'
          ]
        },
        {
          icon: 'Globe',
          title: 'Multi-Platform Advertising',
          description: 'We manage campaigns across LinkedIn Ads, TikTok Ads, Twitter/X Ads, Snapchat Ads, and other emerging platforms. Our multi-platform approach maximizes reach and diversifies your advertising strategy.',
          benefits: [
            'LinkedIn B2B campaigns',
            'TikTok video advertising',
            'Twitter/X promoted content',
            'Snapchat AR ads',
            'Platform-specific optimization',
            'Unified reporting dashboard'
          ]
        },
        {
          icon: 'Target',
          title: 'Conversion Optimization',
          description: 'Continuously optimize campaigns for better performance and higher conversion rates. We A/B test ad copy, creatives, landing pages, and targeting to maximize your return on ad spend.',
          benefits: [
            'A/B testing & experimentation',
            'Landing page optimization',
            'Conversion tracking setup',
            'ROAS improvement strategies',
            'Attribution modeling',
            'Budget allocation optimization'
          ]
        }
      ]
    },
    'optimization': {
      title: 'Campaign Optimization Excellence',
      subtitle: 'Conversion Optimization & ROAS Improvement',
      highlights: [
        {
          icon: 'FileText',
          title: 'Content Strategy Development',
          description: 'Develop comprehensive content strategies aligned with your business goals and target audience. We create content pillars, editorial calendars, and distribution plans that drive engagement and conversions.',
          benefits: [
            'Content audit & gap analysis',
            'Editorial calendar planning',
            'Content pillar development',
            'Distribution strategy',
            'Content performance tracking',
            'SEO-optimized content planning'
          ]
        },
        {
          icon: 'Edit',
          title: 'Blog & Article Writing',
          description: 'Create high-quality, SEO-optimized blog posts and articles that drive traffic and engagement. Our writers produce original, well-researched content that establishes thought leadership and attracts qualified leads.',
          benefits: [
            'SEO-optimized blog posts',
            'Long-form content creation',
            'Industry research & insights',
            'Case studies & whitepapers',
            'Guest posting opportunities',
            'Content repurposing'
          ]
        },
        {
          icon: 'Video',
          title: 'Video Content Creation',
          description: 'Produce engaging video content for YouTube, social media, and advertising campaigns. From explainer videos to tutorials and testimonials, we create videos that captivate and convert.',
          benefits: [
            'YouTube video production',
            'Social media video content',
            'Video ads creation',
            'Live streaming support',
            'Video SEO optimization',
            'Video analytics & insights'
          ]
        },
        {
          icon: 'Image',
          title: 'Visual Content Design',
          description: 'Create stunning visual content including infographics, images, and graphics that enhance your brand presence. Our design team produces visually appealing content that stands out in crowded feeds.',
          benefits: [
            'Infographic creation',
            'Social media graphics',
            'Branded image templates',
            'Animated graphics & GIFs',
            'Visual content library',
            'Brand consistency maintenance'
          ]
        }
      ]
    }
  };

  const categoryData = detailedFeatures[activeCategory?.id] || detailedFeatures['google-ads'];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Zap" size={16} className="mr-2" />
            Detailed Feature Breakdown
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            {categoryData.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-normal">
            {categoryData.subtitle}
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {categoryData.highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-100 hover:border-primary-300 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Icon & Title */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Icon name={highlight.icon} size={32} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-3 leading-tight">
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-normal">
                    {highlight.description}
                  </p>
                </div>
              </div>

              {/* Benefits List */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="CheckCircle" size={20} className="text-primary flex-shrink-0" />
                  <span className="font-bold text-gray-900 text-sm">Key Benefits:</span>
                </div>
                <ul className="space-y-2.5">
                  {highlight.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="Check" size={12} className="text-primary" />
                      </div>
                      <span className="text-gray-700 font-medium leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureDetailsSection;

