import Link from 'next/link'

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const base = 'px-6 py-3 text-base font-medium rounded-xl transition-all duration-200 inline-block text-center shadow-salinas focus:outline-none focus:ring-2 focus:ring-salinas-400'

  const variants = {
    primary: 'bg-salinas-gradient text-white hover:brightness-110',
    secondary: 'bg-transparent border-2 border-salinas-700 text-salinas-700 hover:bg-salinas-50',
    gold: 'bg-salinas-gold text-salinas-900 hover:bg-yellow-400',
    outlineWhite: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-salinas-700'
  }

  return (
    <Link href={href} className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </Link>
  )
}
