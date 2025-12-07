import React from 'react';
import { Link } from 'react-router-dom'; 
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Services",
      links: [
        { name: "Digital Marketing", href: "/services" },
        { name: "Web Development", href: "/services" },
        { name: "Features", href: "/features-page" },
        // { name: "Pricing", href: "/pricing-page" },
        // { name: "API Documentation", href: "#" },
        // { name: "Integrations", href: "#" },
        // { name: "Templates", href: "#" },
        // { name: "Analytics", href: "#" }
      ]
    },
    // {
    //   title: "Resources",
    //   links: [
    //     { name: "Help Center", href: "#" },
    //     { name: "WhatsApp Compliance Guide", href: "#" },
    //     { name: "Best Practices", href: "#" },
    //     { name: "Case Studies", href: "#" },
    //     { name: "Webinars", href: "#" },
    //     { name: "Blog", href: "#" }
    //   ]
    // },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        // { name: "Careers", href: "/careers" },
        // { name: "Press", href: "/press" },
        // { name: "Partners", href: "/partners" },
        { name: "Contact", href: "/contact" },
        // { name: "Status", href: "/status" }
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms of Service", href: "/terms-conditions" },
        { name: "Refund & Cancellation Policy", href: "/refund-cancellation-policy" }
      ]
    }
  ];

  const socialLinks = [
    { name: "Twitter", icon: "Twitter", href: "#" },
    { name: "LinkedIn", icon: "Linkedin", href: "#" },
    { name: "Facebook", icon: "Facebook", href: "#" },
    { name: "YouTube", icon: "Youtube", href: "#" },
    { name: "Instagram", icon: "Instagram", href: "#" }
  ];

  const contactInfo = {
    email: ["zanand1828@gmail.com", "support@wotzapmsg.com"],
    phone: "9316360039",
    address: "Ahmedabad, Gujarat",
    hours: "24/7 Support Available"
  };

  return (
    <footer id="footer" className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 lg:mb-12">
          {/* Company Info - Left Column */}
          <div className="lg:col-span-5">
            {/* Logo */}
            <div className="mb-6">
              <img 
                src="/assets/images/img-bg.png" 
                alt="SOLUSAN - Best Ahmedabad Digital Marketing Agency | Google Ads & Meta Ads Management" 
                className="h-24 w-auto max-w-[280px] object-contain" 
              />
            </div>
            
            {/* Description */}
            <p className="text-gray-300 mb-8 leading-relaxed text-base max-w-md">
              SOLUSAN is the leading <strong className="text-white font-semibold">Ahmedabad digital marketing agency</strong> specializing in 
              <strong className="text-white font-semibold"> Google Ads management</strong> and 
              <strong className="text-white font-semibold"> Meta Ads (Facebook & Instagram) management</strong>. 
              We help businesses in Ahmedabad achieve 4.5x ROAS with expert PPC advertising, campaign optimization, and website development services.
            </p>

            {/* Contact Information */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="MapPin" size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Location</div>
                  <div className="text-white font-medium">{contactInfo.address}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Phone" size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Phone</div>
                  <a href={`tel:${contactInfo.phone}`} className="text-white font-medium hover:text-primary transition-colors">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>

              {Array.isArray(contactInfo.email) ? (
                contactInfo.email.map((email, idx) => (
                  <div key={email} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Mail" size={18} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{idx === 0 ? 'Email' : 'Support'}</div>
                      <a href={`mailto:${email}`} className="text-white font-medium hover:text-primary transition-colors break-all">
                        {email}
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Mail" size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Email</div>
                    <a href={`mailto:${contactInfo.email}`} className="text-white font-medium hover:text-primary transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="Clock" size={18} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-gray-400">Support Hours</div>
                  <div className="text-white font-medium">{contactInfo.hours}</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <div className="text-sm text-gray-400 mb-4">Follow Us</div>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-11 h-11 bg-gray-800/50 hover:bg-primary rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                    aria-label={social.name}
                  >
                    <Icon name={social.icon} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links Sections - Right Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-lg font-bold mb-6 text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-primary">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      {link.href.startsWith('/') ? (
                        <Link 
                          to={link.href} 
                          className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center group"
                        >
                          <span className="w-0 group-hover:w-2 h-0.5 bg-primary mr-0 group-hover:mr-2 transition-all duration-300"></span>
                          {link.name}
                        </Link>
                      ) : (
                        <a 
                          href={link.href} 
                          className="text-gray-300 hover:text-primary transition-colors text-sm flex items-center group"
                        >
                          <span className="w-0 group-hover:w-2 h-0.5 bg-primary mr-0 group-hover:mr-2 transition-all duration-300"></span>
                          {link.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-sm text-gray-400 text-center md:text-left">
            © {currentYear} <span className="text-white font-semibold">SOLUSAN</span> - Best Ahmedabad Digital Marketing Agency. All rights reserved.
          </div>

          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-400">
           
            <div className="hidden sm:block">•</div>
            <span>Made with ❤️ in Ahmedabad, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
