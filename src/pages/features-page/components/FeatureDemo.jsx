import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const FeatureDemo = ({ title, description, demoType, interactive = false, metrics }) => {
  const [isActive, setIsActive] = useState(false);

  // Parse description to handle HTML-like bold tags
  const parseDescription = (desc) => {
    if (!desc) return '';
    return desc.split(/(<strong>.*?<\/strong>)/g).map((part, i) => {
      if (part.startsWith('<strong>')) {
        const text = part.replace(/<\/?strong>/g, '');
        return <strong key={i} className="text-gray-900 font-semibold">{text}</strong>;
      }
      return part;
    });
  };

  const renderDemo = () => {
    switch (demoType) {
      case 'seo-optimization':
        return (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-text-primary">SEO Campaign Dashboard</h4>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">Status:</span>
                <span className="px-2 py-1 rounded-full text-xs bg-success-100 text-success-600">Active</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Search" size={20} className="text-primary" />
                  <span className="text-sm font-medium">Keywords Ranked</span>
                </div>
                <span className="text-sm font-bold text-primary">45+ keywords</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="TrendingUp" size={20} className="text-success" />
                  <span className="text-sm font-medium">Organic Traffic</span>
                </div>
                <span className="text-sm font-bold text-success">+340%</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <Icon name="Link" size={20} className="text-accent" />
                  <span className="text-sm font-medium">Backlinks Built</span>
                </div>
                <span className="text-sm font-bold text-accent">1,200+</span>
              </div>
              
              {interactive && (
                <Button
                  variant={isActive ? "success" : "primary"}
                  onClick={() => setIsActive(!isActive)}
                  className="w-full"
                  iconName={isActive ? "Check" : "BarChart2"}
                  iconPosition="right"
                >
                  {isActive ? "Campaign Optimized" : "View Full Report"}
                </Button>
              )}
            </div>
          </div>
        );
        
      case 'social-campaigns':
        return (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-text-primary">Social Media Campaign</h4>
              <div className="flex items-center space-x-2">
                <Icon name="Play" size={16} className="text-success-600" />
                <span className="text-sm text-success-600">Active</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Icon name="Share2" size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text-primary">Multi-Platform Reach</div>
                  <div className="text-xs text-text-secondary">Facebook, Instagram, LinkedIn, Twitter</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-background p-3 rounded-lg">
                  <div className="text-xs text-text-secondary mb-1">Reach</div>
                  <div className="text-lg font-bold text-primary">125K</div>
                </div>
                <div className="bg-background p-3 rounded-lg">
                  <div className="text-xs text-text-secondary mb-1">Engagement</div>
                  <div className="text-lg font-bold text-success">4.8%</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-success-100 rounded-full flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} className="text-success-600" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-text-primary">ROI Performance</div>
                  <div className="text-xs text-text-secondary">3.2x return on ad spend</div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'google-ads':
        return (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-text-primary">PPC Campaign Performance</h4>
              <div className="flex items-center space-x-2">
                <Icon name="RefreshCw" size={16} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Live</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-background p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Eye" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">Impressions</span>
                </div>
                <div className="text-2xl font-bold text-text-primary">450K</div>
                <div className="text-xs text-success-600">+23% from last week</div>
              </div>
              
              <div className="bg-background p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="MousePointer" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">Clicks</span>
                </div>
                <div className="text-2xl font-bold text-text-primary">12,500</div>
                <div className="text-xs text-success-600">CTR: 2.8%</div>
              </div>
              
              <div className="bg-background p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Target" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">Conversions</span>
                </div>
                <div className="text-2xl font-bold text-text-primary">456</div>
                <div className="text-xs text-success-600">+18% from last week</div>
              </div>
              
              <div className="bg-background p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-text-secondary">ROAS</span>
                </div>
                <div className="text-2xl font-bold text-text-primary">4.5x</div>
                <div className="text-xs text-success-600">+12% from last week</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Last updated: 2 min ago</span>
              <Button variant="outline" size="sm" iconName="Download" iconPosition="right">
                Export Report
              </Button>
            </div>
          </div>
        );
        
      case 'content-strategy':
        return (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-text-primary">Content Performance</h4>
              <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
                New Post
              </Button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Icon name="FileText" size={16} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">Blog Posts</div>
                    <div className="text-xs text-text-secondary">50+ published this month</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-success-100 text-success-600">Active</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
                    <Icon name="Video" size={16} className="text-secondary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">Video Content</div>
                    <div className="text-xs text-text-secondary">125K total views</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-success-100 text-success-600">Trending</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                    <Icon name="Users" size={16} className="text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">Subscribers</div>
                    <div className="text-xs text-text-secondary">+2,000 this month</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 rounded-full text-xs bg-primary-100 text-primary-600">Growing</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Leads Generated: 340/month</span>
                <span className="text-text-secondary">Engagement: 4.8%</span>
              </div>
            </div>
          </div>
        );
        
      case 'technical-seo':
      case 'local-seo':
      case 'social-ads':
      case 'conversion-optimization':
      case 'blog-writing':
      case 'video-content':
      case 'community-management':
      default:
        return (
          <div className="bg-surface rounded-lg p-6 border border-border">
            <div className="text-center py-8">
              <Icon name="BarChart2" size={48} className="text-primary mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-text-primary mb-2">Digital Marketing Service</h4>
              <p className="text-text-secondary">Experience the power of SOLUSAN Digital Marketing</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-background p-4 rounded-lg">
                  <div className="text-2xl font-bold text-primary mb-1">95%</div>
                  <div className="text-xs text-text-secondary">Client Satisfaction</div>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <div className="text-2xl font-bold text-success mb-1">3x</div>
                  <div className="text-xs text-text-secondary">Average ROI</div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
      <div className="mb-6">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-4 leading-tight">{title}</h3>
        <p className="text-gray-600 leading-relaxed font-normal text-base">{parseDescription(description)}</p>
      </div>
      
      {renderDemo()}
      
      {metrics && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(metrics).map(([key, value], index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                <div className="text-xs text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Add this helper component inside the file (above export default):
// AnimatedTemplateManager component
const AnimatedTemplateManager = () => {
  const [step, setStep] = useState(0);
  const [template, setTemplate] = useState({ name: '', content: '' });
  const [showPreview, setShowPreview] = useState(false);

  const steps = [
    {
      label: 'Create',
      icon: 'PlusCircle',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Template Name</label>
            <input
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g. Holiday Offer"
              value={template.name}
              onChange={e => setTemplate({ ...template, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Message Content</label>
            <textarea
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Type your message..."
              rows={3}
              value={template.content}
              onChange={e => setTemplate({ ...template, content: e.target.value })}
            />
          </div>
          <Button
            variant="primary"
            className="w-full mt-2 animate-bounce"
            iconName="Eye"
            iconPosition="right"
            onClick={() => setShowPreview(true)}
            disabled={!template.name || !template.content}
          >
            Preview
          </Button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex items-center justify-center mb-6 space-x-8">
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 bg-primary text-white shadow-lg`}
          >
            <Icon name="PlusCircle" size={24} />
          </motion.div>
          <span className={`text-xs font-semibold text-primary`}>Create</span>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={showPreview ? 'preview' : 'form'}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="mb-4"
        >
          {showPreview ? (
            <div>
              <div className="text-sm font-semibold text-text-primary mb-1">{template.name}</div>
              <div className="flex justify-center">
                <div className="w-80 bg-[#ece5dd] rounded-2xl shadow-lg border border-gray-200 flex flex-col overflow-hidden">
                  {/* Chat Header */}
                  <div className="flex items-center bg-[#075e54] px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-white font-bold mr-3">A</div>
                    <div>
                      <div className="text-white font-semibold text-sm">Alexandra</div>
                      <div className="text-xs text-green-100">online</div>
                    </div>
                  </div>
                  {/* Chat Body */}
                  <div className="flex-1 px-3 py-4 flex flex-col justify-end bg-chat-pattern" style={{minHeight: '180px'}}>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center mb-1">
                        <span className="text-xs text-gray-400 mr-2">You</span>
                        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">Y</div>
                      </div>
                      <div className="relative max-w-[75%] bg-green-100 text-gray-900 rounded-2xl px-4 py-3 shadow border border-green-200 whitespace-pre-line text-sm">
                        {template.content}
                        <span className="absolute right-2 bottom-1 text-xs text-gray-400">09:41</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full mt-4"
                iconName="ArrowLeft"
                onClick={() => setShowPreview(false)}
              >
                Back
              </Button>
              <Button
                variant="primary"
                className="w-full mt-2"
                iconName="CheckCircle"
                onClick={() => { setShowPreview(false); setStep(0); setTemplate({ name: '', content: '' }); }}
              >
                Save Template
              </Button>
            </div>
          ) : (
            steps[step].content
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default FeatureDemo;