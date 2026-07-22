import * as React from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/common/Container'
import { GradientBackdrop } from '@/components/common/GradientBackdrop'
import { Logo } from '@/components/common/Logo'
import { Card, CardContent } from '@/components/ui/card'
import { ROUTES } from '@/constants/routes'

type AuthCardProps = {
  title: string
  description?: string
  children: React.ReactNode
  footer?: React.ReactNode
}

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16">
      <GradientBackdrop />
      <Container className="mx-auto w-full max-w-md">
        <Link to={ROUTES.home} className="mb-8 flex items-center justify-center gap-3 font-bold">
          <Logo className="size-14" />
          <span className="text-xl tracking-tight">FixMatematik</span>
        </Link>

        <Card>
          <CardContent className="flex flex-col gap-6 pt-8">
            <div className="flex flex-col gap-1.5 text-center">
              <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
              {description ? <p className="text-muted-foreground text-sm">{description}</p> : null}
            </div>
            {children}
          </CardContent>
        </Card>

        {footer ? <div className="mt-6 text-center text-sm">{footer}</div> : null}
      </Container>
    </section>
  )
}
