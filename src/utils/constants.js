import { Users, BookOpen, Heart, Globe, MessageCircle, Lightbulb } from 'lucide-react';

/**
 * @typedef {object} NavLinkItem
 * @property {string} name - The display name of the navigation link.
 * @property {string} path - The path for the navigation link.
 */

/**
 * @typedef {object} ServiceItem
 * @property {React.ElementType} icon - The Lucide React icon component for the service.
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 */

/**
 * @typedef {object} TestimonialItem
 * @property {string} quote - The testimonial quote.
 * @property {string} author - The name of the person giving the testimonial.
 * @property {string} role - The role or affiliation of the author.
 */

/**
 * @typedef {object} GalleryImageItem
 * @property {string} src - The source path of the image.
 * @property {string} alt - The alt text for the image.
 */

/**
 * @typedef {object} ContactInfo
 * @property {string} address - The physical address.
 * @property {string} phone - The phone number.
 * @property {string} email - The email address.
 */

/**
 * Navigation links for the website.
 * @type {NavLinkItem[]}
 */
export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * Data for services offered.
 * @type {ServiceItem[]}
 */
export const servicesData = [
  {
    icon: BookOpen,
    title: 'Kajian Ilmiah',
    description: 'Mendalami sirah Nabawiyah dan hadits-hadits shahih dengan pendekatan ilmiah.',
  },
  {
    icon: Users,
    title: 'Komunitas Pembelajar',
    description: 'Bergabung dengan forum diskusi dan kelompok belajar untuk saling menguatkan.',
  },
  {
    icon: Heart,
    title: 'Program Cinta Rasul',
    description: 'Kegiatan interaktif untuk menumbuhkan kecintaan mendalam kepada Nabi Muhammad SAW.',
  },
  {
    icon: Globe,
    title: 'Konten Multibahasa',
    description: 'Menyediakan materi dalam berbagai bahasa untuk jangkauan global.',
  },
  {
    icon: MessageCircle,
    title: 'Konsultasi Spiritual',
    description: 'Sesi pribadi dengan pembimbing untuk pertanyaan dan bimbingan spiritual.',
  },
  {
    icon: Lightbulb,
    title: 'Workshop & Pelatihan',
    description: 'Mengadakan workshop praktis tentang akhlak, ibadah, dan kehidupan Islami.',
  },
];

/**
 * Data for testimonials.
 * @type {TestimonialItem[]}
 */
export const testimonialsData = [
  {
    quote: 'Website ini benar-benar membuka mata hati saya untuk lebih mencintai Rasulullah. Kontennya sangat mendalam dan mudah dipahami.',
    author: 'Siti Aminah',
    role: 'Pengajar Agama',
  },
  {
    quote: 'Saya merasa lebih dekat dengan ajaran Nabi setelah mengikuti program-program di sini. Sangat direkomendasikan!',
    author: 'Budi Santoso',
    role: 'Pekerja Swasta',
  },
  {
    quote: 'Desainnya menenangkan, navigasinya mudah, dan yang terpenting, ilmunya sangat bermanfaat. Jazakallah khairan!',
    author: 'Aisha Rahman',
    role: 'Mahasiswa',
  },
  {
    quote: 'Saya menemukan kedamaian dan inspirasi baru setiap kali mengunjungi situs ini. Sebuah sumber yang luar biasa.',
    author: 'Faisal Akbar',
    role: 'Pengusaha',
  },
  {
    quote: 'Program komunitasnya sangat membantu saya merasa tidak sendiri dalam perjalanan spiritual ini.',
    author: 'Dewi Lestari',
    role: 'Ibu Rumah Tangga',
  },
];

/**
 * Data for gallery images.
 * @type {GalleryImageItem[]}
 */
export const galleryImages = [
  { src: '/images/image1.svg', alt: 'Kajian Sirah Nabawiyah' },
  { src: '/images/image2.svg', alt: 'Diskusi Komunitas Online' },
  { src: '/images/image3.svg', alt: 'Momen Refleksi Diri' },
  { src: '/images/image4.svg', alt: 'Belajar Bersama' },
  { src: '/images/image5.svg', alt: 'Inspirasi Harian' },
  { src: '/images/image6.svg', alt: 'Keindahan Ajaran Islam' },
  { src: '/images/image1.svg', alt: 'Sesi Tanya Jawab' },
  { src: '/images/image2.svg', alt: 'Workshop Akhlak' },
];

/**
 * Contact information.
 * @type {ContactInfo}
 */
export const contactInfo = {
  address: 'Jl. Cinta Rasul No. 123, Jakarta, Indonesia',
  phone: '+62 812-3456-7890',
  email: 'info@jatuhcinta.com',
};