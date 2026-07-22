import type { ReactNode } from 'react'
import { Container } from '@/components/common/Container'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'

type LegalPageLayoutProps = {
  title: string
  updatedAt: string
  children: ReactNode
}

export function LegalPageLayout({ title, updatedAt, children }: LegalPageLayoutProps) {
  return (
    <section className="relative overflow-hidden pt-20 pb-24">
      <GradientBackdrop />
      <Container className="max-w-3xl">
        <div className="flex flex-col gap-2 pb-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="text-muted-foreground text-sm">Son güncelleme: {updatedAt}</p>
        </div>
        <div className="flex flex-col gap-8">{children}</div>
      </Container>
    </section>
  )
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
      <div className="text-muted-foreground flex flex-col gap-3 leading-relaxed">{children}</div>
    </div>
  )
}
