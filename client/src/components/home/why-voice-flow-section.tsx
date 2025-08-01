import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function WhyVoiceFlowSection() {
  const benefits = [
    {
      title: "Easy Setup",
      description: "Set it up once, and you're good to go. No hassle or code required.",
      details: "Deploy conversational AI campaigns in minutes with our intuitive interface and pre-built templates.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      title: "Smart Budgeting", 
      description: "With Voice Flow's budgeting system, you can rest assured your resources are spent wisely.",
      features: [
        "Performance-based budgeting",
        "Dynamic resource allocation"
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      title: "Beautiful Campaign Templates",
      description: "Use Voice Flow's epic design presets to match multiple platforms and formats.",
      features: [
        "Voice campaigns",
        "Call campaigns", 
        "Interactive conversations",
        "A/B testing templates"
      ],
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Why Voice Flow
          </h2>
          <p className="text-xl text-gray-600">
            Put Voice Flow to work. Invest your time where it's needed
          </p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-3 gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="feature-card"
              variants={fadeInUp}
            >
              <div className="mb-6">
                <img 
                  src={benefit.image} 
                  alt={`${benefit.title} interface`} 
                  className="w-full h-48 object-cover rounded-lg mb-4" 
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {benefit.description}
              </p>
              
              {benefit.details && (
                <p className="text-gray-500 mb-6">
                  {benefit.details}
                </p>
              )}
              
              {benefit.features && (
                <div className="space-y-3 mb-6">
                  {benefit.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-emerald-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              )}
              
              <Button className="btn-primary">
                Book a Demo
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
