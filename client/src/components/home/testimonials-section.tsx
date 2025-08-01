import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Our Clients
          </h2>
          <p className="text-xl text-gray-600">
            Why companies choose Voice Flow?
          </p>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 text-center"
          {...fadeInUp}
          transition={{ delay: 0.2 }}
        >
          <blockquote className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8">
            "Campaign performance increased -<br />Our budget didn't"
          </blockquote>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Voice Flow transformed our customer engagement strategy. We saw a 300% increase in campaign effectiveness while reducing operational costs by 40%. The AI-powered insights have been game-changing for our business.
          </p>
          
          <motion.div 
            className="flex items-center justify-center space-x-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
              alt="Sam Whol, Demand Generation Lead" 
              className="w-16 h-16 rounded-full object-cover" 
            />
            <div className="text-left">
              <div className="font-semibold text-gray-900">Sam Whol</div>
              <div className="text-gray-600">Demand Generation Lead at ZoZ AI</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
