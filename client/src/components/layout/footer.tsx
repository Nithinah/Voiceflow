import { Link } from "wouter";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="grid lg:grid-cols-4 md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div className="lg:col-span-1" variants={itemVariants}>
            <motion.div 
              className="text-3xl font-bold text-primary mb-8"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Voice Flow
            </motion.div>
            <p className="text-gray-300 mb-8 leading-relaxed">
              We're looking for talented, passionate folks to join our team.
            </p>
            <motion.div 
              className="flex space-x-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { Icon: Facebook, href: "#", label: "Facebook" },
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Github, href: "#", label: "GitHub" }
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="text-gray-400 hover:text-primary transition-all duration-300 transform hover:scale-110"
                  whileHover={{ y: -2 }}
                  variants={itemVariants}
                  aria-label={label}
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold text-white mb-8">Navigation</h3>
            <div className="space-y-4">
              <Link href="/about">
                <motion.span 
                  className="block text-gray-300 hover:text-primary transition-colors duration-200 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  About
                </motion.span>
              </Link>
              <Link href="/contact">
                <motion.span 
                  className="block text-gray-300 hover:text-primary transition-colors duration-200 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  Contact Us
                </motion.span>
              </Link>
              {["Features", "Pricing", "Resources"].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className="block text-gray-300 hover:text-primary transition-colors duration-200 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold text-white mb-8">Contact</h3>
            <div className="space-y-6 text-gray-300">
              <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <p className="font-semibold text-white mb-2">Address</p>
                <p>500 Terry Francine Street</p>
                <p>San Francisco, CA 94158</p>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <p className="font-semibold text-white mb-2">Email</p>
                <a href="mailto:info@mysite.com" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  info@mysite.com
                </a>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                <p className="font-semibold text-white mb-2">Phone</p>
                <a href="tel:123-456-7890" className="text-gray-300 hover:text-primary transition-colors duration-200">
                  123-456-7890
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div variants={itemVariants}>
            <div className="space-y-6">
              <Link href="/about">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 text-lg transition-all duration-200">
                    About Voice Flow
                  </Button>
                </motion.div>
              </Link>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Button 
                  variant="outline" 
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white font-semibold py-4 text-lg transition-all duration-200"
                >
                  Jobs at Voice Flow
                </Button>
              </motion.div>
            </div>

            <motion.div 
              className="mt-8 p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4 className="text-lg font-semibold text-white mb-3">Book a Demo</h4>
              <p className="text-gray-300 text-sm mb-4">
                Ready to transform your voice campaigns?
              </p>
              <Button className="w-full bg-black text-white hover:bg-gray-800 font-medium py-3 transition-all duration-200">
                Book a Demo
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className="border-t border-gray-700/50 mt-16 pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Voice Flow. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                <motion.a
                  key={link}
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors duration-200 cursor-pointer"
                  whileHover={{ y: -1 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
