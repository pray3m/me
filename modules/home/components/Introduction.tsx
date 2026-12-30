import { IconBriefcase, IconMapPin } from "@tabler/icons-react"
import { type FC } from "react"
import Greeting from "@/components/blocks/Greeting"
import LocalTime from "@/components/blocks/LocalTime"
import Status from "@/components/blocks/Status"

const Introduction: FC = () => {
  const currentYear = new Date().getFullYear()
  const professionalYears = currentYear - 2024

  return (
    <section className="space-y-4 bg-cover bg-no-repeat lg:space-y-5">
      <Greeting />

      <div className="text-muted-foreground flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
        <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
          <IconBriefcase aria-hidden="true" className="size-4" />
          Full-Stack Engineer
          <span className="text-muted-foreground font-normal">
            · {professionalYears}.5+ yrs
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IconMapPin aria-hidden="true" className="size-4" />
          Butwal, Nepal
        </span>
        <LocalTime />
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to collabs
        </span>
      </div>

      {/* Current-work chip — desktop shows this in the sidebar, so mobile only. */}
      <div className="lg:hidden">
        <Status />
      </div>

      <p className="text-foreground max-w-2xl text-base leading-7 text-pretty">
        I craft responsive interfaces in React &amp; Next.js, robust backends
        with Node.js, NestJS, and PostgreSQL, and own the deployment and infra
        behind them — Docker, self-managed servers, and AI where it genuinely
        helps. Always learning, always shipping.
      </p>
    </section>
  )
}

export default Introduction
