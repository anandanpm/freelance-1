import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline-light'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  withArrow?: boolean
}

interface LinkButtonProps extends BaseProps {
  to: string
  href?: never
  onClick?: never
}

interface AnchorButtonProps extends BaseProps {
  href: string
  to?: never
  onClick?: never
}

interface ClickButtonProps extends BaseProps {
  onClick: () => void
  to?: never
  href?: never
  type?: 'button' | 'submit'
}

type ButtonProps = LinkButtonProps | AnchorButtonProps | ClickButtonProps

const variants: Record<Variant, string> = {
  primary: 'bg-gold-500 text-navy-950 hover:bg-gold-400 shadow-lg shadow-gold-500/20',
  secondary: 'bg-navy-900 text-white hover:bg-navy-800',
  ghost: 'bg-transparent text-navy-900 hover:bg-navy-900/5',
  'outline-light': 'bg-transparent text-white border border-white/40 hover:bg-white/10',
}

const base =
  'group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 will-change-transform hover:-translate-y-0.5 active:translate-y-0'

export default function Button(props: ButtonProps) {
  const { children, variant = 'primary', className = '', withArrow = true } = props
  const classes = `${base} ${variants[variant]} ${className}`

  const arrow = withArrow ? (
    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
  ) : null

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
        {arrow}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes} target="_blank" rel="noreferrer">
        {children}
        {arrow}
      </a>
    )
  }

  const { onClick, type = 'button' } = props as ClickButtonProps
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {arrow}
    </button>
  )
}
