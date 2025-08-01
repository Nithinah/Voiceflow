import HeroSection from "@/components/home/hero-section";
import HowItWorksSection from "@/components/home/how-it-works-section";
import WhyVoiceFlowSection from "@/components/home/why-voice-flow-section";
import FeaturesSection from "@/components/home/features-section";
import ResourcesSection from "@/components/home/resources-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import NewsletterSection from "@/components/home/newsletter-section";

export default function Home() {
  return (
    <div className="pt-16">
      <HeroSection />
      <HowItWorksSection />
      <WhyVoiceFlowSection />
      <FeaturesSection />
      <ResourcesSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
