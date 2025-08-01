import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp, slideInRight, floatAnimation, buttonHover } from "@/lib/animations";

export default function HeroSection() {
  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1, 
      y: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.1, 0.25, 1],
        staggerChildren: 0.2
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
    }
  };

  return (
    <section className="relative voice-gradient overflow-hidden min-h-screen flex items-center">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%234A90E2' fill-opacity='0.1'%3E%3Cpath d='M50 50m-40 0a40,40 0 1,1 80,0a40,40 0 1,1 -80,0'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px"
          }}
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight"
              variants={wordVariants}
            >
              <motion.span 
                className="text-primary block"
                variants={wordVariants}
              >
                Unlimited Audience,
              </motion.span>
              <motion.span 
                className="block"
                variants={wordVariants}
              >
                One Place
              </motion.span>
            </motion.h1>
            
            <motion.h2 
              className="text-2xl lg:text-4xl font-semibold text-gray-800 mb-8 leading-relaxed"
              variants={wordVariants}
            >
              Build, manage and deliver voice campaigns with Voice Flow
            </motion.h2>
            
            <motion.p 
              className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl"
              variants={wordVariants}
            >
              Transform your customer engagement with our conversational AI platform. Create intelligent voice campaigns that deliver personalized experiences across all touchpoints.
            </motion.p>
            
            <motion.div
              variants={wordVariants}
              {...buttonHover}
            >
              <Button className="btn-primary text-xl px-12 py-6 rounded-full shadow-2xl">
                Learn More
              </Button>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Main Dashboard Image with Enhanced Floating Animation */}
            <motion.div 
              className="relative"
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 1, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <motion.img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="AI dashboard analytics interface" 
                className="rounded-2xl shadow-2xl w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              
              {/* Enhanced Floating UI Elements */}
              <motion.div 
                className="absolute -top-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-gray-100"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">AI</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 border border-gray-100"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">VOICE</span>
                </div>
              </motion.div>

              {/* Additional floating elements */}
              <motion.div 
                className="absolute top-1/4 -right-8 bg-white rounded-full shadow-lg p-4"
                animate={{ 
                  x: [0, 10, 0],
                  y: [0, -5, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 2
                }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full"></div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
