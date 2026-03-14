import { playUIClick, initUIAudio } from '../utils/uiAudio';

/**
 * Button component with built-in click sound
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.variant - Button style: 'primary', 'secondary', 'ghost'
 * @param {string} props.clickSound - Sound type: 'light', 'medium', 'heavy'
 * @param {Function} props.onClick - Click handler
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.disabled - Disabled state
 */
export default function Button({
  children,
  variant = 'primary',
  clickSound = 'light',
  onClick,
  className = '',
  disabled = false,
  ...props
}) {
  // Initialize audio on first interaction
  const handleInteraction = () => {
    initUIAudio();
  };

  const handleClick = (event) => {
    handleInteraction();
    if (!disabled) {
      playUIClick(clickSound);
    }
    if (onClick) {
      onClick(event);
    }
  };

  const baseStyles = 'inline-flex items-center justify-center min-h-11 font-medium rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0A0D18]';

  const variants = {
    primary: 'bg-gradient-to-r from-[#6A7BFE] to-indigo-600 hover:from-indigo-500 hover:to-purple-600 text-white shadow-[0_4px_20px_rgba(106,123,254,0.4)] hover:shadow-[0_4px_25px_rgba(106,123,254,0.6)] hover:-translate-y-0.5',
    secondary: 'bg-white/5 hover:bg-white/10 backdrop-blur-md border border-gray-700 text-white',
    ghost: 'text-gray-400 hover:text-white hover:bg-white/10',
    success: 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-[0_4px_20px_rgba(16,185,129,0.4)]',
    danger: 'bg-gradient-to-r from-red-500 to-rose-600 text-white shadow-[0_4px_20px_rgba(239,68,68,0.4)]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  const variantStyle = variants[variant] || variants.primary;
  const sizeStyle = sizes.md;

  return (
    <button
      className={`${baseStyles} ${variantStyle} ${sizeStyle} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onClick={handleClick}
      onMouseEnter={handleInteraction}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
