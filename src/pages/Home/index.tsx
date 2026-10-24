import React from 'react';
import {
  HeroSection,
  CaseStudiesSection,
  ExperienceSection,
  EducationSection,
  Footer,
} from '../../components';
import CoreTechnologySection from '../../components/CoreTechnologySection';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col bg-white w-full min-h-screen">
      <div className="flex flex-col w-full flex-1">
        <div className="w-full mb-16 lg:mb-24">
          <section id="home">
            <HeroSection />
          </section>
        </div>
        <CoreTechnologySection />
        <section id="experience" className="w-full flex justify-center">
          <ExperienceSection />
        </section>
        <section id="education" className="w-full flex justify-center">
          <EducationSection />
        </section>
        <section id="github-contributions" className="w-full flex justify-center">
          <CaseStudiesSection />
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
