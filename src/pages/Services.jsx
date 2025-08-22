import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { servicesData } from '../utils/constants';
import { Check } from 'lucide-react'; // Example icon for features

/**
 * Services page component showcasing available services, pricing, and features.
 * @returns {JSX.Element} The Services page component.
 */
function Services() {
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

  const pricingTiers = [
    {
      name: 'Dasar',
      price: 'Gratis',
      features: [
        'Akses Artikel Dasar',
        'Video Pendek Pilihan',
        'Doa Harian',
        'Komunitas Online Terbatas',
      ],
      buttonText: 'Mulai Sekarang',
      buttonVariant: 'primary',
    },
    {
      name: 'Premium',
      price: 'Rp 99.000/bulan',
      features: [
        'Semua Fitur Dasar',
        'Akses Penuh Perpustakaan Konten',
        'Webinar Bulanan Eksklusif',
        'Sesi Tanya Jawab Langsung',
        'Dukungan Prioritas',
      ],
      buttonText: 'Daftar Premium',
      buttonVariant: 'secondary',
    },
    {
      name: 'Korporat',
      price: 'Hubungi Kami',
      features: [
        'Semua Fitur Premium',
        'Program Kustomisasi',
        'Workshop Offline',
        'Konsultasi Personal',
        'Laporan Kemajuan',
      ],
      buttonText: 'Ajukan Penawaran',
      buttonVariant: 'outline',
    },
  ];

  return (
    <div className="services-page py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Layanan Kami
        </motion.h1>

        {/* Services List */}
        <section className="mb-16">
          <h2 className="text-4xl font-serif font-bold text-center text-text mb-10">
            Mendalami Ajaran Nabi Muhammad SAW
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {servicesData.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Pricing Section */}
        <section className="mb-16 bg-softGray p-8 rounded-lg shadow-inner">
          <h2 className="text-4xl font-serif font-bold text-center text-text mb-10">
            Pilihan Paket
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {pricingTiers.map((tier, index) => (
              <motion.div key={index} className="bg-white p-8 rounded-lg shadow-md text-center flex flex-col" variants={itemVariants}>
                <h3 className="text-2xl font-bold text-primary mb-4">{tier.name}</h3>
                <p className="text-4xl font-bold text-text mb-6">{tier.price}</p>
                <ul className="text-gray-700 text-left space-y-3 flex-grow mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center">
                      <Check size={20} className="text-secondary mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={tier.buttonVariant} className="w-full mt-auto">
                  {tier.buttonText}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="bg-primary text-white p-10 rounded-lg shadow-lg text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Mengapa Memilih Kami?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <Check size={40} className="mb-3 text-accent" />
              <h3 className="text-xl font-semibold mb-2">Konten Otentik</h3>
              <p className="text-gray-200">Berdasarkan sumber terpercaya dan penelitian mendalam.</p>
            </div>
            <div className="flex flex-col items-center">
              <Check size={40} className="mb-3 text-accent" />
              <h3 className="text-xl font-semibold mb-2">Akses Mudah</h3>
              <p className="text-gray-200">Platform yang user-friendly, dapat diakses kapan saja.</p>
            </div>
            <div className="flex flex-col items-center">
              <Check size={40} className="mb-3 text-accent" />
              <h3 className="text-xl font-semibold mb-2">Komunitas Aktif</h3>
              <p className="text-gray-200">Terhubung dengan sesama pencinta Rasulullah.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Services;