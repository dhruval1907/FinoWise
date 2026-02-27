import React from 'react';
import HeroSlider from '../components/HeroSlider';
import FeatureStrip from '../components/FeatureStrip';
import FinowiseMeaning from '../components/FinowiseMeaning';
import VisionMission from '../components/VisionMission';
import WorkshopGallery from '../components/WorkshopGallery';
import USPSection from '../components/USPSection';
import TestimonialsSlider from '../components/TestimonialsSlider';
import ConsultationCTA from '../components/ConsultationCTA';

const HomePage = () => {
  return (
    <main>
      <HeroSlider />
      <FeatureStrip />
      <FinowiseMeaning />
      <VisionMission />
      <WorkshopGallery />
      <USPSection />
      <TestimonialsSlider />
      <ConsultationCTA />
    </main>
  );
};

export default HomePage;
