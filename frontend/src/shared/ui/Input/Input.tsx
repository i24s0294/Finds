import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input = ({ label, className, ...rest }: InputProps) => (
  <label className={`field ${className ?? ''}`}>
    {label && <span className="field__label">{label}</span>}
    <input className="field__input" {...rest} />
  </label>
)