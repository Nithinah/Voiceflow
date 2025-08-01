import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function About() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "CEO & Co-founder", 
      bio: "Former AI researcher at Google. Passionate about making voice technology accessible to everyone.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Sarah Rodriguez",
      role: "CTO & Co-founder",
      bio: "Leading voice technology development with 10+ years in conversational AI and machine learning.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b182?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    },
    {
      name: "Michael Thompson", 
      role: "Head of Customer Success",
      bio: "Dedicated to ensuring every client achieves their voice campaign goals and maximizes ROI.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300"
    }
  ];

  return (
    <div className="pt-16">
      {/* About Hero */}
      <section className="py-20 voice-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              About Voice Flow
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're pioneering the future of conversational AI, empowering businesses to create meaningful voice interactions that drive results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At Voice Flow, we believe that every customer interaction should be personal, intelligent, and meaningful. Our mission is to democratize conversational AI technology, making it accessible for businesses of all sizes to create exceptional voice experiences.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Founded in 2021 by a team of AI researchers and customer experience experts, we've helped over 500 companies transform their customer engagement through innovative voice technology solutions.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">500+</h4>
                  <p className="text-gray-600">Companies Served</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">10M+</h4>
                  <p className="text-gray-600">Voice Interactions</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Modern office space with collaborative work environment" 
                className="rounded-2xl shadow-2xl w-full" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            {...fadeInUp}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              We're looking for talented, passionate folks to join our team.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8 mb-12"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="feature-card text-center"
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img 
                  src={member.image} 
                  alt={`${member.name} portrait`} 
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" 
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center"
            {...fadeInUp}
            transition={{ delay: 0.3 }}
          >
            <Button className="btn-primary text-lg px-8 py-4">
              Jobs at Voice Flow
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
