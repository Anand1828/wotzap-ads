import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProblemSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [emailDecline, setEmailDecline] = useState(0);
  const [digitalGrowth, setDigitalGrowth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          // Animate email decline
          const emailTimer = setInterval(() => {
            setEmailDecline(prev => {
              if (prev > -45) return prev - 2;
              clearInterval(emailTimer);
              return -45;
            });
          }, 50);

          // Animate digital marketing growth
          const digitalTimer = setInterval(() => {
            setDigitalGrowth(prev => {
              if (prev < 340) return prev + 8;
              clearInterval(digitalTimer);
              return 340;
            });
          }, 50);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('problem-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const problems = [
    {
      icon: "TrendingDown",
      title: "Poor Google Ads Performance",
      description: "Your Google Ads campaigns are burning through budget without conversions. Low Quality Scores, high CPCs, and wasted spend on irrelevant clicks.",
      stat: "Wasting ad budget",
      color: "red"
    },
    {
      icon: "DollarSign",
      title: "Meta Ads Not Converting",
      description: "Your Facebook and Instagram ads are getting impressions but no sales. Poor targeting, weak ad creative, and no conversion optimization.",
      stat: "Low conversion rates",
      color: "orange"
    },
    {
      icon: "BarChart2",
      title: "No Multi-Platform Strategy",
      description: "You're only advertising on one platform, missing opportunities on Google, Meta, LinkedIn, and other channels where your customers are.",
      stat: "Limited reach",
      color: "red"
    }
  ];

  return (
    <section id="problem-section" className="py-12 lg:py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-10 w-64 h-64 bg-red-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-green-200 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className={`text-center mb-12 lg:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-5">
            <Icon name="AlertCircle" size={16} className="mr-2" />
            Common Marketing Challenges
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 leading-tight">
            Your Marketing Strategy Needs
            <span className="block text-gradient bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mt-2">
              Professional Digital Marketing
            </span>
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            While you're struggling with declining performance and wasted ad spend, your competitors in Ahmedabad are succeeding with 
            <strong className="text-gray-900"> SOLUSAN's comprehensive digital marketing strategies</strong> across Google Ads, Meta Ads, and other leading platforms. As the leading <strong className="text-gray-900">Ahmedabad digital marketing agency</strong>, we help businesses achieve exceptional results.
          </p>
        </div>

        {/* Split Screen Comparison */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-12 lg:mb-16">
          {/* Outdated Marketing Approach */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-red-200 hover:border-red-400 transition-all relative overflow-hidden">
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full -mr-16 -mt-16 opacity-20"></div>
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-200 rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon name="TrendingDown" size={28} color="#dc2626" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Outdated Marketing</h3>
                    <p className="text-red-600 font-semibold text-sm">Declining Performance</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Marketing ROI</span>
                    <span className="text-red-600 font-bold text-xl">{emailDecline}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-600 h-4 rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                      style={{ width: `${Math.max(0, 100 + emailDecline)}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{Math.max(0, 100 + emailDecline)}%</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="X" size={14} color="#dc2626" />
                    </div>
                    <span>Poorly optimized Google & Meta ad campaigns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="X" size={14} color="#dc2626" />
                    </div>
                    <span>Wasted ad spend with low conversion rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="X" size={14} color="#dc2626" />
                    </div>
                    <span>No data-driven strategy or optimization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="X" size={14} color="#dc2626" />
                    </div>
                    <span>Missing opportunities on key platforms</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Professional Digital Marketing */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-gradient-to-br from-green-50 to-white rounded-3xl p-8 shadow-xl border-2 border-green-200 hover:border-green-400 transition-all relative overflow-hidden">
              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full -mr-16 -mt-16 opacity-20"></div>
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon name="TrendingUp" size={28} color="#16a34a" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">SOLUSAN - Ahmedabad Digital Marketing Agency</h3>
                    <p className="text-green-600 font-semibold text-sm">Proven Results in Ahmedabad</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Marketing ROI Growth</span>
                    <span className="text-green-600 font-bold text-xl">+{digitalGrowth}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-1000 flex items-center justify-end pr-2"
                      style={{ width: `${Math.min(100, digitalGrowth / 3.4)}%` }}
                    >
                      <span className="text-xs text-white font-semibold">{Math.min(100, Math.round(digitalGrowth / 3.4))}%</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" size={14} color="#16a34a" />
                    </div>
                    <span><strong>Expert Google Ads & Meta Ads</strong> management across all platforms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" size={14} color="#16a34a" />
                    </div>
                    <span><strong>Optimized campaigns</strong> with 3x+ average ROI improvement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" size={14} color="#16a34a" />
                    </div>
                    <span><strong>Data-driven strategies</strong> with real-time analytics & reporting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name="Check" size={14} color="#16a34a" />
                    </div>
                    <span><strong>Multi-platform presence</strong> on Google, Meta, LinkedIn & more</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Problem Grid */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6 mb-12 lg:mb-16">
          {problems.map((problem, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${900 + index * 200}ms` }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-red-200 group">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform ${
                  problem.color === 'red' ? 'bg-gradient-to-br from-red-100 to-red-200' : 'bg-gradient-to-br from-orange-100 to-orange-200'
                }`}>
                  <Icon name={problem.icon} size={28} color={problem.color === 'red' ? '#dc2626' : '#ea580c'} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">{problem.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{problem.description}</p>

                <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                  problem.color === 'red' 
                    ? 'bg-red-50 text-red-700 border border-red-200' 
                    : 'bg-orange-50 text-orange-700 border border-orange-200'
                }`}>
                  <Icon name="AlertTriangle" size={14} className="mr-2" />
                  {problem.stat}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Problem Card - Ad Platform Issues */}
        <div className={`max-w-4xl mx-auto mb-16 transition-all duration-1000 delay-1200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border-2 border-orange-200 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                <Icon name="DollarSign" size={28} color="#ea580c" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Struggling with Google Ads & Meta Ads?</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Many businesses waste thousands on poorly managed Google Ads and Meta (Facebook & Instagram) campaigns. 
                  Without expert optimization, you're throwing money away on clicks that don't convert.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">$0.50</div>
                    <div className="text-xs text-gray-600">Wasted per click</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">2.1%</div>
                    <div className="text-xs text-gray-600">Avg conversion rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600 mb-1">-45%</div>
                    <div className="text-xs text-gray-600">ROI decline</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-600 mb-1">68%</div>
                    <div className="text-xs text-gray-600">Budget wasted</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center transition-all duration-1000 delay-1400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-10 border-2 border-primary-200 shadow-xl max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Icon name="Users" size={32} className="text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Sound Familiar? <span className="text-primary">You're Not Alone.</span>
            </h3>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              Thousands of businesses in Ahmedabad are achieving <strong className="text-gray-900">3x ROI improvements</strong> with SOLUSAN's professional 
              digital marketing services. As the leading <strong className="text-primary">Ahmedabad digital marketing agency</strong>, we specialize in <strong className="text-primary">Google Ads</strong>, <strong className="text-primary">Meta Ads</strong>, 
              and other leading platforms to drive real results for businesses in Ahmedabad.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle" size={18} className="text-green-600" />
                <span>Expert Google & Meta Ads Management</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle" size={18} className="text-green-600" />
                <span>Proven 3x Average ROI</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="CheckCircle" size={18} className="text-green-600" />
                <span>500+ Successful Campaigns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;