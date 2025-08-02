import React from 'react';

interface LoadingButtonProps {
  loading: boolean;
  text: string;
  loadingText?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
}

const LoadingButton: React.FC<LoadingButtonProps> = ({
  loading,
  text,
  loadingText = 'Chargement...',
  type = 'submit',
  className = '',
  onClick
}) => {
  const baseClass = 'px-4 py-2 rounded transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2';
  const defaultClass = 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500';
  
  return (
    <button
      type={type}
      className={`${baseClass} ${defaultClass} ${className} ${
        loading ? 'opacity-70 cursor-not-allowed' : ''
      }`}
      disabled={loading}
      onClick={onClick}
    >
      {loading ? (
        <span className="flex items-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {loadingText}
        </span>
      ) : (
        text
      )}
    </button>
  );
};

export default LoadingButton;