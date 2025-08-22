import { motion } from 'framer-motion';
import { Users, Heart, Globe, BookOpen } from 'lucide-react'; // Example icons

/**
 * About page component detailing company story, team, values, and mission.
 * @returns {JSX.Element} The About page component.
 */
function About() {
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

  const teamMembers = [
    { name: 'Ahmad Abdullah', role: 'Pendiri & Pengajar Utama', image: '/images/image1.svg' },
    { name: 'Fatimah Az-Zahra', role: 'Koordinator Program', image: '/images/image2.svg' },
    { name: 'Ali Rahman', role: 'Pengembang Konten', image: '/images/image3.svg' },
  ];

  const values = [
    { icon: Heart, title: 'Cinta & Kasih Sayang', description: 'Menebarkan ajaran Nabi Muhammad SAW yang penuh cinta dan kasih sayang kepada sesama.' },
    { icon: Users, title: 'Komunitas', description: 'Membangun komunitas yang solid dan saling mendukung dalam kebaikan.' },
    { icon: BookOpen, title: 'Ilmu & Hikmah', description: 'Mengajak untuk terus belajar dan mengambil hikmah dari setiap ajaran.' },
    { icon: Globe, title: 'Universalitas', description: 'Menyampaikan pesan Islam yang rahmatan lil alamin, untuk seluruh alam.' },
  ];

  return (
    <div className="about-page py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Tentang Kami
        </motion.h1>

        {/* Company Story */}
        <section className="mb-16">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <h2 className="text-3xl font-serif font-bold text-text mb-6">Kisah Kami</h2>
              <p className="text-lg text-gray-700 mb-4">
                "Jatuh Cinta Pada Nabi Muhammad" didirikan dengan satu tujuan mulia: untuk menjadi jembatan bagi setiap hati yang ingin lebih dekat, lebih mengenal, dan lebih mencintai sosok agung Nabi Muhammad SAW. Kami percaya bahwa dengan memahami kehidupan, ajaran, dan akhlak beliau, kita dapat menemukan kedamaian, inspirasi, dan petunjuk dalam menjalani kehidupan.
              </p>
              <p className="text-lg text-gray-700">
                Berawal dari semangat untuk berbagi keindahan Islam yang dibawa oleh Rasulullah, kami berkomitmen untuk menyajikan konten yang mendalam, otentik, dan mudah diakses oleh siapa saja, di mana saja. Kami adalah komunitas yang tumbuh dari cinta, untuk menyebarkan cinta.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <img
                src="/images/image4.svg"
                alt="Our Story"
                className="w-full h-auto rounded-lg shadow-lg object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Our Values */}
        <section className="mb-16 bg-softGray p-8 rounded-lg shadow-inner">
          <h2 className="text-3xl font-serif font-bold text-center text-text mb-10">Nilai-nilai Kami</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {values.map((val, index) => (
              <motion.div key={index} className="text-center" variants={itemVariants}>
                <val.icon size={60} className="text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text mb-2">{val.title}</h3>
                <p className="text-gray-600 text-sm">{val.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Our Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-center text-text mb-10">Tim Kami</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {teamMembers.map((member, index) => (
              <motion.div key={index} className="bg-white p-6 rounded-lg shadow-md text-center" variants={itemVariants}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-text">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Mission Statement */}
        <section className="bg-primary text-white p-10 rounded-lg shadow-lg text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Misi Kami</h2>
          <p className="text-xl max-w-3xl mx-auto">
            Misi kami adalah untuk menginspirasi, mendidik, dan membimbing individu dalam perjalanan spiritual mereka untuk mengembangkan cinta yang mendalam dan pemahaman yang komprehensif tentang Nabi Muhammad SAW, serta menerapkan ajaran beliau dalam kehidupan sehari-hari.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;