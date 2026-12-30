import { IconArrowLeft, IconCompass } from "@tabler/icons-react"
import type { NextPage } from "next"
import Link from "next/link"
import Button from "@/components/ds/button"
import Container from "@/components/ds/container"

const NotFoundPage: NextPage = () => {
  return (
    <Container className="flex h-full flex-col items-center justify-center gap-6 text-center">
      <div className="space-y-2">
        <p className="text-brand text-xs font-medium tracking-[0.18em] uppercase">
          404
        </p>
        <h1 className="text-2xl font-semibold lg:text-3xl">
          This page doesn&apos;t exist (anymore).
        </h1>
        <p className="text-muted-foreground mx-auto max-w-md leading-relaxed">
          The link may be old or mistyped. The good stuff is still here — start
          from home or go straight to the projects.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button
          nativeButton={false}
          icon={<IconArrowLeft size={18} />}
          render={<Link href="/" />}
        >
          Back to home
        </Button>
        <Link
          href="/projects"
          className="border-border bg-background hover:bg-muted inline-flex h-9 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors"
        >
          <IconCompass size={18} />
          See projects
        </Link>
      </div>
    </Container>
  )
}

export default NotFoundPage
