import React from 'react';

type InputVariant = 'cyan' | 'pink';

interface InputFieldProps {
  id: string;
  label: string;
  type: 'text' | 'password' | 'email';
  value: string;
  placeholder: string;
  variant: InputVariant;
  error?: string;
  onChange: (value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  type,
  value,
  placeholder,
  variant,
  error,
  onChange,
}) => {
  const inputClass =
    variant === 'cyan'
      ? 'input-cyan w-full px-4 font-pixel text-xs'
      : 'input-pink w-full px-4 font-pixel text-xs';

  const errorColor = variant === 'cyan' ? 'text-cyan-400' : 'text-pink-400';

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={type === 'password' ? 'current-password' : 'username'}
        className={inputClass}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <span className={`font-pixel text-[9px] ${errorColor}`}>{error}</span>
      )}
    </div>
  );
};

export default InputField;
