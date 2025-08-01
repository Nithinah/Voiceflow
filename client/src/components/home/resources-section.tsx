import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function ResourcesSection() {
  const blogPosts = [
    {
      title: "Why conversational AI is the future of customer engagement",
      description: "Discover how voice technology is revolutionizing customer interactions and driving business growth across industries...",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "10 voice campaign strategies you should implement",
      description: "Learn proven techniques for creating effective voice campaigns that drive conversions and improve customer satisfaction...",
      image: "https://images.unsplash.com/photo-1553775282-20af80779df7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Measuring ROI in voice campaigns: Best practices",
      description: "Essential metrics and analytics strategies to optimize your voice campaign performance and maximize returns...",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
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
            Resources
          </h2>
          <p className="text-xl text-gray-600">
            The latest from Voice Flow
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {post.description}
                </p>
                <a 
                  href="#" 
                  className="text-primary font-medium hover:text-primary/80 transition-colors"
                >
                  Read More
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div 
          className="text-center"
          {...fadeInUp}
          transition={{ delay: 0.3 }}
        >
          <Button className="btn-primary text-lg px-8 py-4">
            All Resources
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
