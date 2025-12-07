import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AboutHeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Empowering Businesses with
            <span className="text-green-600 block">Digital Excellence</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto">
            We're a full-service digital agency providing comprehensive digital marketing services and 
            cutting-edge web development solutions. Our mission is to help businesses of all sizes 
            achieve online success through innovative strategies and powerful technology.
          </p>

          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              variant="outline" 
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Our Story
            </Button>
          </div> */}

          {/* Remove the stats grid below */}
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;