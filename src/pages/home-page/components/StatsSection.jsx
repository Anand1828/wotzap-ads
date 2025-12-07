import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [stats, setStats] = useState({
    clients: 0,
    campaigns: 0,
    roi: 0,
    platforms: 0
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          // Animate stats
          const targetStats = {
            clients: 500,
            campaigns: 1200,
            roi: 300,
            platforms: 6
          };

          const animate = (key, target, duration = 2000) => {
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setStats(prev => ({ ...prev, [key]: target }));
                clearInterval(timer);
              } else {
                setStats(prev => ({ ...prev, [key]: Math.floor(current) }));
              }
            }, duration / steps);
          };

          Object.keys(targetStats).forEach(key => {
            animate(key, targetStats[key]);
          });
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('stats-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const statItems = [
    {
      icon: 'Users',
      value: stats.clients,
      suffix: '+',
      label: 'Happy Clients',
      description: 'Businesses growing with SOLUSAN',
      color: 'primary'
    },
    {
      icon: 'BarChart2',
      value: stats.campaigns,
      suffix: '+',
      label: 'Active Campaigns',
      description: 'Running across all platforms',
      color: 'secondary'
    },
    {
      icon: 'TrendingUp',
      value: stats.roi,
      suffix: '%',
      label: 'Average ROI Increase',
      description: 'Measured improvement',
      color: 'success'
    },
    {
      icon: 'Globe',
      value: stats.platforms,
      suffix: '+',
      label: 'Platform Partners',
      description: 'Google, Meta, LinkedIn & more',
      color: 'accent'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: { bg: 'bg-primary-50', icon: 'text-primary', border: 'border-primary-200' },
      secondary: { bg: 'bg-secondary-50', icon: 'text-secondary', border: 'border-secondary-200' },
      success: { bg: 'bg-success-50', icon: 'text-success', border: 'border-success-200' },
      accent: { bg: 'bg-accent-50', icon: 'text-accent', border: 'border-accent-200' }
    };
    return colorMap[color] || colorMap.primary;
  };

  return (
    <section id="stats-section" className="py-16 lg:py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Proven Results Across
            <span className="block text-yellow-300 mt-2 drop-shadow-lg">All Platforms</span>
          </h2>
          <p className="text-lg md:text-xl text-primary-100 max-w-4xl mx-auto font-normal leading-relaxed">
            Real numbers from real campaigns. See why businesses choose SOLUSAN for their <strong className="text-white font-semibold">Google Ads</strong>, <strong className="text-white font-semibold">Meta Ads</strong>, and multi-platform marketing needs.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statItems.map((stat, index) => {
            const colors = getColorClasses(stat.color);
            return (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-white/30 hover:bg-white/25 hover:border-white/40 transition-all duration-500 hover:scale-105 hover:-translate-y-1 text-center shadow-xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`w-20 h-20 ${colors.bg} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl hover:scale-110 hover:rotate-3 transition-all duration-300`}>
                  <Icon name={stat.icon} size={40} className={colors.icon} />
                </div>
                <div className="text-6xl md:text-7xl font-extrabold text-white mb-3 bg-gradient-to-br from-white to-white/80 bg-clip-text text-transparent">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xl font-bold text-white mb-2">{stat.label}</div>
                <div className="text-sm text-primary-100 font-medium">{stat.description}</div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center bg-white/25 backdrop-blur-xl text-white px-8 py-4 rounded-full border-2 border-white/40 shadow-2xl hover:bg-white/30 hover:scale-105 transition-all duration-300">
            <Icon name="CheckCircle" size={22} className="mr-3" />
            <span className="font-bold text-lg">Trusted by businesses worldwide</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

