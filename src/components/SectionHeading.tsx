import React from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  action,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
          <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#F1F3F6] sm:text-[40px] lg:text-[44px]">
          {title}
        </h2>
        {description && (
          <p className="mt-3.5 text-[15px] leading-relaxed text-[#AAB5C4] sm:text-[16px]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
