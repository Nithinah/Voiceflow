import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Megaphone, Calendar, FlaskConical, BarChart3, Plug, Bot } from "lucide-react";
import { fadeInUp, slideInLeft, slideInRight, staggerContainer, cardHover, buttonHover } from "@/lib/animations";

export default function FeaturesSection() {
  const features = [
    {
      icon: Megaphone,
      title: "Campaign Management",
      description: "Bulk inbound/outbound voice campaigns",
      gradient: "from-blue-500 to-blue-600",
      delay: 0
    },
    {
      icon: Calendar,
      title: "Call Handling", 
      description: "Scheduling & rescheduling automation",
      gradient: "from-emerald-500 to-emerald-600",
      delay: 0.1
    },
    {
      icon: FlaskConical,
      title: "A/B Testing",
      description: "Dual prompts for optimization",
      gradient: "from-purple-500 to-purple-600",
      delay: 0.2
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Recording & summarization",
      gradient: "from-amber-500 to-amber-600",
      delay: 0.3
    },
    {
      icon: Plug,
      title: "Integrations",
      description: "CRM/DB connectivity",
      gradient: "from-pink-500 to-pink-600",
      delay: 0.4
    },
    {
      icon: Bot,
      title: "RAG Applications",
      description: "Customizable AI responses",
      gradient: "from-indigo-500 to-indigo-600",
      delay: 0.5
    }
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -100, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.img 
              src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
              alt="Comprehensive AI analytics dashboard" 
              className="rounded-3xl shadow-2xl w-full transform"
              whileHover={{ scale: 1.03, rotateY: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            
            {/* Floating elements around the image */}
            <motion.div
              className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-lg flex items-center justify-center"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <Bot className="w-8 h-8 text-white" />
            </motion.div>
            
            <motion.div
              className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl shadow-lg flex items-center justify-center"
              animate={{ 
                x: [0, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 1
              }}
            >
              <BarChart3 className="w-6 h-6 text-white" />
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true }}
          >
            <motion.h2 
              className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Features
            </motion.h2>
            
            <motion.p 
              className="text-2xl text-gray-600 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              From API integrations to powerful analytics - Voice Flow has it all.
            </motion.p>
            
            <motion.p 
              className="text-lg text-gray-500 mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Create sophisticated voice campaigns with our comprehensive suite of tools designed for modern conversational AI needs.
            </motion.p>
            
            {/* Enhanced Feature Grid */}
            <motion.div 
              className="grid md:grid-cols-2 gap-6 mb-12"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: feature.delay,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  viewport={{ once: true }}
                >
                  <motion.div 
                    className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h4>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              {...buttonHover}
            >
              <Button className="btn-primary text-xl px-12 py-6 rounded-full shadow-xl">
                Discover Voice Flow's Features
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
