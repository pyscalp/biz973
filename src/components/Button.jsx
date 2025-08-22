import { motion } from 'framer-motion';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - The style variant of the button.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {function} [props.onClick] - Click event handler.
 * @param {string} [props.type='button'] - The type of the button (e.g., 'submit', 'button').
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @returns {JSX.Element} The Button component.
 */
function Button({ children, variant = 'primary', className = '', onClick, type = 'button', disabled = false }) {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-blue-600 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-white hover:bg-green-600 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-blue-600 focus:ring-primary';
  }

  if (disabled) {
    baseClasses += ' opacity-50 cursor-not-allowed';
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

export default Button;