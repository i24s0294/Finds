import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
}

export const Button = ({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) => (
  <button className={`btn btn-${variant} btn-${size} ${className ?? ''}`} {...rest}>
    {children}
  </button>
)