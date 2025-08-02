import React from 'react';

interface FormInputProps {
  label?: string;
  type: string;
  name: string;
  placeholder: string;
  value?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
  accept?: string; 
  className?: string;
  disabled?:boolean;
  hidden?:boolean;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  type,
  className,
  placeholder,
  value,
    name,
  onChange,
  required = false,
  disabled = false,
  hidden = false,
    accept,
  error
}) => {
  return (
    <div className={`flex flex-col justify-center gap-2` + className}>
      <label className="mb-2 text-sm font-medium text-gray-700 text-nowrap">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        className={`w-3/4 p-2 border ${
          error ? 'border-red-500' : 'border-gray-300'
        } rounded outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        hidden={hidden}
        name={name}
        accept={accept} 
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default FormInput;