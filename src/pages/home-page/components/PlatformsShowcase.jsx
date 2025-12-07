import React from 'react';
import Icon from '../../../components/AppIcon';

const PlatformsShowcase = () => {
  const platforms = [
    {
      name: 'Google Ads',
      icon: 'Search',
      description: 'Search, Display, Shopping & YouTube Ads',
      color: 'blue',
      features: ['Search Ads', 'Display Network', 'Shopping Ads', 'YouTube Ads', 'Performance Max']
    },
    {
      name: 'Meta Ads',
      icon: 'Share2',
      description: 'Facebook, Instagram & Messenger Ads',
      color: 'blue',
      features: ['Facebook Ads', 'Instagram Ads', 'Messenger Ads', 'Meta Advantage+', 'Reels Ads']
    },
    {
      name: 'LinkedIn Ads',
      icon: 'Building2',
      description: 'B2B Targeting & Professional Network',
      color: 'blue',
      features: ['Sponsored Content', 'Message Ads', 'Dynamic Ads', 'Lead Gen Forms', 'B2B Targeting']
    },
    {
      name: 'TikTok Ads',
      icon: 'PlayCircle',
      description: 'Short-Form Video Advertising',
      color: 'purple',
      features: ['In-Feed Ads', 'Spark Ads', 'TopView Ads', 'Brand Takeover', 'Hashtag Challenge']
    },
    {
      name: 'Twitter/X Ads',
      icon: 'MessageCircle',
      description: 'Real-Time Engagement Advertising',
      color: 'blue',
      features: ['Promoted Tweets', 'Promoted Accounts', 'Promoted Trends', 'Video Ads', 'Carousel Ads']
    },
    {
      name: 'Snapchat Ads',
      icon: 'Image',
      description: 'Youth-Focused Creative Advertising',
      color: 'yellow',
      features: ['Snap Ads', 'Collection Ads', 'Story Ads', 'AR Lenses', 'Commercials']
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
    <section className="py-16 lg:py-24 bg-gradient-to-br from-white via-blue-50/20 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-purple-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Zap" size={16} className="mr-2" />
            Multi-Platform Advertising Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            We Manage Your Ads Across
            <span className="block text-gradient bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mt-2">
              All Leading Platforms
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-normal">
            From <strong className="text-gray-900 font-semibold">Google Ads</strong> to <strong className="text-gray-900 font-semibold">Meta Ads</strong>, LinkedIn to TikTok - we're experts at managing and optimizing campaigns 
            across all major advertising platforms to maximize your ROI.
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {platforms.map((platform, index) => {
            const colors = getColorClasses(platform.color);
            return (
              <div
                key={index}
                className={`bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 ${colors.border} hover:scale-105 hover:-translate-y-2 relative overflow-hidden group backdrop-blur-sm`}
              >
                {/* Decorative Element */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${colors.bg} rounded-full -mr-12 -mt-12 opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                
                <div className="relative">
                  {/* Platform Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      <Icon name={platform.icon} size={32} className={colors.icon} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">{platform.name}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{platform.description}</p>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 mt-4">
                    {platform.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                        <div className={`${colors.bg} rounded-full p-1 flex-shrink-0`}>
                          <Icon name="Check" size={12} className={colors.icon} />
                        </div>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Badge */}
                  <div className={`mt-6 inline-block ${colors.badge} px-4 py-1.5 rounded-full text-xs font-bold shadow-sm group-hover:shadow-md transition-shadow`}>
                    ✓ Expert Management
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-8 py-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
            <Icon name="CheckCircle" size={22} className="mr-3" />
            <span className="font-bold text-lg">Plus 20+ More Advertising Platforms</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformsShowcase;

