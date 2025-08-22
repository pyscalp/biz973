import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * TestimonialCard component for displaying customer testimonials.
 * @param {object} props - The component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The name of the person giving the testimonial.
 * @param {string} props.role - The role or affiliation of the author.
 * @returns {JSX.Element} The TestimonialCard component.
 */
function TestimonialCard({ quote, author, role }) {
  return (
    <Card className="flex flex-col items-center text-center">
      <Quote size={36} className="text-primary mb-4" />
      <p className="text-lg italic text-gray-700 mb-4">"{quote}"</p>
      <p className="font-semibold text-text">{author}</p>
      <p className="text-sm text-gray-500">{role}</p>
    </Card>
  );
}

export default TestimonialCard;