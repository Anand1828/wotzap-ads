import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = ({ openBookDemoModal }) => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      id: 1,
      question: "What digital marketing services does SOLUSAN offer?",
      answer: `SOLUSAN provides comprehensive digital marketing services including:\n\n**SEO Services:**\n• Keyword research & optimization\n• On-page & technical SEO\n• Link building strategies\n• Local SEO optimization\n\n**Social Media Marketing:**\n• Multi-platform campaign management\n• Content strategy & creation\n• Paid social advertising\n• Community management\n\n**PPC Advertising:**\n• Google Ads (Search, Display, Shopping, YouTube)\n• Meta Ads (Facebook & Instagram)\n• LinkedIn, TikTok, Twitter Ads\n• Multi-platform optimization & ROI tracking\n\n**Content Marketing:**\n• Content strategy development\n• Blog & article writing\n• Video content creation\n• Content distribution\n\nWe tailor our services to your business goals and industry needs.`,
      category: "Services"
    },
    {
      id: 2,
      question: "How long does it take to see results from digital marketing?",
      answer: `Digital marketing results vary by service type:\n\n**SEO Results:**\n• Initial improvements: 2-4 weeks\n• Significant rankings: 3-6 months\n• Full potential: 6-12 months\n\n**PPC Advertising:**\n• Immediate visibility: Within 24 hours\n• Optimized campaigns: 2-4 weeks\n• Maximum ROI: 2-3 months\n\n**Social Media Marketing:**\n• Engagement improvements: 2-4 weeks\n• Follower growth: 1-3 months\n• Brand awareness: 3-6 months\n\n**Content Marketing:**\n• Initial traffic: 1-2 months\n• Authority building: 3-6 months\n• Long-term growth: 6-12 months\n\nWe provide monthly reports and optimize continuously for faster results.`,
      category: "Results"
    },
    {
      id: 3,
      question: "How much does digital marketing cost?",
      answer: `Digital marketing costs vary based on your needs and goals:\n\n**Factors Affecting Cost:**\n• Services required (SEO, PPC, Social Media, etc.)\n• Campaign scope and scale\n• Industry competitiveness\n• Geographic targeting\n• Timeline and goals\n\n**Typical Investment Ranges:**\n• Small businesses: $500-$2,000/month\n• Medium businesses: $2,000-$10,000/month\n• Large enterprises: $10,000+/month\n\nWe offer flexible pricing plans tailored to your budget and objectives. Most clients see positive ROI within 60-90 days. Contact us for a custom quote based on your specific needs.`,
      category: "Pricing"
    },
    {
      id: 4,
      question: "Do you work with businesses in my industry?",
      answer: `Yes! SOLUSAN has experience across multiple industries:\n\n**Industries We Serve:**\n• E-commerce & Retail\n• Healthcare & Medical\n• Real Estate\n• Restaurants & Hospitality\n• Professional Services\n• Technology & SaaS\n• Beauty & Wellness\n• Education\n• Manufacturing\n• And many more!\n\nEach industry has unique marketing challenges and opportunities. Our team creates customized strategies based on your industry's best practices, target audience, and competitive landscape. We've helped businesses of all sizes across various industries achieve their marketing goals.`,
      category: "Industries"
    },
    {
      id: 5,
      question: "What makes SOLUSAN different from other digital marketing agencies?",
      answer: `SOLUSAN stands out through:\n\n**Our Approach:**\n• Data-driven strategies with proven results\n• Transparent reporting and communication\n• Custom solutions tailored to your business\n• Continuous optimization and improvement\n\n**Our Expertise:**\n• Certified digital marketing professionals\n• Latest tools and technologies\n• Industry best practices\n• Multi-channel integration\n\n**Our Commitment:**\n• Dedicated account managers\n• 24/7 support availability\n• Monthly performance reviews\n• ROI-focused campaigns\n\n**Our Results:**\n• 95% client satisfaction rate\n• 3x average ROI increase\n• 300% average traffic growth\n• Proven track record across industries\n\nWe're not just another agency - we're your growth partner.`,
      category: "Why SOLUSAN"
    },
    {
      id: 6,
      question: "How do you measure and report digital marketing success?",
      answer: `We provide comprehensive reporting and analytics:\n\n**Key Metrics Tracked:**\n• Website traffic and rankings\n• Conversion rates and leads\n• ROI and revenue attribution\n• Social media engagement\n• PPC performance\n• Content performance\n\n**Reporting Frequency:**\n• Real-time dashboard access\n• Weekly performance updates\n• Monthly detailed reports\n• Quarterly strategy reviews\n\n**What's Included:**\n• Custom analytics dashboards\n• Detailed performance reports\n• Actionable insights and recommendations\n• Competitive analysis\n• Industry benchmarking\n\nWe believe in transparency and data-driven decisions. You'll always know exactly how your campaigns are performing and where we can improve.`,
      category: "Reporting"
    }
  ];

  const categories = ["All", "Services", "Results", "Pricing", "Industries", "Why SOLUSAN", "Reporting"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFAQs = selectedCategory === "All"
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6">
            Frequently Asked{' '}
            <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Get answers to common questions about digital marketing services,
            and how SOLUSAN can help your business grow online.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-surface text-text-secondary hover:bg-surface-100 hover:text-text-primary'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <div
              key={faq.id}
              className={`bg-surface rounded-2xl border-2 transition-all duration-200 ${openFAQ === index ? 'border-primary shadow-lg' : 'border-border'
                }`}
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-surface-50 rounded-2xl transition-colors"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${openFAQ === index ? 'bg-primary text-primary-foreground' : 'bg-surface-200'
                    }`}>
                    <span className="text-sm font-bold">{faq.id}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-1">
                      {faq.question}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-primary-100 text-primary text-xs rounded-full">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                </div>
                <Icon
                  name="ChevronDown"
                  size={24}
                  className={`text-text-secondary transition-transform duration-200 ${openFAQ === index ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Answer */}
              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <div className="ml-12 space-y-4">
                    <div className="prose prose-sm max-w-none">
                      <div className="text-text-secondary leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </div>

                    {/* Related Actions */}
                    <div className="flex items-center space-x-4 pt-4 border-t border-border">
                      <button className="flex items-center space-x-2 text-primary hover:text-primary-600 transition-colors">
                        <Icon name="MessageCircle" size={16} />
                        <span className="text-sm">Ask follow-up question</span>
                      </button>
                      <button className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors">
                        <Icon name="ThumbsUp" size={16} />
                        <span className="text-sm">Helpful</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-16 text-center bg-surface rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-text-primary mb-4">
            Still Have Questions?
          </h3>
          <p className="text-text-secondary mb-6">
            Our digital marketing experts are here to help you succeed.
            Get personalized answers to your specific questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors">
              <Icon name="MessageCircle" size={20} />
              <span>Live Chat Support</span>
            </button>
            <button
              className="flex items-center justify-center space-x-2 bg-white text-text-primary border border-border px-6 py-3 rounded-lg hover:bg-surface transition-colors"
              onClick={openBookDemoModal}
            >
              <Icon name="Calendar" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;