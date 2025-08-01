import { motion } from "framer-motion";
import { Users, Clock, TrendingUp } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function HowItWorksSection() {
  const features = [
    {
      icon: Users,
      title: "Merge Audiences",
      description: "Unify customer data across platforms for targeted voice campaigns",
      gradient: "from-emerald-400 to-emerald-600"
    },
    {
      icon: Clock,
      title: "Save Time", 
      description: "Automate campaign creation and deployment with AI-powered workflows",
      gradient: "from-amber-400 to-amber-600"
    },
    {
      icon: TrendingUp,
      title: "Smart Budget Allocations",
      description: "Optimize spending with AI-driven budget distribution across campaigns",
      gradient: "from-blue-500 to-blue-700"
    }
  ];

  const channels = [
    { name: "Facebook", icon: "fab fa-facebook", color: "text-blue-600" },
    { name: "Instagram", icon: "fab fa-instagram", color: "text-pink-600" },
    { name: "Twitter", icon: "fab fa-twitter", color: "text-blue-400" },
    { name: "YouTube", icon: "fab fa-youtube", color: "text-red-600" },
    { name: "TikTok", icon: "fab fa-tiktok", color: "text-gray-900" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          {...fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            How it Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet Voice Flow's all-in-one solution for efficient conversational AI campaigns
          </p>
          <p className="text-lg text-gray-500 mt-4">
            A one-stop platform that delivers your voice campaigns across all channels
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className={`w-32 h-32 mx-auto mb-6 bg-gradient-to-br ${feature.gradient} rounded-full flex items-center justify-center`}>
                <feature.icon className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Channel Integration */}
        <motion.div 
          className="bg-gray-50 rounded-2xl p-8"
          {...fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Integrated Channels
          </h3>
          <div className="flex justify-center items-center space-x-8 flex-wrap gap-4">
            {channels.map((channel, index) => (
              <motion.div
                key={channel.name}
                className="flex items-center space-x-2 bg-white px-4 py-3 rounded-lg shadow-sm"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <i className={`${channel.icon} ${channel.color} text-xl`}></i>
                <span className="font-medium">{channel.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
