/**
 * Reusable Card component for displaying content with a consistent style.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @returns {JSX.Element} The Card component.
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {children}
    </div>
  );
}

export default Card;