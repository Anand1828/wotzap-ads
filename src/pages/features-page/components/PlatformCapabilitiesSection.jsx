import React from 'react';
import Icon from '../../../components/AppIcon';

const PlatformCapabilitiesSection = () => {
  const platforms = [
    {
      name: 'Google Ads',
      icon: 'Search',
      color: 'blue',
      capabilities: [
        'Search Network Campaigns',
        'Display Network Advertising',
        'Shopping & Product Listing Ads',
        'YouTube Video Advertising',
        'Performance Max Campaigns',
        'Google Local Services Ads',
        'App Promotion Campaigns',
        'Smart Bidding Strategies'
      ],
      metrics: {
        avgROAS: '4.5x',
        avgCTR: '2.8%',
        avgCPC: 'Reduced by 35%'
      }
    },
    {
      name: 'Meta Ads',
      icon: 'Share2',
      color: 'blue',
      capabilities: [
        'Facebook Ads Campaigns',
        'Instagram Ads & Reels',
        'Messenger Advertising',
        'WhatsApp Business Ads',
        'Meta Advantage+ Campaigns',
        'Facebook Marketplace Ads',
        'Instagram Shopping Ads',
        'Audience Network Ads'
      ],
      metrics: {
        avgROAS: '3.2x',
        avgEngagement: '4.8%',
        avgReach: '125K per campaign'
      }
    },
    {
      name: 'LinkedIn Ads',
      icon: 'Building2',
      color: 'blue',
      capabilities: [
        'Sponsored Content',
        'Sponsored Messaging',
        'Dynamic Ads',
        'Lead Gen Forms',
        'Video Ads',
        'Carousel Ads',
        'Document Ads',
        'Event Ads'
      ],
      metrics: {
        avgCTR: '0.6%',
        avgCPC: 'B2B optimized',
        avgLeads: 'High quality'
      }
    },
    {
      name: 'TikTok Ads',
      icon: 'PlayCircle',
      color: 'purple',
      capabilities: [
        'In-Feed Video Ads',
        'Spark Ads',
        'TopView Ads',
        'Brand Takeover',
        'Hashtag Challenges',
        'Branded Effects',
        'Shopping Ads',
        'Performance Campaigns'
      ],
      metrics: {
        avgViews: '150K+',
        avgEngagement: '8.5%',
        avgROAS: '2.8x'
      }
    },
    {
      name: 'Twitter/X Ads',
      icon: 'MessageCircle',
      color: 'blue',
      capabilities: [
        'Promoted Tweets',
        'Promoted Accounts',
        'Promoted Trends',
        'Video Ads',
        'Carousel Ads',
        'Follower Ads',
        'Website Cards',
        'App Cards'
      ],
      metrics: {
        avgEngagement: '3.2%',
        avgReach: '98K',
        avgCPM: 'Competitive rates'
      }
    },
    {
      name: 'Snapchat Ads',
      icon: 'Image',
      color: 'yellow',
      capabilities: [
        'Snap Ads',
        'Collection Ads',
        'Story Ads',
        'AR Lenses',
        'Commercials',
        'Dynamic Product Ads',
        'App Install Ads',
        'Web View Ads'
      ],
      metrics: {
        avgSwipeUp: '5.2%',
        avgViews: '85K',
        avgAge: '18-34'
      }
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        icon: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-700'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        icon: 'text-purple-600',
        badge: 'bg-purple-100 text-purple-700'
      },
      yellow: {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        icon: 'text-yellow-600',
        badge: 'bg-yellow-100 text-yellow-700'
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-white via-primary-50/20 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Globe" size={16} className="mr-2" />
            Platform Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Advertising Platform
            <span className="block text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mt-2">
              Capabilities & Expertise
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-normal">
            We manage campaigns across <strong className="text-gray-900 font-semibold">all major advertising platforms</strong> including Google Ads, Meta Ads, LinkedIn, TikTok, Twitter/X, and Snapchat. 
            Our expertise spans the full spectrum of digital advertising capabilities.
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {platforms.map((platform, index) => {
            const colors = getColorClasses(platform.color);
            return (
              <div
                key={index}
                className={`bg-white rounded-3xl p-8 border-2 ${colors.border} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group`}
              >
                {/* Platform Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon name={platform.icon} size={32} className={colors.icon} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-extrabold text-gray-900 mb-2">{platform.name}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {Object.entries(platform.metrics).slice(0, 2).map(([key, value], idx) => (
                        <span key={idx} className={`${colors.badge} px-2 py-1 rounded-full text-xs font-bold`}>
                          {key === 'avgROAS' ? `ROAS: ${value}` : key === 'avgCTR' ? `CTR: ${value}` : key === 'avgEngagement' ? `Eng: ${value}` : `${value}`}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Capabilities List */}
                <div className="space-y-2.5">
                  <div className="text-sm font-bold text-gray-900 mb-3">Capabilities:</div>
                  <ul className="space-y-2">
                    {platform.capabilities.slice(0, 6).map((capability, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-gray-700">
                        <div className={`w-4 h-4 ${colors.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                          <Icon name="Check" size={10} className={colors.icon} />
                        </div>
                        <span className="font-medium">{capability}</span>
                      </li>
                    ))}
                  </ul>
                  {platform.capabilities.length > 6 && (
                    <div className={`mt-3 inline-block ${colors.badge} px-3 py-1 rounded-full text-xs font-bold`}>
                      +{platform.capabilities.length - 6} more features
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-10 text-white shadow-2xl">
          <Icon name="Zap" size={48} className="mx-auto mb-4 text-yellow-300" />
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
            Ready to Maximize Your Advertising ROI?
          </h3>
          <p className="text-xl mb-6 opacity-90 max-w-2xl mx-auto">
            Let our experts manage your campaigns across all platforms. Get started with a free consultation today.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlatformCapabilitiesSection;







