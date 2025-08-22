import { motion } from 'framer-motion';
import { galleryImages } from '../utils/constants';

/**
 * Gallery page component showcasing a visual portfolio with images.
 * @returns {JSX.Element} The Gallery page component.
 */
function Gallery() {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <div className="gallery-page py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Galeri Kami
        </motion.h1>

        <p className="text-center text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
          Jelajahi momen-momen inspiratif dan visual yang merefleksikan keindahan ajaran dan semangat Nabi Muhammad SAW.
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-md group"
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy" // Lazy load images for performance
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold text-center px-4">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-16">
          <p className="text-xl text-gray-700">
            Ingin melihat lebih banyak atau berkontribusi?{' '}
            <a href="/contact" className="text-primary font-semibold hover:underline">
              Hubungi kami!
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Gallery;