import { motion } from 'framer-motion';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import { servicesData, testimonialsData } from '../utils/constants';
import { ArrowRight, Users, Heart, BookOpen } from 'lucide-react'; // Example icons

/**
 * Home page component featuring a hero section, services preview, and testimonials.
 * @returns {JSX.Element} The Home page component.
 */
function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-gradient min-h-[calc(100vh-80px)] flex items-center justify-center text-center py-16 px-4">
        <motion.div
          className="max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1
            className="text-5xl md:text-6xl font-serif font-bold text-text mb-6 leading-tight"
            variants={itemVariants}
          >
            <span className="text-primary">Jatuh Cinta</span> Pada Nabi Muhammad SAW
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Mendalami ajaran, meneladani akhlak, dan merasakan kedamaian dalam cinta kepada Rasulullah.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Button variant="primary" className="text-lg">
              Pelajari Lebih Lanjut <ArrowRight className="inline-block ml-2" size={20} />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center text-text mb-12">
            Apa yang Kami Tawarkan
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {servicesData.slice(0, 3).map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Button variant="outline" className="text-lg" onClick={() => window.location.href = '/services'}>
              Lihat Semua Layanan
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-softGray">
        <div className="container mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center text-text mb-12">
            Apa Kata Mereka
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {testimonialsData.slice(0, 3).map((testimonial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <TestimonialCard
                  quote={testimonial.quote}
                  author={testimonial.author}
                  role={testimonial.role}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-primary text-white text-center">
        <div className="container mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Mulai Perjalanan Cinta Anda Hari Ini
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Bergabunglah dengan komunitas kami untuk mendalami keindahan ajaran Nabi Muhammad SAW.
          </p>
          <Button variant="secondary" className="text-lg" onClick={() => window.location.href = '/contact'}>
            Hubungi Kami
          </Button>
        </div>
      </section>
    </div>
  );
}

export default Home;