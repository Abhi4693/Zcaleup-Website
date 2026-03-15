import { type ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  children?: ReactNode
}

export function SectionHeading({ title, subtitle, centered = true, children }: SectionHeadingProps) {
  return (
    <div className={centered ? 'text-center max-w-3xl mx-auto mb-12 lg:mb-16' : 'mb-12 lg:mb-16'}>
      <h2 className="heading-lg">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-600">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}
