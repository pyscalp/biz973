// src/components/FormField.jsx
/**
 * FormField component for consistent input rendering with react-hook-form integration.
 * @param {object} props - The component props.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.name - The name attribute for the input, used by react-hook-form.
 * @param {string} props.type - The HTML input type (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder=''] - The placeholder text for the input.
 * @param {function} props.register - The register function from react-hook-form.
 * @param {object} props.errors - The errors object from react-hook-form.
 * @param {string} [props.className=''] - Additional CSS classes for the input.
 * @param {boolean} [props.isTextArea=false] - If true, renders a textarea instead of an input.
 * @returns {JSX.Element} The FormField component.
 */
function FormField({ label, name, type, placeholder = '', register, errors, className = '', isTextArea = false }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary min-h-[100px] ${className}`}
        />
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary ${className}`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs italic mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;