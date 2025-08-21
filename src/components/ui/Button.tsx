import { Button as AntdButton } from 'antd';
import type { ButtonProps as AntdButtonProps } from 'antd';
import { cn } from '../../utils/cn';

interface ButtonProps extends Omit<AntdButtonProps, 'variant'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export function Button({ 
  children, 
  className, 
  variant = 'primary',
  fullWidth = false,
  ...props 
}: ButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-gray-100 text-gray-900 hover:bg-gray-200 border-gray-200';
      case 'outline':
        return 'bg-transparent border-primary-500 text-primary-500 hover:bg-primary-50';
      case 'ghost':
        return 'bg-transparent text-gray-600 hover:bg-gray-50 border-transparent';
      default:
        return 'btn-primary';
    }
  };

  return (
    <AntdButton
      className={cn(
        'font-medium transition-all duration-200',
        getVariantClasses(),
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </AntdButton>
  );
}
