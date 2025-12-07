import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SolutionSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState('google-ads');
  const [campaignGrowth, setCampaignGrowth] = useState(0);
  const [roi, setRoi] = useState(0);

  const solutions = [
    { 
      id: 'google-ads', 
      label: 'Google Ads', 
      icon: 'Search',
      description: 'Search, Display, Shopping & YouTube',
      color: 'blue',
      metrics: { growth: 340, roi: 4.5, traffic: '125K', conversions: '2.8K' }
    },
    { 
      id: 'meta-ads', 
      label: 'Meta Ads', 
      icon: 'Share2',
      description: 'Facebook & Instagram Advertising',
      color: 'blue',
      metrics: { growth: 285, roi: 3.2, traffic: '98K', conversions: '1.9K' }
    },
    { 
      id: 'multi-platform', 
      label: 'Multi-Platform', 
      icon: 'Globe',
      description: 'All Platforms Combined',
      color: 'purple',
      metrics: { growth: 450, roi: 4.8, traffic: '250K', conversions: '5.2K' }
    },
    { 
      id: 'seo-content', 
      label: 'SEO & Content', 
      icon: 'TrendingUp',
      description: 'Organic Growth Strategy',
      color: 'green',
      metrics: { growth: 180, roi: 2.5, traffic: '85K', conversions: '1.2K' }
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate metrics
          const selected = solutions.find(s => s.id === selectedSolution);
          if (selected) {
            const growthTimer = setInterval(() => {
              setCampaignGrowth(prev => {
                if (prev < selected.metrics.growth) return prev + 10;
                clearInterval(growthTimer);
                return selected.metrics.growth;
              });
            }, 30);
            
            const roiTimer = setInterval(() => {
              setRoi(prev => {
                if (prev < selected.metrics.roi) return prev + 0.1;
                clearInterval(roiTimer);
                return selected.metrics.roi;
              });
            }, 50);
          }
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('solution-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [selectedSolution]);

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-500',
        icon: 'text-blue-600',
        badge: 'bg-blue-100 text-blue-700',
        gradient: 'from-blue-500 to-blue-600'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-500',
        icon: 'text-purple-600',
        badge: 'bg-purple-100 text-purple-700',
        gradient: 'from-purple-500 to-purple-600'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-500',
        icon: 'text-green-600',
        badge: 'bg-green-100 text-green-700',
        gradient: 'from-green-500 to-green-600'
      }
    };
    return colorMap[color] || colorMap.blue;
  };

  const selectedSolutionData = solutions.find(s => s.id === selectedSolution);
  const colors = selectedSolutionData ? getColorClasses(selectedSolutionData.color) : getColorClasses('blue');

  return (
    <section id="solution-section" className="py-12 lg:py-20 bg-gradient-to-br from-white via-primary-50/20 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-12 lg:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Icon name="Zap" size={16} className="mr-2" />
            The Complete Solution
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-5 leading-tight">
            The Solution Is
            <span className="block text-gradient bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mt-2">
              Expert Digital Marketing Management
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-normal">
            See how <strong className="text-gray-900 font-semibold">Google Ads</strong> and <strong className="text-gray-900 font-semibold">Meta Ads</strong> expertise from the leading <strong className="text-gray-900 font-semibold">Ahmedabad digital marketing agency</strong> can transform your business. 
            Choose your marketing focus and discover real results from our proven strategies for businesses in Ahmedabad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Solution Selector */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Select Your Marketing Focus:</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {solutions.map((solution) => {
                const isSelected = selectedSolution === solution.id;
                const solColors = getColorClasses(solution.color);
                return (
                  <button
                    key={solution.id}
                    onClick={() => {
                      setSelectedSolution(solution.id);
                      setCampaignGrowth(0);
                      setRoi(0);
                    }}
                    className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left group ${
                      isSelected
                        ? `${solColors.border} ${solColors.bg} shadow-xl scale-105` 
                        : 'border-gray-200 hover:border-gray-300 bg-white hover:shadow-lg'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 ${solColors.bg} rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isSelected ? 'scale-110 rotate-3' : 'group-hover:scale-105'}`}>
                        <Icon
                          name={solution.icon}
                          size={28}
                          className={solColors.icon}
                        />
                      </div>
                      <div className="flex-1">
                        <div className={`font-bold text-lg mb-1 ${isSelected ? solColors.icon : 'text-gray-900'}`}>
                          {solution.label}
                        </div>
                        <div className="text-sm text-gray-600">{solution.description}</div>
                        {isSelected && (
                          <div className={`mt-3 inline-block ${solColors.badge} px-3 py-1 rounded-full text-xs font-bold`}>
                            ✓ Active Campaign
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Key Benefits */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-200 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Icon name="CheckCircle" size={24} className="text-primary" />
                What You Get:
              </h4>
              <div className="space-y-4">
                {[
                  { icon: 'Search', text: 'Expert campaign management & optimization' },
                  { icon: 'Target', text: 'Precise audience targeting & segmentation' },
                  { icon: 'BarChart2', text: 'Real-time analytics & performance tracking' },
                  { icon: 'TrendingUp', text: 'Continuous ROI improvement & scaling' },
                  { icon: 'Shield', text: 'Multi-platform integration & management' }
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3 group">
                    <div className={`w-10 h-10 ${colors.bg} rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                      <Icon name={benefit.icon} size={20} className={colors.icon} />
                    </div>
                    <span className="text-gray-700 font-medium">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Marketing Dashboard Preview */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-200 overflow-hidden max-w-lg mx-auto">
              {/* Dashboard Header */}
              <div className={`bg-gradient-to-r ${colors.gradient} text-white p-6 flex items-center gap-4`}>
                <div className="w-14 h-14 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center">
                  <Icon name="BarChart2" size={28} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">{selectedSolutionData?.label} Dashboard</h4>
                  <p className="text-sm opacity-90">Live Performance Metrics</p>
                </div>
              </div>

              {/* Marketing Metrics */}
              <div className="bg-gradient-to-br from-gray-50 to-white p-6 space-y-6 min-h-[450px]">
                {/* Main Growth Metric */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-600">Campaign Growth</span>
                    <div className={`${colors.bg} rounded-full p-2`}>
                      <Icon name="TrendingUp" size={20} className={colors.icon} />
                    </div>
                  </div>
                  <div className="text-4xl font-extrabold text-gray-900 mb-1">+{campaignGrowth}%</div>
                  <div className={`text-sm font-semibold ${colors.icon}`}>vs last month</div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                    <div className="text-xs font-semibold text-gray-600 mb-2">Traffic</div>
                    <div className={`text-2xl font-bold ${colors.icon} mb-1`}>{selectedSolutionData?.metrics.traffic}</div>
                    <div className="text-xs text-green-600 font-semibold">+{Math.floor(campaignGrowth * 0.3)}%</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                    <div className="text-xs font-semibold text-gray-600 mb-2">Conversions</div>
                    <div className={`text-2xl font-bold ${colors.icon} mb-1`}>{selectedSolutionData?.metrics.conversions}</div>
                    <div className="text-xs text-green-600 font-semibold">+{Math.floor(campaignGrowth * 0.2)}%</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                    <div className="text-xs font-semibold text-gray-600 mb-2">ROI</div>
                    <div className={`text-2xl font-bold ${colors.icon} mb-1`}>{roi.toFixed(1)}x</div>
                    <div className="text-xs text-green-600 font-semibold">+{Math.floor(roi * 10)}%</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                    <div className="text-xs font-semibold text-gray-600 mb-2">CTR</div>
                    <div className={`text-2xl font-bold ${colors.icon} mb-1`}>{(campaignGrowth * 0.15).toFixed(1)}%</div>
                    <div className="text-xs text-green-600 font-semibold">Above Avg</div>
                  </div>
                </div>

                {/* Active Campaigns */}
                <div className="bg-white rounded-xl p-5 shadow-md border border-gray-100">
                  <div className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Icon name="Zap" size={18} className={colors.icon} />
                    Active Campaigns
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: 'Google Ads', status: selectedSolution === 'google-ads' || selectedSolution === 'multi-platform' },
                      { name: 'Meta Ads (FB & IG)', status: selectedSolution === 'meta-ads' || selectedSolution === 'multi-platform' },
                      { name: 'LinkedIn Ads', status: selectedSolution === 'multi-platform' },
                      { name: 'SEO Campaign', status: selectedSolution === 'seo-content' || selectedSolution === 'multi-platform' }
                    ].map((campaign, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700 font-medium">{campaign.name}</span>
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                          campaign.status 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {campaign.status ? (
                            <>
                              <Icon name="CheckCircle" size={14} />
                              Active
                            </>
                          ) : (
                            'Inactive'
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: '95%', label: 'Satisfaction', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', textLabel: 'text-green-700' },
                { value: `${roi.toFixed(1)}x`, label: 'Avg ROI', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', textLabel: 'text-blue-700' },
                { value: '500+', label: 'Clients', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', textLabel: 'text-purple-700' }
              ].map((stat, idx) => (
                <div key={idx} className={`${stat.bg} rounded-2xl p-4 text-center border-2 ${stat.border} shadow-md hover:shadow-lg transition-shadow`}>
                  <div className={`text-3xl font-extrabold ${stat.text} mb-1`}>{stat.value}</div>
                  <div className={`text-xs font-bold ${stat.textLabel}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
       
      </div>
    </section>
  );
};

export default SolutionSection;
