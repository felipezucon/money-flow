import { useId, type ReactNode, type SelectHTMLAttributes } from 'react';

interface SelectOptions {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  fullWidth?: boolean;
  options: SelectOptions[];
}

const Select = ({
  label,
  error,
  icon,
  id,
  fullWidth = true,
  options,
  className = '',
  ...rest
}: SelectProps) => {
  const selectId = useId();
  return (
    <div className={`${fullWidth ? 'w-full' : ''} mb-4`}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-gray-500 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute bottom-0 top-5.5 left-0 pl-2 flex items-center">{icon}</div>
        )}
      </div>
      <select
        id={selectId}
        {...rest}
        className={
          'cursor-pointer block w-full rounded-xl border-gray-700 bg-gray-800 px-10 py-3 text-gray-50 focus:border-primary-500 focus:rounded-xl outline-none appearance-none'
        }
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default Select;
