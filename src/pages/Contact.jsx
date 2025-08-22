import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { contactInfo } from '../utils/constants';
import { motion } from 'framer-motion';

/**
 * Contact page component with a contact form, map placeholder, and contact information.
 * @returns {JSX.Element} The Contact page component.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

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
    <div className="contact-page py-16 px-4">
      <div className="container mx-auto">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Hubungi Kami
        </motion.h1>

        <p className="text-center text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
          Kami senang mendengar dari Anda! Kirimkan pesan, pertanyaan, atau saran Anda melalui formulir di bawah ini.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-white p-8 rounded-lg shadow-md"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <h2 className="text-3xl font-serif font-bold text-text mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormField
                label="Nama Lengkap"
                name="fullName"
                type="text"
                placeholder="Nama Anda"
                register={register}
                errors={errors}
                rules={{ required: 'Nama lengkap wajib diisi' }}
              />
              <FormField
                label="Email Anda"
                name="email"
                type="email"
                placeholder="email@example.com"
                register={register}
                errors={errors}
                rules={{
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                    message: 'Format email tidak valid',
                  },
                }}
              />
              <FormField
                label="Subjek"
                name="subject"
                type="text"
                placeholder="Subjek pesan Anda"
                register={register}
                errors={errors}
                rules={{ required: 'Subjek wajib diisi' }}
              />
              <FormField
                label="Pesan Anda"
                name="message"
                type="textarea"
                placeholder="Tulis pesan Anda di sini..."
                register={register}
                errors={errors}
                isTextArea={true}
                rules={{ required: 'Pesan wajib diisi' }}
              />
              <Button type="submit" variant="primary" className="w-full mt-4">
                Kirim Pesan
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            className="flex flex-col gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {/* Contact Details */}
            <motion.div className="bg-white p-8 rounded-lg shadow-md" variants={itemVariants}>
              <h2 className="text-3xl font-serif font-bold text-text mb-6">Detail Kontak</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-center">
                  <MapPin size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{contactInfo.address}</span>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{contactInfo.phone}</span>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>{contactInfo.email}</span>
                </li>
              </ul>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div className="bg-white p-8 rounded-lg shadow-md" variants={itemVariants}>
              <h2 className="text-3xl font-serif font-bold text-text mb-6">Lokasi Kami</h2>
              <div className="w-full h-64 bg-softGray rounded-md flex items-center justify-center text-gray-500 text-center">
                <p>Peta lokasi akan ditampilkan di sini</p>
                {/* You can embed a Google Maps iframe here if desired, e.g.: */}
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3860000000003!2d106.8271!3d-6.2297!2m3!1f0!2m3!1f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQwJzQ4LjAiTiAxMDbCsDUwJzEwLjAiRQ!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe> */}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Contact;