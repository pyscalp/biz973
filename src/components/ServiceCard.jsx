import Card from './Card';

/**
 * ServiceCard component for displaying individual service details.
 * @param {object} props - The component props.
 * @param {React.ElementType} props.icon - Lucide React icon component.
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 * @returns {JSX.Element} The ServiceCard component.
 */
function ServiceCard({ icon: Icon, title, description }) {
  return (
    <Card className="text-center">
      <div className="mb-4">
        <Icon size={48} className="text-primary mx-auto" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-text">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;